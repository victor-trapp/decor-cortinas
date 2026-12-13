// Textos da página Para sua casa. Fonte: SITE DECOR CORTINAS.docx, seção PARA SUA CASA.

export const casaContent = {
  hero: {
    title: 'Sua casa merece ser vestida com personalidade.',
    paragraphs: [
      'Acreditamos que cada ambiente merece escolhas que combinem estética, conforto e funcionalidade.',
      'Na DECOR CORTINAS, oferecemos soluções personalizadas para valorizar a arquitetura, controlar a luminosidade e tornar os espaços ainda mais acolhedores.',
    ],
    cta: { label: 'Quero transformar meu ambiente' },
    image: 'quarto-floral',
  },
  solutionsTitle: 'Nossas soluções',
  solutions: [
    {
      id: 'cortinas',
      title: 'Cortinas sob medida',
      tagline: 'Elegância, leveza e personalidade em cada detalhe.',
      text: 'Desenvolvemos cortinas sob medida que respeitam as proporções e a identidade de cada ambiente, com atenção à escolha dos tecidos, ao caimento e aos acabamentos.',
      image: 'voil-contraluz',
    },
    {
      id: 'persianas',
      title: 'Persianas',
      tagline: 'Funcionalidade e estética em equilíbrio.',
      text: 'Oferecemos soluções em persianas para diferentes necessidades de luminosidade, privacidade e conforto, sempre considerando a proposta visual do espaço.',
      image: 'escritorio-persiana',
    },
    {
      id: 'papeis-de-parede',
      title: 'Papéis de parede',
      tagline: 'Texturas e personalidade para transformar ambientes.',
      text: 'Os papéis de parede acrescentam profundidade, identidade e novas possibilidades de composição, valorizando desde pequenos detalhes até paredes de destaque.',
      image: null,
    },
    {
      id: 'higienizacao',
      title: 'Higienização de cortinas',
      tagline: 'Cuidado para preservar a beleza dos ambientes.',
      text: 'Oferecemos o serviço de higienização de cortinas, com avaliação das características do tecido e das necessidades de cada peça.',
      image: 'tecido-detalhe',
    },
  ],
  process: {
    title: 'Cada ambiente merece um atendimento personalizado.',
    steps: [
      {
        number: '01',
        title: 'Conhecemos sua necessidade',
        text: 'Entendemos o ambiente, suas preferências e o resultado que deseja alcançar.',
      },
      {
        number: '02',
        title: 'Definimos a solução',
        text: 'Orientamos sobre as opções adequadas e elaboramos uma proposta considerando as características do espaço.',
      },
      {
        number: '03',
        title: 'Cuidamos da execução',
        text: 'Após a aprovação, organizamos as etapas necessárias ao serviço contratado, com atenção à qualidade e à finalização.',
      },
    ],
  },
  portfolio: {
    title: 'Inspire-se em ambientes que já vestimos.',
    text: 'Conheça projetos em que tecidos, luz e arquitetura se encontram para criar espaços únicos.',
    images: [
      'quarto-claro',
      'living-integrado',
      'chale-banheira',
      'suite-varanda',
      'cozinha-bancada',
    ],
    cta: { label: 'Explorar nossos projetos', href: '/projetos/' },
  },
  closing: {
    title: 'O próximo ambiente pode ser o seu.',
    text: 'Conte-nos o que você imagina para seu espaço. Nossa equipe terá prazer em conhecer suas necessidades.',
    quote: { label: 'Solicitar orçamento', href: '/contato/#orcamento' },
    whatsapp: { label: 'Conversar pelo WhatsApp' },
  },
} as const;
