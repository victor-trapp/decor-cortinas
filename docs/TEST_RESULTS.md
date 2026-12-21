# DECOR CORTINAS: resultados de testes

Medido em 11/12/2026 sobre o build estático (`npm run build`, pasta `out/`) servido localmente com `npx serve out -l 4173 -c ../serve.json`.

Ambiente: Ubuntu 24.04, 4 núcleos, Node 20.19, Next.js 16.5.1, Playwright 1.66 com Chromium 1259 (headless), Lighthouse 13.8.

## Resumo

| Verificação                                         | Resultado                                                                       |
| --------------------------------------------------- | ------------------------------------------------------------------------------- |
| TypeScript (`npm run typecheck`)                    | 0 erros                                                                         |
| ESLint (`npm run lint`)                             | 0 problemas                                                                     |
| Prettier (`npx prettier --check .`)                 | todos os arquivos formatados                                                    |
| Testes unitários (`npm test`)                       | 20 de 20 passam                                                                 |
| Testes no navegador (`npm run test:e2e`)            | 106 passam, 12 pulados (testes só de celular no projeto desktop), em 13/12/2026 |
| axe-core, WCAG 2.2 AA, 5 páginas, desktop e celular | 0 violações                                                                     |
| Lighthouse, acessibilidade                          | 100 em todas as páginas                                                         |
| Lighthouse, desempenho no celular                   | 95 a 100                                                                        |
| Lighthouse, desempenho no desktop                   | 100                                                                             |
| CLS                                                 | 0 em todas as páginas                                                           |

## O que os testes cobrem

**Unitários** (`tests/unit`): máscara e validação de telefone brasileiro, esquema do formulário de parceiros (campos obrigatórios, opções "Outro" com texto, WhatsApp) e o envio: sem endpoint configurado o resultado é `not-configured` e nada é enviado.

**Navegador** (`tests/e2e/site.spec.ts`), em desktop 1440x900 e celular (Pixel 7):

- cada página tem um único `h1` com o texto do briefing e `lang="pt-BR"`;
- nenhuma página rola na horizontal;
- todas as imagens visíveis carregam e todas têm `alt` definido;
- com movimento ligado, rolando como um visitante: a cada parada, tudo que está na tela abriu e suas imagens já foram pedidas; no fim, toda imagem pedida carregou e nenhuma ficou recortada;
- verificação axe com as regras WCAG 2.0, 2.1 e 2.2 nível A e AA;
- The Curtain Reveal: toca ao abrir a página inicial e a cada recarga, não toca ao voltar por um link do site, não é pulada pela tecla presa de um F5, sai da tela no prazo mesmo que a animação trave, não toca com movimento reduzido e o conteúdo aparece sem JavaScript;
- navegação principal por todas as páginas, no desktop e pelo menu do celular;
- menu do celular abre e fecha com Esc, e o botão dentro dele tem contraste de pelo menos 4,5:1;
- galeria: abre em tela cheia, troca pelas setas do teclado, fecha com Esc e devolve o foco ao botão que a abriu;
- perguntas frequentes abrem e fecham;
- formulário de parceiros: valida os campos e, sem endpoint, mostra "Nada foi enviado" e nunca uma mensagem de sucesso;
- contato: mostra o WhatsApp oficial, +55 (48) 99634-6051, com link `wa.me`;
- WhatsApp de parceiros (em Contato e no formulário de Parceiros) abre com a mensagem para empresas;
- com movimento ligado, o menu abre cada página pelo começo;
- clicar na foto dos painéis "Para sua casa" e "Para sua empresa" abre a página;
- o WhatsApp flutuante nunca fica sobre um botão, em nenhuma página;
- celular em pé, 360x780 e 393x852: nas aberturas com foto (Início, Para sua casa, Parceiros) o texto fica sobre a foto, e título e botão principal cabem na primeira tela;
- celular deitado, 852x393: nenhuma página rola na horizontal, o título cabe na primeira tela e nenhuma foto passa da altura da tela.

## Desempenho (Lighthouse)

Celular usa a emulação padrão do Lighthouse (aparelho intermediário, rede 4G lenta simulada). Desktop usa `--preset=desktop`.

