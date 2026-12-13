// Capturas de tela de revisão (desktop e celular) de todas as páginas.
// Uso: com o site servido (npm start ou npx serve out -l 4173 -c ../serve.json), rode:
//   node tests/screenshots.mjs [http://127.0.0.1:4173] [pasta de saída]
import { mkdir } from 'node:fs/promises';
import { chromium, devices } from '@playwright/test';

const base = process.argv[2] ?? 'http://127.0.0.1:4173';
const out = process.argv[3] ?? 'test-results/screenshots';
const routes = ['/', '/para-sua-casa/', '/projetos/', '/parceiros/', '/contato/'];
const sizes = [
  { name: 'desktop', viewport: { width: 1440, height: 900 } },
  { name: 'mobile', ...devices['iPhone 13'] },
];

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
for (const size of sizes) {
  const context = await browser.newContext({ ...size, reducedMotion: 'reduce' });
  const page = await context.newPage();
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
      window.scrollTo(0, 0);
    });
    // Imagens com loading="lazy" disparam durante a rolagem; espera todas terminarem
    // (menos as que ficam fora da largura da tela, numa faixa com rolagem lateral).
    await page.waitForFunction(
      () =>
        [...document.images]
          .filter((img) => img.getBoundingClientRect().left < window.innerWidth)
          .every((img) => img.complete),
      null,
      { timeout: 30_000 },
    );
    await page.waitForTimeout(300);
    const slug = route === '/' ? 'inicio' : route.replaceAll('/', '');
    await page.screenshot({ path: `${out}/${size.name}-${slug}-fold.png` });
    await page.screenshot({ path: `${out}/${size.name}-${slug}-full.png`, fullPage: true });
  }
  await context.close();
}
await browser.close();
console.log(`capturas em ${out}`);
