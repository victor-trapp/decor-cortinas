# DECOR CORTINAS: sistema de design

## A ideia

O site abre e fecha como as cortinas que a DECOR faz. O tecido azul se afasta e revela ambientes reais. Tudo deriva disso:

- **The Curtain Reveal** na abertura da página inicial.
- Imagens que se revelam do centro para as laterais (`data-reveal="curtain"`).
- Menu móvel com duas folhas azuis que se fecham sobre a página.
- O fio areia que costura as etapas do atendimento.

A marca já traz essa leitura: o ícone é um capitel grego cujas laterais arredondadas lembram cortinas (manual, `LOGO DECOR/icone.png`).

## Cor

Valores do cartão de cores da marca (`LOGO DECOR/CORES.png`), convertidos para OKLCH. Tokens em `src/styles/tokens.css`.

| Papel              | Token               | Valor                                | Uso                                                                               |
| ------------------ | ------------------- | ------------------------------------ | --------------------------------------------------------------------------------- |
| Azul institucional | `--color-navy`      | `oklch(34.1% 0.064 241)` = `#143C56` | campos azuis, botão primário, títulos                                             |
| Azul profundo      | `--color-navy-deep` | `oklch(24.5% 0.048 241)`             | rodapé, tela cheia da galeria                                                     |
| Areia              | `--color-sand`      | `oklch(85.5% 0.08 73)` = `#F0C895`   | sinal sobre o azul: botão primário no azul, fio das etapas, Orleans no mapa, foco |
| Papel              | `--color-paper`     | `oklch(97.4% 0.006 241)`             | fundo, branco frio puxado para o azul                                             |
| Papel 2 e 3        | `--color-paper-2/3` |                                      | faixas tonais (formulário, processo B2B)                                          |
| Tinta              | `--color-ink`       | `oklch(21% 0.04 241)`                | texto corrido (16,4:1 sobre o papel)                                              |
| Apoio              | `--color-muted`     | `oklch(49% 0.03 241)`                | rótulos (5,8:1)                                                                   |

**Postura:** comprometida. O azul ocupa cerca de 40% de cada página em campos inteiros (estrutura, atendimento, onde estamos, vantagens, rodapé). A areia nunca é fundo de seção: o briefing pede que o bege não domine.

**Contraste verificado:** todos os pares de texto passam 4,5:1; o anel de foco é `oklch(50% 0.15 245)` sobre o papel (5,4:1) e areia sobre o azul (7,6:1). Dentro de `.field` e `.on-photo`, os tokens de tinta, regra e foco trocam no mesmo bloco.

**Texto sobre foto no celular:** as aberturas com foto usam `.photo-ink` (só até 48em), que troca a tinta para clara sobre o véu `--color-photo-scrim` (azul-escuro a 76%, 42% na transição, transparente no topo). O título leva um halo do mesmo véu, para separar as letras de pontos claros da foto. O botão principal mantém a cor que tem no desktop em cada página. O axe não mede contraste sobre imagem: a medição pixel a pixel está em `docs/TEST_RESULTS.md`, seção Celular. Ao trocar a foto de uma abertura, meça de novo.

## Tipografia

| Papel   | Fonte                                                             | Por quê                                                                                              |
| ------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Títulos | **Marcellus** 400 (Google Fonts, auto-hospedada pelo `next/font`) | romana de serifas abertas, da mesma família visual das letras do logotipo e da coluna grega do ícone |
| Texto   | **Jost** variável, 400 e 500                                      | geométrica, como o "CORTINAS" do logotipo; boa leitura em 17 px                                      |

Ambas cobrem todos os acentos do português no subconjunto `latin`. `font-display: swap` com fallback de métricas ajustadas pelo `next/font` (sem salto de layout).

Escala (fluida, `clamp`): corpo 17 px; título de seção até 64 px; título de página até 92 px; numeral até 160 px. Títulos sempre em um só peso, uma cor, `text-wrap: balance`. Rótulos em Jost 500, um passo menor, sem caixa alta nem espaçamento.

## Espaço e grade

- Escala de espaço de 2 a 200 px (`--space-3xs` a `--space-5xl`). Nenhum `padding`, `margin` ou `gap` fora dela.
- Container de 1440 px centralizado; margens laterais fluidas (20 a 64 px). Em telas maiores, as margens crescem e a grade não.
- Grade de 12 colunas com `minmax(0, 1fr)`; composições assimétricas (5+7, 7+5, 6+3+3) em vez de três cartões iguais.
- Seções separadas por 168 px no desktop (112 e 88 px em telas menores), alternando papel, faixa tonal e campo azul.

## Bordas e superfícies

Cantos retos (raio 0) em botões, campos e imagens: arquitetura, não aplicativo. Fios de 1 px organizam listas, FAQ e formulário. Nenhum cartão dentro de cartão, nenhuma sombra decorativa: a única sombra é a das folhas da cortina.

## Fotografia

- Fotos reais da empresa em todos os espaços, sempre grandes: meia tela ou mais, ou de ponta a ponta.
- Fotos sem legenda, no site inteiro (pedido de 21/12/2026). O que se vê fica no `alt`, para leitores de tela.
- Direção de arte na abertura: recorte horizontal no desktop, vertical no celular (`media-sources.json`, campo `crops`).
- Fotos de fábrica: só a real (`fabrica`). Não usar fotos genéricas de indústria.
- No celular, o texto da abertura fica sobre a foto, como no desktop. Não empilhar foto e texto na abertura.
- Celular deitado (altura até 32em): nenhuma moldura passa da altura da tela (`max-height: 85svh`). Com `aspect-ratio`, a largura acompanha o limite, então a foto encolhe inteira, sem corte.

## Movimento

