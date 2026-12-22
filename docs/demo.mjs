// A gravação no topo do README. Para gerar de novo, a partir da raiz do repositório:
//
//   npm run build && node docs/demo.mjs
//
// Serve o out/, percorre o site no Chromium e transforma o vídeo em docs/demo.gif.
// Precisa do ffmpeg e, uma vez, do Chromium do Playwright: npx playwright install chromium
import { execFileSync, spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

const port = 4175;
const base = `http://127.0.0.1:${port}`;
const routes = ['/', '/para-sua-casa/', '/projetos/', '/parceiros/', '/contato/'];
const size = { width: 1280, height: 800 };

const server = spawn(
  'node_modules/.bin/serve',
  ['out', '-l', String(port), '--no-port-switching', '-c', '../serve.json'],
  { stdio: 'ignore' },
);
const tmp = await mkdtemp(join(tmpdir(), 'decor-demo-'));
const video = join(tmp, 'demo.webm');
const browser = await chromium.launch();

try {
  await waitForServer(base);
  const page = await browser.newPage({ viewport: size });
  // Uma volta antes em todas as páginas e nas fotos ampliadas, para nenhuma foto aparecer
  // carregando na gravação.
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: 'networkidle' });
    await loadImages(page);
  }
  await page.goto(base + '/projetos/');
  await lightbox(page, 0);
  // A abertura da cortina fica de fora: num GIF ela sozinha passa de 10 MB.
  await page.goto(base + '/');
  await page.waitForFunction(() => !document.documentElement.classList.contains('intro-play'));

  await page.screencast.start({ path: video, size });
  await page.screencast.showActions({ duration: 300, style: { title: 'display: none' } });

  // a página inicial e a história
  await page.waitForTimeout(2000);
  await smoothScroll(page, '#history-title', 1200);
  await page.waitForTimeout(1500);

  // projetos: abre uma foto e passa para a próxima
  await navTo(page, 'Projetos', '/projetos/');
  await page.waitForTimeout(1200);
  await smoothScroll(page, '.gallery', 1000);
  await page.waitForTimeout(800);
  await lightbox(page, 1300);

  // contato, e de lá o formulário de parceria
  await navTo(page, 'Contato', '/contato/');
  await page.waitForTimeout(1800);
  await page.getByRole('link', { name: 'Quero ser parceiro Decor' }).click();
  await page.waitForURL(base + '/parceiros/#formulario');
  await page.waitForTimeout(2500);

  await page.screencast.stop();
  toGif(video, 'docs/demo.gif');
} finally {
  await browser.close();
  server.kill();
  await rm(tmp, { recursive: true, force: true });
}

async function waitForServer(target) {
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(target)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`${target} não respondeu. Rodou npm run build antes?`);
}

async function loadImages(page) {
  await page.evaluate(() =>
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = 'eager')),
  );
  await page.waitForFunction(() => [...document.images].every((img) => img.complete));
}

// Abre a segunda foto da galeria, passa para a seguinte e fecha, esperando cada foto
// decodificar antes de seguir.
async function lightbox(page, hold) {
  await page.locator('[data-lightbox-index="1"]').click();
  for (let i = 0; i < 2; i++) {
    if (i > 0) await page.getByRole('button', { name: 'Próxima' }).click();
    await page.locator('.lightbox__img').evaluate((img) => img.decode());
    await page.waitForTimeout(hold);
  }
  await page.getByRole('button', { name: 'Fechar' }).click();
  await page.waitForTimeout(hold / 2);
}

async function navTo(page, name, path) {
  await page.locator('.site-nav').getByRole('link', { name, exact: true }).click();
  await page.waitForURL(base + path);
}

// Rolagem suave até o elemento, abaixo do cabeçalho fixo, ou até onde a página for.
async function smoothScroll(page, selector, ms) {
  await page
    .locator(selector)
    .first()
    .evaluate(
      (el, ms) =>
        new Promise((done) => {
          const from = window.scrollY;
          const bottom = document.documentElement.scrollHeight - window.innerHeight;
          const to = Math.min(el.getBoundingClientRect().top + from - 120, bottom);
          const start = performance.now();
          const step = (now) => {
            const t = Math.min((now - start) / ms, 1);
            const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
            window.scrollTo({ top: from + (to - from) * eased, behavior: 'instant' });
            if (t < 1) requestAnimationFrame(step);
            else done();
          };
          requestAnimationFrame(step);
        }),
      ms,
    );
}

// 900px de largura, como o README mostra. O mpdecimate descarta os quadros em que nada se
// move, o que segura o tamanho do arquivo com tanta foto, e o -final_delay devolve a pausa
// no fim, que ele cortaria.
function toGif(input, output) {
  const filter =
    'fps=12,scale=900:-1:flags=lanczos,mpdecimate,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle';
  const args = ['-y', '-loglevel', 'error', '-i', input, '-vf', filter, '-final_delay', '200'];
  execFileSync('ffmpeg', [...args, output], { stdio: 'inherit' });
}