| Página            | Perfil  | Desempenho | Acessib. | Boas práticas | SEO | FCP   | LCP   | TBT    | CLS | Peso    |
| ----------------- | ------- | ---------- | -------- | ------------- | --- | ----- | ----- | ------ | --- | ------- |
| `/`               | celular | 98         | 100      | 100           | 100 | 1,0 s | 1,0 s | 160 ms | 0   | 373 KiB |
| `/`               | desktop | 100        | 100      | 100           | 100 | 0,3 s | 0,3 s | 20 ms  | 0   | 401 KiB |
| `/para-sua-casa/` | celular | 98         | 100      | 100           | 100 | 0,8 s | 1,2 s | 150 ms | 0   | 297 KiB |
| `/para-sua-casa/` | desktop | 100        | 100      | 100           | 100 | 0,2 s | 0,3 s | 0 ms   | 0   | 376 KiB |
| `/projetos/`      | celular | 98         | 100      | 100           | 100 | 0,8 s | 1,3 s | 160 ms | 0   | 381 KiB |
| `/projetos/`      | desktop | 100        | 100      | 100           | 100 | 0,2 s | 0,3 s | 0 ms   | 0   | 417 KiB |
| `/parceiros/`     | celular | 95         | 100      | 100           | 100 | 0,8 s | 1,6 s | 250 ms | 0   | 353 KiB |
| `/parceiros/`     | desktop | 100        | 100      | 100           | 100 | 0,2 s | 0,4 s | 0 ms   | 0   | 376 KiB |
| `/contato/`       | celular | 100        | 100      | 100           | 100 | 0,8 s | 0,8 s | 50 ms  | 0   | 310 KiB |
| `/contato/`       | desktop | 100        | 100      | 100           | 100 | 0,2 s | 0,2 s | 0 ms   | 0   | 360 KiB |

Na página inicial a medição inclui The Curtain Reveal, porque o Lighthouse abre cada página numa sessão nova.

As linhas de celular de `/`, `/para-sua-casa/` e `/parceiros/` foram medidas de novo depois dos ajustes de celular abaixo. Em `/parceiros/`, três medições deram 94, 95 e 96, com o LCP sempre em 1,6 s: a diferença é o TBT, que varia de uma rodada para outra nesta máquina. A tabela mostra a do meio.

**Leia com cuidado:** o servidor é local, sem latência real de rede, sem CDN e sem compressão configurada no servidor. Os números de produção vão ser piores. Meça de novo no domínio final, com o PageSpeed Insights ou o Lighthouse, depois da publicação. O peso é o da primeira tela; as demais imagens carregam conforme a rolagem.

## Imagens que não apareciam (corrigido)

**Sintoma:** com o navegador em uso normal, a maioria das fotos não aparecia. Só as que já estavam na primeira tela ao abrir a página.

**Causa:** cada moldura de foto começava recortada à largura zero (`clip-path: inset(0 50%)`) e só abria quando um `IntersectionObserver` a via entrar na tela. O Chromium aplica o `clip-path` do próprio elemento observado ao cálculo: a área visível de uma moldura fechada é sempre zero, então ela nunca "entrava" e nunca abria. As fotos baixavam, mas ficavam invisíveis. Um segundo efeito: o carregamento preguiçoso do navegador também não começa dentro de um recorte, então a foto só era pedida depois de a moldura abrir.

**Correção:** o recorte saiu da moldura observada e passou para a `<picture>` dentro dela; a moldura é observada sem recorte. As imagens passam a carregar uma tela antes de chegar (a faixa com rolagem lateral carrega inteira). A primeira foto da galeria, que é o maior elemento da primeira tela, aparece sem animação para não atrasar o LCP.

**Por que os testes não pegaram:** todas as verificações de imagem rodavam com movimento reduzido, que desliga a abertura. O teste novo roda com movimento ligado e falha com o código antigo (conferido revertendo a correção).

**Servidor local:** o `serve` não conhece `.avif` e mandava essas imagens sem `Content-Type`. O `serve.json` na raiz corrige isso para `npm start` e para os testes. Hospedagens como Vercel, Netlify e nginx já mandam o tipo certo.

## Botões e abertura (13/12/2026)

**Problemas encontrados e corrigidos.** Os quatro já existiam antes da troca de visual, e os testes novos falham na versão antiga:

- **Páginas abriam pela metade.** Do topo da página inicial, qualquer link do menu caía na segunda seção da página nova, depois do título. Com `scroll-behavior: smooth` no CSS, o Next 16 exige `data-scroll-behavior="smooth"` no `<html>`. O teste de navegação não pegava porque rodava com movimento reduzido.
- **Painéis da página inicial** reagiam ao ponteiro na foto inteira, mas só o botão era clicável.
- **WhatsApp flutuante** cobria parte do botão principal na primeira tela do celular em Início, Para sua casa e Parceiros.
- **Menu do celular:** o botão "Quero ser parceiro" tinha texto claro sobre areia, contraste 1,37:1. O axe não acusa, porque não mede texto sobre fundo com pseudo-elementos.

**Quadros por segundo da abertura**, antes e depois, em Chromium sem placa de vídeo (média de 5 rodadas, de 0,6 a 1,9 s):

| Perfil           | Antes | Depois |
| ---------------- | ----- | ------ |
| Pixel 7          | 60    | 59     |
| iPhone 13        | 60    | 60     |
| Desktop 1440x900 | 51    | 37     |

O desktop sem placa de vídeo é o pior caso, porque o processador desenha cada camada. Não foi possível medir com placa de vídeo nesta máquina: confira num computador comum. Se precisar aliviar, o voil é a camada que mais pesa.

As tabelas de Lighthouse acima são de 11/12/2026, anteriores a estas mudanças. LCP e CLS da página inicial foram conferidos de novo: LCP em torno de 0,5 s, CLS 0.

