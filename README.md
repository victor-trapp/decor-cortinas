# DECOR CORTINAS: site institucional

Site da DECOR CORTINAS (Orleans, SC): cinco páginas em português, abertura animada "The Curtain Reveal", portfólio com tela cheia e formulário de parceria B2B.

Next.js 16 (App Router, exportação estática), React 19, TypeScript estrito, CSS com tokens, React Hook Form + Zod, Playwright.

## Rodar localmente

Requer Node 20.9 ou mais novo.

```bash
npm install
cp .env.example .env.local   # preencha o que já souber
npm run dev                  # http://localhost:3000
```

As imagens otimizadas já estão em `public/images`. Só rode `npm run images` se mudar alguma foto (veja abaixo).

## Build de produção

```bash
npm run build    # gera o site estático em out/
npm start        # serve out/ em http://localhost:3000 para conferir (serve.json manda o tipo certo para .avif)
```

`out/` é HTML, CSS, JS e imagens: sobe em qualquer hospedagem estática.

## Verificações

```bash
npm run typecheck   # TypeScript
npm run lint        # ESLint
npm test            # testes unitários (telefone, validação do formulário)
npm run build
npx playwright install chromium   # uma vez
npm run test:e2e    # navegador: páginas, abertura, galeria, formulário, acessibilidade (axe), desktop e celular
```

`npm run check` roda typecheck, lint, testes unitários e build em sequência.

## Configuração (`.env.local` ou variáveis da hospedagem)

| Variável                            | Para quê                                                              | Sem ela                                                                     |
| ----------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`              | URL canônica, sitemap, Open Graph                                     | sem URL canônica; sitemap sai com localhost                                 |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`       | troca o número dos botões de WhatsApp (só dígitos: 55 + DDD + número) | usa o número oficial, +55 (48) 99634-6051, definido em `src/config/site.ts` |
| `NEXT_PUBLIC_PARTNER_FORM_ENDPOINT` | destino do formulário de parceria (recebe POST com JSON)              | o formulário valida, mas avisa que nada foi enviado                         |

São variáveis de build: depois de mudar, rode `npm run build` de novo.

Demais dados da empresa (nome, cidade, Instagram, mensagens do WhatsApp, navegação) ficam em `src/config/site.ts`. Textos das páginas ficam em `src/content/*.ts`.

### Formulário de parceria

O envio está isolado em `submitPartnerApplication` (`src/lib/partner-form.ts`). Ele faz `POST` em `NEXT_PUBLIC_PARTNER_FORM_ENDPOINT` com:

```json
{
  "empresa": "…",
  "responsavel": "…",
  "cargo": "…",
  "cargoOutro": "…",
  "whatsapp": "48999998888",
  "segmento": "…",
  "segmentoOutro": "…",
  "comercializa": "…",
  "instalacao": "…",
  "cidade": "…",
  "origem": "site: /parceiros",
  "enviadoEm": "2026-12-11T12:00:00.000Z"
}
```

Qualquer serviço que aceite JSON por POST serve (um serviço de formulários, uma automação, uma função serverless que envia e-mail). O site só mostra a mensagem de sucesso quando o destino responde 2xx. Defina com a empresa quem recebe os cadastros e revise o aviso de privacidade (`site.partnerForm.privacyNotice` em `src/config/site.ts`).

## Publicar

Qualquer hospedagem estática. Exemplos:

- **Vercel** ou **Netlify**: importe o repositório; build `npm run build`, pasta `out`. Cadastre as variáveis acima no painel.
- **Hospedagem compartilhada (cPanel, Hostinger, Locaweb)**: rode `npm run build` e envie o conteúdo de `out/` para `public_html`. As rotas usam barra final (`/parceiros/index.html`), então funcionam sem regras de reescrita.
- **Cache**: `/_next/static/*` e `/images/*` podem ter cache longo (`max-age=31536000, immutable`); as páginas HTML, cache curto.

## Fotos e portfólio

Os originais ficam em `PROJETOS/` (fotos) e `LOGO DECOR/` (marca), **fora do Git** por causa do tamanho. O site usa as versões geradas em `public/images` (AVIF e WebP em até seis larguras), que estão no repositório, então o build não precisa dos originais. Para rodar `npm run images` num clone novo, copie antes essas duas pastas para a raiz.

**Trocar ou adicionar uma foto:**

1. Coloque o arquivo em `PROJETOS/`.
2. Cadastre em `src/content/media-sources.json`: `id` (curto, sem espaços), `src`, `alt` (descreva o que se vê, em português) e, se quiser, `position` (ponto focal, ex.: `"60% 40%"`).
3. Rode `npm run images` (gera só o que falta; `npm run images -- --force` regera tudo).
4. Use o `id` onde quiser: no portfólio (`src/content/portfolio.ts`) ou nas páginas (`src/content/*.ts`).

**Portfólio:** a ordem de `src/content/portfolio.ts` é a ordem da galeria; o layout editorial (linhas 7+5, 4+4+4, 5+7) é calculado sozinho. Os campos `project`, `location` e `year` estão prontos para quando a empresa quiser legendas por projeto.

**Mapa:** os contornos vêm das malhas do IBGE. Para regerar: baixe os GeoJSON (ver comentário em `scripts/build-map.mjs`) e rode `node scripts/build-map.mjs <pasta>`.

## Documentação

- `docs/PROJECT_REQUIREMENTS.md`: o que o briefing pede, o que foi verificado e **a lista de informações que faltam**.
- `docs/DESIGN_SYSTEM.md`: cores, tipografia, grade, movimento e a abertura.
- `docs/TEST_RESULTS.md`: resultados de testes, acessibilidade e desempenho.

## Antes de publicar

1. Destino do formulário de parceria e aviso de privacidade aprovado.
2. Domínio de produção.
3. Confirmação de que todas as fotos de `PROJETOS/` são obras entregues pela DECOR (ver `docs/PROJECT_REQUIREMENTS.md` § 7).
