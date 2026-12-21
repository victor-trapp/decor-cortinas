# DECOR CORTINAS: requisitos do projeto

Levantamento feito a partir de `SITE DECOR CORTINAS.docx` (briefing de conteúdo), `CLAUDE.MD` (direção criativa e técnica), da pasta `LOGO DECOR/` (manual da marca) e da pasta `PROJETOS/` (fotos e vídeos). O texto do briefing é a fonte da verdade: os títulos e textos do site reproduzem o documento, com a página inicial resumida em 21/12/2026.

## 1. Informações verificadas

| Item                 | Valor                                                                | Fonte                         |
| -------------------- | -------------------------------------------------------------------- | ----------------------------- |
| Nome                 | DECOR CORTINAS                                                       | briefing                      |
| Assinatura           | "A arte de vestir espaços com excelência."                           | briefing, seção 1             |
| Experiência          | 15 anos                                                              | briefing, várias seções       |
| Sede e fábrica       | Orleans, Santa Catarina                                              | briefing, seções 3 e 6        |
| Rede de parceiros    | Santa Catarina, Paraná e São Paulo                                   | briefing, seção 6             |
| Instagram            | @decorcortinas_ (https://www.instagram.com/decorcortinas_/)          | briefing (rodapé) e CLAUDE.MD |
| Linha do rodapé      | "15 anos vestindo ambientes com excelência."                         | briefing (rodapé)             |
| Azul institucional   | `#143C56`                                                            | `LOGO DECOR/CORES.png`        |
| Cor de apoio (areia) | `#F0C895`                                                            | `LOGO DECOR/CORES.png`        |
| Ícone                | capitel de coluna grega; as laterais arredondadas remetem a cortinas | `LOGO DECOR/icone.png`        |
| Tipografia do logo   | serifada desenhada sob medida, detalhes no "E" e no "R"              | `LOGO DECOR/tipo.png`         |

Observação: no cartão de cores, o valor RGB impresso para a cor areia (R240 G220 B121) não corresponde ao hexadecimal `#F0C895` (R240 G200 B149). O site usa o hexadecimal. Confirmar com o designer da marca.

## 2. Páginas

| Rota             | Página              | Conteúdo do briefing                                                                                             |
| ---------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `/`              | Início              | abertura, quem somos, nossa estrutura, duas formas de trabalhar, portfólio, onde estamos, encerramento           |
| `/para-sua-casa` | Para sua casa       | abertura, 4 soluções, atendimento em 3 etapas, portfólio, encerramento                                           |
| `/projetos`      | Nossos projetos     | abertura, galeria, encerramento                                                                                  |
| `/parceiros`     | Seja nosso parceiro | abertura, perfis, parceria em 5 etapas, aviso B2B, 5 vantagens, 3 perguntas frequentes, encerramento, formulário |
| `/contato`       | Contato             | os dois caminhos (orçamento e parceria), canais, localização                                                     |

Navegação (briefing): Início | Para sua casa | Projetos | Seja parceiro | Contato.

## 3. Inventário de conteúdo

Todo o texto do briefing foi transcrito em `src/content/*.ts`, separado por página. Nenhum texto institucional foi inventado. Ajustes feitos: hierarquia (título, subtítulo, parágrafo) e quebra de parágrafos; o sentido das frases não mudou.

Em 21/12/2026 os textos da página inicial foram resumidos a pedido: saíram as frases repetidas sobre experiência e estrutura. A seção "Nossa história" mantém o texto completo; os "15 anos" aparecem nela, na abertura e no rodapé.

Rótulos de interface que o briefing não define e que foram escritos para o site (podem ser revistos pela empresa): "Abrir imagem", "Fechar", "Anterior", "Próxima", "Menu", as mensagens de validação do formulário e o aviso de privacidade (ver seção 7).

Mensagens iniciais do WhatsApp (`whatsappMessages` em `src/config/site.ts`): a de parceiros segue o texto pedido pela empresa ("gostaria de saber mais informações sobre o modelo de fornecimento de cortinas sob medida para empresas do setor") e abre pelo formulário de Parceiros e pelo caminho "Para sua empresa" em Contato. As de clientes (casa, orçamento, conversa) foram escritas para o site e podem ser revistas pela empresa.

## 4. Recursos disponíveis

**Marca** (`LOGO DECOR/`): logotipo completo azul e areia (PNG transparente), ícone azul e areia, logotipo só texto, aplicações sobre fundo azul e areia, cartão de cores, páginas do manual sobre ícone e tipografia. Não há arquivo vetorial (SVG, AI, PDF).

**Fotos** (`PROJETOS/`, 38 arquivos de imagem):

- 8 fotos profissionais em alta resolução (`DECOR CORTINAS (n de 68).jpg`, até 4000 × 6000): um apartamento de frente para o mar. São as melhores imagens do conjunto e carregam a abertura do site.
- 2 fotos em alta resolução de um chalé (`IMG_8664/8665.JPG`).
- 5 fotos de cozinha e living (`*.jpg` com nome UUID), incluindo persianas.
- 8 imagens PNG de 1086 × 1448 ou similares (nomes UUID): ambientes com forro de madeira, cozinha curva, hall com persianas e **a única foto da fábrica** (`529B33F0…png`).
- 5 imagens baixadas do Instagram (`SaveClip.App_…jpg`, 1080 × 1440).
- 7 capturas de tela (`IMG_59xx.PNG`, `IMG_834x.PNG`): persiana em home office, voil em contraluz, mostruário de tecidos, detalhe de tecido, salão com tijolos.

**Vídeos** (`PROJETOS/`, 9 arquivos, cerca de 1 GB): 6 clipes 4K verticais (Sony) do apartamento de frente para o mar, incluindo uma cortina motorizada acionada por controle remoto; 3 clipes de iPhone com texto e marca d'água do Instagram. Não foram usados nesta versão: o site carrega rápido sem vídeo de fundo e nenhum clipe mostra a fábrica. Ver `docs/DESIGN_SYSTEM.md` para quando faria sentido usá-los.

**Não usadas**: `IMG_8342.PNG` (pessoa posando, sem contexto do projeto), `IMG_8343.PNG` (cenário com luminárias, contexto desconhecido), `IMG_5999.PNG` (resolução baixa, 1179 × 639).

**Mapa**: contornos de SC, PR e SP (e estados vizinhos, em segundo plano) gerados a partir das malhas públicas do IBGE por `scripts/build-map.mjs`.

## 5. Interações exigidas

- Abertura "The Curtain Reveal": cortinas se abrem e revelam a foto da abertura; cerca de 4,6 s; toca toda vez que a página inicial é aberta ou recarregada (pedido de 21/12/2026; o briefing pedia 1,5 a 2,5 s e uma vez por sessão); versão reduzida no celular; respeita `prefers-reduced-motion`; nunca bloqueia o conteúdo.
- Revelação de texto e imagem ao rolar, discreta.
- Menu móvel acessível.
- Galeria com tela cheia (lightbox), navegação por teclado e gesto de deslizar.
- Perguntas frequentes em acordeão acessível.
- Formulário B2B com validação, máscara de telefone brasileiro e estados de envio.

## 6. Integrações

| Integração                 | Situação                                                                                                                                            |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Instagram                  | link direto, configurado                                                                                                                            |
| WhatsApp                   | +55 (48) 99634-6051, informado pela empresa em 11/12/2026 e configurado em `src/config/site.ts`                                                     |
| Formulário B2B             | **destino não fornecido**. O formulário valida, mas informa claramente que nada foi enviado até `NEXT_PUBLIC_PARTNER_FORM_ENDPOINT` ser configurado |
| Analytics, CRM, pagamentos | fora do escopo, não implementados                                                                                                                   |

## 7. Informações faltando

1. Destino do formulário de parceria: e-mail, CRM ou serviço de formulários, e quem recebe.
2. Domínio de produção (para URLs canônicas, sitemap e Open Graph).
3. Endereço completo da fábrica (rua, número, CEP), se a empresa quiser divulgar.
4. E-mail comercial e telefone fixo, se houver.
5. CNPJ e razão social, para rodapé e dados estruturados.
6. Política de privacidade aprovada (LGPD). O site traz um aviso curto, em rascunho, junto ao formulário.
7. Nomes, locais e anos dos projetos do portfólio, se um dia a empresa quiser legendas. Hoje as fotos aparecem sem legenda (pedido de 21/12/2026).
8. Mais fotos da fábrica: equipe, corte, costura, acabamento. Só existe uma.
9. Fotos de papéis de parede e de higienização de cortinas. Não há nenhuma; essas soluções aparecem só com texto.
10. Confirmação de que as imagens baixadas do Instagram e os PNGs de 1086 × 1448 são fotos de obras entregues pela DECOR e não renderizações ou imagens editadas por IA. Algumas têm aparência de edição forte. Se forem renderizações, devem sair do portfólio.
11. Arquivo vetorial do logotipo (SVG ou PDF).

## 8. Restrições do negócio

- O modelo B2B fornece **exclusivamente cortinas de tecido sob medida**. Medição técnica, relacionamento com o cliente e instalação são do parceiro. A DECOR confecciona, entrega pronta para instalar e dá suporte técnico.
- A disponibilidade de atendimento e fornecimento é avaliada conforme a localização e as características de cada projeto: o site não promete cobertura.
- Site institucional e de geração de contatos: sem preços, carrinho, pagamento ou área do cliente.
- Nenhum número, depoimento, prêmio, cliente ou nome de projeto além do que está no briefing.
