import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.PORT ?? 4173);
const baseURL = `http://127.0.0.1:${PORT}`;
// Os testes unitários não precisam do site no ar.
const unitOnly =
  process.argv.includes('--project=unit') &&
  !process.argv.some((a) => /--project=(desktop|mobile)/.test(a));

/**
 * unit: funções puras (telefone, validação do formulário), sem navegador.
 * desktop e mobile: o site exportado (out/), servido como em produção. Rode `npm run build` antes.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'unit', testDir: './tests/unit' },
    {
      name: 'desktop',
      testDir: './tests/e2e',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    { name: 'mobile', testDir: './tests/e2e', use: { ...devices['Pixel 7'] } },
  ],
  webServer: unitOnly
    ? undefined
    : {
        command: `npx serve out -l ${PORT} --no-port-switching -c ../serve.json`,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
      },
});
