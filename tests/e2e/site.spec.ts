import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const pages = [
  { path: '/', h1: 'A arte de vestir espaços com excelência.' },
  { path: '/para-sua-casa/', h1: 'Sua casa merece ser vestida com personalidade.' },
  { path: '/projetos/', h1: 'Ambientes que contam histórias.' },
  { path: '/parceiros/', h1: 'Sua empresa vende. Nossa fábrica confecciona.' },
  { path: '/contato/', h1: 'Vamos vestir seu próximo projeto?' },
];

/** Rola a página inteira para disparar revelações e carregamento preguiçoso. */
async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight * 0.8) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
}

for (const { path, h1 } of pages) {
  test.describe(`página ${path}`, () => {
    test.use({ reducedMotion: 'reduce' });

    test('tem um único h1 com o texto do briefing', async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(h1);
      await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    });

    test('não tem rolagem horizontal', async ({ page }) => {
      await page.goto(path);
      await scrollThrough(page);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test('todas as imagens carregam e têm texto alternativo definido', async ({ page }) => {
      await page.goto(path);
      await scrollThrough(page);
      const all = page.locator('main img');
      const total = await all.count();
      for (let i = 0; i < total; i++) await expect(all.nth(i)).toHaveAttribute('alt', /.*/);

      // Só as renderizadas precisam carregar (o logotipo da cortina fica em display: none
      // com movimento reduzido).
      const images = all.filter({ visible: true });
      const count = await images.count();
      for (let i = 0; i < count; i++) {
        const img = images.nth(i);
        await img.scrollIntoViewIfNeeded();
        await expect
          .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
          .toBe(true);
      }
    });

    test('passa na verificação automática de acessibilidade (WCAG 2.2 AA)', async ({ page }) => {
      await page.goto(path);
      await scrollThrough(page);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`),
      ).toEqual([]);
    });
  });
}

// Com movimento ligado, cada imagem abre como uma cortina ao entrar na tela. O teste rola como um
// visitante e, a cada parada, exige que o que está na tela tenha aberto e que suas imagens já tenham
// sido pedidas. No fim, toda imagem pedida carregou e nenhuma ficou recortada.
test.describe('revelação com movimento ligado', () => {
  test.use({ reducedMotion: 'no-preference' });

  for (const { path } of pages) {
    test(`${path}: o que está na tela aparece`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.goto(path);
      await page.waitForFunction(() => window.__decorReady === true);

      const problems = new Set<string>();
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      const step = Math.round((page.viewportSize()?.height ?? 800) * 0.75);
      for (let y = 0; y <= height; y += step) {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        await page.waitForTimeout(600);
        const found = await page.evaluate(() => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          // Bem dentro da tela: passa da margem inferior do observador e não está fora pela lateral.
          const onScreen = (el: Element) => {
            const r = el.getBoundingClientRect();
            return (
              r.width > 0 && r.left < vw && r.right > 0 && r.top < vh * 0.8 && r.bottom > vh * 0.1
            );
          };
          const out: string[] = [];
          document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
            if (onScreen(el)) out.push(`não abriu: ${el.tagName.toLowerCase()}.${el.className}`);
          });
          document.querySelectorAll<HTMLImageElement>('main img').forEach((img) => {
            if (!img.closest('.curtain') && onScreen(img) && !img.currentSrc)
              out.push(`não pedida: ${img.alt}`);
          });
          return out;
        });
        found.forEach((f) => problems.add(f));
      }

      await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
      const broken = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLImageElement>('main img')]
          .filter((img) => img.currentSrc && !img.closest('.curtain'))
          .filter((img) => {
            if (img.complete && img.naturalWidth === 0) return true;
            for (let el: Element | null = img; el && el !== document.body; el = el.parentElement) {
              const clip = getComputedStyle(el).clipPath;
              if (el.closest('.is-in') && clip !== 'none' && clip !== 'inset(0px)') return true;
            }
            return false;
          })
          .map((img) => `quebrada ou recortada: ${img.currentSrc.split('/').pop()}`),
      );
      expect([...problems, ...broken]).toEqual([]);
    });
  }
});

// No celular, as aberturas com foto mantêm o texto sobre a imagem (como no desktop), com título e
// ação principal na primeira tela. Deitado, nada vaza para os lados e nenhuma foto passa da tela.
test.describe('celular', () => {
  test.use({ reducedMotion: 'reduce' });

  for (const viewport of [
    { width: 360, height: 780 },
    { width: 393, height: 852 },
  ]) {
    test.describe(`em pé ${viewport.width}x${viewport.height}`, () => {
      test.use({ viewport });

      for (const path of ['/', '/para-sua-casa/', '/parceiros/']) {
        test(`abertura de ${path}: texto sobre a foto, ação na primeira tela`, async ({
          page,
          isMobile,
        }) => {
          test.skip(!isMobile, 'só no projeto mobile');
          await page.goto(path);
          const box = async (selector: string) => {
            const b = await page.locator(selector).first().boundingBox();
            expect(b, selector).not.toBeNull();
            return b!;
          };
          const text = await box('main .photo-ink');
          const media = await box('main :is(.hero__media, .page-hero__media)');
          const h1 = await box('main h1');
          const action = await box('main .photo-ink .btn');

          expect(text.y).toBeGreaterThanOrEqual(media.y - 1);
          expect(text.y + text.height).toBeLessThanOrEqual(media.y + media.height + 1);
          expect(h1.y + h1.height).toBeLessThanOrEqual(viewport.height);
          expect(action.y + action.height).toBeLessThanOrEqual(viewport.height);
        });
      }
    });
  }

  test.describe('deitado 852x393', () => {
    test.use({ viewport: { width: 852, height: 393 } });

    for (const { path } of pages) {
      test(`${path} cabe na largura, título na primeira tela, fotos até a altura da tela`, async ({
        page,
        isMobile,
      }) => {
        test.skip(!isMobile, 'só no projeto mobile');
        await page.goto(path);
        const h1 = await page.locator('main h1').boundingBox();
        expect(h1!.y + h1!.height).toBeLessThanOrEqual(393);

        await scrollThrough(page);
        const { overflow, tallest } = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          tallest: Math.max(
            0,
            ...[...document.querySelectorAll('main .frame')].map(
              (f) => f.getBoundingClientRect().height,
            ),
          ),
        }));
        expect(overflow).toBeLessThanOrEqual(0);
        expect(tallest).toBeLessThanOrEqual(393);
      });
    }
  });
});

test.describe('contato', () => {
  test.use({ reducedMotion: 'reduce' });
  test('mostra o WhatsApp oficial e abre a conversa', async ({ page }) => {
    await page.goto('/contato/');
    const link = page.locator('#whatsapp a');
    await expect(link).toHaveText('+55 (48) 99634-6051');
    await expect(link).toHaveAttribute('href', /^https:\/\/wa\.me\/5548996346051\?text=/);
  });

  // Mensagem pedida pela empresa para o público de parceiros; clientes finais seguem com a deles.
  for (const [path, selector] of [
    ['/contato/', '#parceria a[href^="https://wa.me/"]'],
    ['/parceiros/', '#formulario a[href^="https://wa.me/"]'],
  ] as const) {
    test(`em ${path} o WhatsApp de parceiros abre com a mensagem para empresas`, async ({
      page,
    }) => {
      await page.goto(path);
      const href = await page.locator(selector).getAttribute('href');
      expect(new URL(href!).searchParams.get('text')).toBe(
        'Olá! Vim pelo site e gostaria de saber mais informações sobre o modelo de fornecimento de cortinas sob medida para empresas do setor.',
      );
    });
  }
});

test.describe('The Curtain Reveal', () => {
  test('toca ao abrir a página inicial e de novo a cada recarga', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/intro-play/);
    await expect(page.locator('.curtain')).toBeVisible();
    // O conteúdo existe por baixo desde o início.
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.curtain')).toBeHidden({ timeout: 7000 });

    await page.reload();
    await expect(page.locator('html')).toHaveClass(/intro-play/);
    await expect(page.locator('.curtain')).toBeVisible();
    await expect(page.locator('.curtain')).toBeHidden({ timeout: 7000 });
  });

  test('sai da tela no prazo mesmo que a animação trave', async ({ page }) => {
    await page.goto('/');
    await page.waitForFunction(() => window.__decorReady === true);
    await page.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
    await expect(page.locator('.curtain')).toBeVisible();
    await expect(page.locator('.curtain')).toBeHidden({ timeout: 7000 });
    await expect(page.locator('.site-header')).toHaveCSS('opacity', '1');
  });

  test('não toca ao voltar para o início por um link do site', async ({ page }) => {
    await page.goto('/projetos/');
    await page.waitForFunction(() => window.__decorReady === true);
    await page.locator('.site-header a[href="/"]').first().click();
    await expect(page.locator('h1')).toHaveText(pages[0]!.h1);
    await expect(page.locator('html')).not.toHaveClass(/intro-play/);
    await expect(page.locator('.curtain')).toBeHidden();
  });

  test('a tecla ainda apertada de um F5 não pula a abertura; um toque novo pula', async ({
    page,
  }) => {
    await page.goto('/');
    await page.waitForFunction(() => window.__decorReady === true);
    const press = (repeat: boolean) =>
      page.evaluate(
        (r) => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'F5', repeat: r })),
        repeat,
      );
    await press(true);
    await expect(page.locator('html')).not.toHaveClass(/intro-skip/);
    await press(false);
    await expect(page.locator('html')).toHaveClass(/intro-skip/);
  });

  test.describe('com movimento reduzido', () => {
    test.use({ reducedMotion: 'reduce' });
    test('não toca', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('html')).not.toHaveClass(/intro-play/);
      await expect(page.locator('.curtain')).toBeHidden();
    });
  });

  test.describe('sem JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('mostra o conteúdo pronto', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('.curtain')).toBeHidden();
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('#history-title')).toBeVisible();
    });
  });
});

test.describe('navegação', () => {
  test.use({ reducedMotion: 'reduce' });

  test('leva a todas as páginas e marca a atual', async ({ page, isMobile }) => {
    await page.goto('/');
    for (const { path, h1 } of pages.slice(1)) {
      if (isMobile) {
        await page.getByRole('button', { name: 'Menu' }).click();
        await page
          .getByRole('dialog', { name: 'Menu' })
          .getByRole('link', { name: linkName(path) })
          .click();
      } else {
        await page
          .getByRole('navigation', { name: 'Principal' })
          .getByRole('link', { name: linkName(path) })
          .click();
      }
      await expect(page.locator('h1')).toHaveText(h1);
      await expect(page).toHaveURL(new RegExp(`${path}$`));
    }
  });
});

// Com movimento ligado: a rolagem suave do CSS não pode deixar a página nova aberta pela metade.
test.describe('botões', () => {
  test.use({ reducedMotion: 'no-preference' });

  for (const { path, h1 } of pages.slice(1)) {
    test(`do topo da página inicial, o menu abre ${path} pelo começo`, async ({
      page,
      isMobile,
    }) => {
      await page.goto('/');
      await page.waitForFunction(() => window.__decorReady === true);
      if (isMobile) await page.getByRole('button', { name: 'Menu' }).click();
      await page
        .locator(isMobile ? '.mobile-menu__link' : '.site-nav__link')
        .filter({ hasText: linkName(path) })
        .click();
      await expect(page.locator('h1')).toHaveText(h1);
      // Dá tempo para uma rolagem animada, se houver, terminar.
      await page.waitForTimeout(1200);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
    });
  }

  for (const [index, path] of ['/para-sua-casa/', '/parceiros/'].entries()) {
    test(`clicar na foto do painel ${index + 1} da página inicial abre ${path}`, async ({
      page,
    }) => {
      await page.goto('/');
      const panel = page.locator('.journey').nth(index);
      await panel.scrollIntoViewIfNeeded();
      // Canto superior do painel: foto, longe do link.
      await panel.click({ position: { x: 40, y: 120 } });
      await expect(page).toHaveURL(new RegExp(`${path}$`));
    });
  }

  for (const { path } of pages) {
    test(`${path}: o WhatsApp flutuante nunca fica sobre um botão`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.goto(path);
      await page.waitForFunction(() => window.__decorReady === true);
      const centers = await page
        .locator('main .btn')
        .evaluateAll((els) =>
          els.map((el) => el.getBoundingClientRect().top + window.scrollY + el.clientHeight / 2),
        );
      const float = page.locator('.whatsapp-float');
      for (const center of centers) {
        // Põe cada botão na altura do flutuante, o pior caso.
        await page.evaluate((y) => {
          const r = document.querySelector('.whatsapp-float')!.getBoundingClientRect();
          window.scrollTo({ top: y - (r.top + r.height / 2), behavior: 'instant' });
        }, center);
        await expect
          .poll(() =>
            float.evaluate((el) => {
              const f = el.getBoundingClientRect();
              const over = [...document.querySelectorAll('main .btn')].some((button) => {
                const r = button.getBoundingClientRect();
                return r.left < f.right && r.right > f.left && r.top < f.bottom && r.bottom > f.top;
              });
              return over && getComputedStyle(el).visibility === 'visible';
            }),
          )
          .toBe(false);
      }
    });
  }
});

function linkName(path: string) {
  return {
    '/para-sua-casa/': 'Para sua casa',
    '/projetos/': 'Projetos',
    '/parceiros/': 'Seja parceiro',
    '/contato/': 'Contato',
  }[path] as string;
}

test.describe('menu móvel', () => {
  test.use({ reducedMotion: 'reduce' });
  test('abre, prende o foco e fecha com Esc', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'só no celular');
    await page.goto('/para-sua-casa/');
    const button = page.getByRole('button', { name: 'Menu' });
    await button.click();
    const dialog = page.getByRole('dialog', { name: 'Menu' });
    await expect(dialog).toBeVisible();
    // O axe não mede texto sobre fundo com pseudo-elementos, então o contraste do botão é calculado
    // aqui. O canvas converte qualquer formato de cor para sRGB.
    const contrast = await dialog.locator('.btn').evaluate((el) => {
      const ctx = document.createElement('canvas').getContext('2d')!;
      const luminance = (color: string) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
        const [r = 0, g = 0, b = 0] = [...ctx.getImageData(0, 0, 1, 1).data].map((v) => {
          const c = v / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const { color, backgroundColor } = getComputedStyle(el);
      const [dark = 0, light = 0] = [luminance(color), luminance(backgroundColor)].sort(
        (x, y) => x - y,
      );
      return (light + 0.05) / (dark + 0.05);
    });
    expect(contrast).toBeGreaterThan(4.5);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });
});

test.describe('galeria', () => {
  test.use({ reducedMotion: 'reduce' });
  test('abre em tela cheia, navega pelo teclado e devolve o foco', async ({ page }) => {
    await page.goto('/projetos/');
    const first = page.locator('[data-lightbox-index="0"]');
    await first.click();
    const dialog = page.locator('dialog.lightbox');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('.lightbox__count')).toHaveText(/^1 de \d+$/);
    // A foto cabe inteira na tela, seja vertical ou horizontal.
    const box = await dialog.locator('.lightbox__img').boundingBox();
    const viewport = page.viewportSize();
    expect(box && viewport).toBeTruthy();
    expect(box!.y + box!.height).toBeLessThanOrEqual(viewport!.height);
    expect(box!.x + box!.width).toBeLessThanOrEqual(viewport!.width);
    await page.keyboard.press('ArrowRight');
    await expect(dialog.locator('.lightbox__count')).toHaveText(/^2 de \d+$/);
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expect(dialog.locator('.lightbox__count')).toHaveText(/^(\d+) de \1$/);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(first).toBeFocused();
  });
});

test.describe('parceiros', () => {
  test.use({ reducedMotion: 'reduce' });

  test('perguntas frequentes abrem e fecham', async ({ page }) => {
    await page.goto('/parceiros/');
    const question = page.getByText('A Decor faz a medição e instalação para empresas parceiras?');
    await question.click();
    await expect(page.getByText(/Nosso modelo B2B é voltado ao fornecimento/)).toBeVisible();
  });

  test('formulário valida e abre o WhatsApp com as respostas', async ({ page, context }) => {
    await context.route('https://wa.me/**', (route) => route.fulfill({ body: 'ok' }));
    await page.goto('/parceiros/#formulario');
    const submit = page.getByRole('button', { name: 'Enviar pelo WhatsApp' });
    await submit.click();
    await expect(page.getByText('Informe o nome da empresa.')).toBeVisible();
    await expect(page.getByLabel('Nome da empresa')).toBeFocused();

    await page.getByLabel('Nome da empresa').fill('Loja Exemplo');
    await page.getByLabel('Nome do responsável').fill('Nome Exemplo');
    await page.getByLabel('Proprietário(a) / Sócio(a)').check();
    await page.getByLabel('WhatsApp para contato').pressSequentially('48999998888');
    await expect(page.getByLabel('WhatsApp para contato')).toHaveValue('(48) 99999-8888');
    await page.getByLabel('Loja de decoração e interiores').check();
    await page.getByLabel('Não, mas temos interesse').check();
    await page.getByLabel('Equipe própria', { exact: true }).check();
    await page.getByLabel('Em qual cidade ou região sua empresa atua?').fill('Criciúma e região');
    const opened = context.waitForEvent('page');
    await submit.click();
    const url = new URL((await opened).url());
    expect(url.href).toMatch(/^https:\/\/wa\.me\/5548996346051\?/);
    expect(url.searchParams.get('text')).toContain('*Empresa:* Loja Exemplo\n');

    // Não diz que já foi enviado, e serve de saída se o navegador bloquear a aba.
    await expect(page.getByRole('status')).toContainText('Falta só tocar em enviar');
    const link = page.getByRole('link', { name: 'abra o WhatsApp por aqui' });
    await expect(link).toHaveAttribute('href', url.href);

    // Mudou uma resposta: o link antigo não pode continuar ali. O resto do formulário fica.
    await page.getByLabel('Nome da empresa').fill('Loja Nova');
    await expect(link).toHaveCount(0);
    await expect(page.getByLabel('Nome do responsável')).toHaveValue('Nome Exemplo');
  });
});