| Peça                                 | Duração                   | Curva                                                                                   |
| ------------------------------------ | ------------------------- | --------------------------------------------------------------------------------------- |
| Abertura (cortina)                   | cerca de 4,6 s            | `--ease-curtain` (mais espalhada que a `--ease-fabric`, para o movimento parecer lento) |
| Revelação de imagem                  | 1,7 s                     | `--ease-fabric` (sai devagar, corre solta, assenta sem tranco)                          |
| Revelação de texto                   | 1,2 s, 90 ms entre blocos | `--ease-soft`                                                                           |
| Menu do celular                      | 0,6 s                     | `--ease-fabric`                                                                         |
| Respostas curtas (cor, borda, ícone) | 120 a 420 ms              | `--ease-out`                                                                            |

Regras: só `transform`, `opacity` e `clip-path`; o `clip-path` da revelação fica na `<picture>`, nunca no elemento observado (o Chromium aplica o recorte do próprio alvo ao `IntersectionObserver`, e uma moldura fechada nunca "entraria" na tela); uma linguagem de revelação no site inteiro; nada de parallax, cursor personalizado ou rolagem sequestrada. Com `prefers-reduced-motion: reduce`, a abertura não toca e tudo aparece no estado final. Sem JavaScript, tudo aparece pronto.

**Sem GSAP nem Motion.** A abertura é uma sequência fixa de poucos elementos: CSS faz isso começando no primeiro paint, sem esperar o download e a hidratação do JavaScript, e sem dependência extra. O resto do movimento é CSS mais um `IntersectionObserver`. Se um dia houver uma sequência controlada pela rolagem, aí vale avaliar GSAP.

### The Curtain Reveal

- Ligada por um script inline no `<head>` (`src/app/layout.tsx`): toda vez que a página inicial é aberta ou recarregada, nunca com movimento reduzido. Voltar para o início por um link do site não toca de novo.
- Duas camadas, como numa janela de verdade: o tecido azul na frente e o voil translúcido atrás, que abre 0,2 s depois e deixa a luz entrar aos poucos.
- As dobras são gradientes sobrepostos (períodos diferentes, para não parecerem regulares); o azul leva uma trama fina de ruído SVG.
- Cada folha faz um movimento só, do começo ao fim: correr (`translate`) e franzir (`scale`) têm a mesma duração e a mesma curva. A versão anterior franzia, parava e depois saía: a borda caía a 50 px/s no meio do caminho e terminava a 5.200 px/s, e era isso que parecia travado. Agora a velocidade sobe e desce uma vez.
- A barra atrasa em relação ao trilho (`skewX`, até 4 graus) e assenta no fim.
- Uma camada de composição por folha. Não aninhar elementos animados aqui: em máquina sem placa de vídeo isso derruba os quadros.
- O logotipo areia aparece na emenda e some antes da abertura.
- Menu, título, texto e botões ficam prontos atrás do tecido, sem esperar a cortina: como ela toca a cada carregamento, a espera fazia o site parecer lento (menu aos 3,9 s; antes, 0,1 s ao recarregar).
- Só a cortina se mexe durante a abertura. O zoom da foto (106% para 100%) roda apenas quando a cortina não toca.
- `pointer-events: none` o tempo todo; qualquer clique, toque, rolagem ou tecla pula a abertura. A repetição de uma tecla presa (F5, Ctrl+R) não conta.
- Fica na raiz da página inicial (`src/app/page.tsx`), fora das seções: ao recarregar no meio da página, cobre a tela toda.

## Componentes

`src/components/`: `layout/` (cabeçalho, menu móvel, rodapé), `sections/` (seções das páginas), `motion/` (abertura e revelação), `ui/` (imagem, logotipo, link do WhatsApp), `forms/` (formulário B2B), `portfolio/` (galeria e tela cheia).

Estados de controle: repouso, hover, foco visível (instantâneo), ativo, desabilitado (opacidade, cursor e atributo nativo), carregando e erro no formulário.

### Botões

Todo botão que leva a algum lugar usa `ui/ButtonLink.tsx`. O ícone é escolhido sozinho: seta para outra página, seta para baixo para outro ponto da mesma página, símbolo do WhatsApp para a conversa.

- **Principal:** rótulo em Marcellus à esquerda, ícone à direita, sobre cor chapada. No hover, o fundo clareia um tom e a seta anda 4 px. Sem dobras nem efeito de cortina: foi testado em 13/12/2026 e descartado. A cortina fica na abertura, nas fotos e no menu do celular.
- **Secundário:** texto sobre um fio, sem caixa. O par "caixa cheia e caixa vazada" não volta: é o que dava cara de modelo pronto.
- **WhatsApp flutuante:** azul e areia, com o símbolo. Sai da frente quando um botão da página passa por baixo dele (`WhatsappFloat.tsx`), para não roubar o toque. Para voltar ao verde oficial, troque `--color-whatsapp*` em `tokens.css`.

Hover só dentro de `@media (hover: hover)`: no toque ele ficaria preso depois do toque. Em telas de toque, `:active` dá a resposta (o fundo muda de tom e o botão desce 1 px) e os alvos têm pelo menos 44 px.

## Vídeos (não usados nesta versão)

Os clipes 4K em `PROJETOS/` são verticais e pesados (até 155 MB). Um bom uso futuro: o clipe da cortina motorizada (`C3963.mp4`, 6 s) na seção de persianas ou para empresas de automação, recortado para 720p, sem som, em loop curto, abaixo de 1,5 MB, com pôster e botão de pausa. Comando de partida:

```bash
ffmpeg -i PROJETOS/C3963.mp4 -vf "scale=720:-2,fps=30" -an -c:v libx264 -crf 28 -preset slow -movflags +faststart public/videos/cortina-motorizada.mp4
```