## Celular

**Pedido:** no desktop o texto da abertura fica sobre a foto; no celular a foto ia para cima e o texto para baixo, e as páginas não se ajustavam bem à tela.

**O que mudou:**

- **Aberturas com foto** (Início, Para sua casa, Parceiros): no celular, o texto fica sobre a foto, como no desktop, com um véu azul-escuro que sobe do pé da foto. Título, texto e botões cabem na primeira tela em 360, 393 e 440 px de largura. O botão principal usa a mesma cor do desktop em cada página.
- **Contraste sobre a foto**, medido pixel a pixel: o script esconde o texto, fotografa o fundo e compara a cor do texto com o pixel mais claro atrás de cada título e parágrafo (percentil 98, para um ponto isolado não decidir sozinho). Pior caso em 360, 393, 440 e 667x375: títulos 3,47:1 (mínimo 3:1), parágrafos acima de 4,5:1. O axe não mede texto sobre imagem; por isso essa medição à parte.
- **Celular deitado** (altura até 32em): a abertura cabe numa tela; nas larguras até 48em o véu vem da esquerda, atrás do texto; acima disso a abertura dividida dá mais espaço ao texto. Nenhuma foto passa da altura da tela: a moldura encolhe e mantém a proporção, sem cortar. O mapa e os painéis "Para sua casa" e "Para sua empresa" também cabem numa tela.
- **Toque:** efeitos de hover só valem em aparelhos com mouse (`@media (hover: hover)`), para não ficarem presos depois do toque; botões e caminhos de encerramento respondem ao toque com `:active`. Links do rodapé com 44 px de altura em telas de toque.
- **Rodapé** em duas colunas até 40em; espaçamento entre seções menor em telas pequenas.

**Teste que trava a regressão:** os testes `celular` falham quando a abertura volta a empilhar ou quando a moldura volta a passar da tela (conferido revertendo as duas correções: 9 falhas; restaurado: 11 passam).

## Revisão visual

Capturas de todas as páginas em 1440x900 e iPhone 13, mais o mapa e o rodapé em 1024 e 1280. Problemas encontrados e corrigidos nesta rodada:

- logotipo do cabeçalho pequeno demais para ler "CORTINAS": cabeçalho passou a 88 px e o logo a 58 px (46 px no celular);
- menu sobre a foto da página inicial com pouco contraste: véu claro no topo da foto;
- mapa: estados vizinhos saíam da faixa azul e cobriam a legenda; agora ficam recortados com bordas em degradê e mais apagados, e os rótulos ficam fora da máscara;
- "Para sua casa" no celular: as soluções não empilhavam (regra do celular perdia na especificidade do CSS) e a faixa de inspiração não rolava na lateral;
- painel "Para sua empresa" no celular: véu escuro mais alto para o texto não cair sobre o letreiro iluminado;
- rodapé em 1024 px: o link do Instagram quebrava em duas linhas; a marca passou para cima das colunas abaixo de 80em;
- galeria: ao fechar depois de navegar por outras fotos, o foco ia para a foto que estava aberta e não para a que abriu a galeria;
- faixa com rolagem lateral sem foco pelo teclado (axe `scrollable-region-focusable`): agora recebe foco e tem rótulo;
- abertura: a camada da cortina terminava com `visibility: visible` no Chromium, embora fora da tela; agora termina realmente oculta;
- link "Pular para o conteúdo": anel de foco com contraste 1,4:1; passou a usar a cor de foco padrão.

## O que não foi testado

- **Outros navegadores.** Todos os testes automáticos rodam no Chromium. Falta conferir Safari (macOS e iPhone) e Firefox à mão, principalmente a abertura, a galeria e o menu do celular.
- **Leitores de tela.** O axe e o Lighthouse não substituem um teste com VoiceOver ou NVDA.
- **Envio real do formulário.** Não há endpoint configurado (`NEXT_PUBLIC_PARTNER_FORM_ENDPOINT`). Os testes só garantem que nada é enviado e que o site não finge sucesso. Depois de configurar, teste um envio real de ponta a ponta.
- **WhatsApp no aparelho.** O teste confere o link `wa.me`; falta abrir num celular e ver que cada botão abre a conversa com a mensagem inicial da jornada.
- **Aparelhos reais.** A versão de celular foi conferida em emulação (360x780, 393x852, 440x956, 667x375 e 852x393) e aberta num iPhone pela rede local. Falta um Android real e o Safari deitado.

## Como repetir

```bash
npm ci
npx playwright install chromium   # na primeira vez
npm run check                     # typecheck, lint, unitários e build
npm run test:e2e                  # sobe o servidor de out/ na porta 4173 sozinho
npx serve out -l 4173 -c ../serve.json   # em outro terminal, para as capturas
node tests/screenshots.mjs http://127.0.0.1:4173 test-results/screenshots
```

Para o Lighthouse, com o site servido: `npx lighthouse http://127.0.0.1:4173/ --view` (e `--preset=desktop` para o desktop).
