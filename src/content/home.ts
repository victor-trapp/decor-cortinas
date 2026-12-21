// Textos da página inicial. Fonte: SITE DECOR CORTINAS.docx, seções 1 a 8 (página inicial),
// resumidos em 21/12/2026. A seção "Nossa história" mantém o texto completo.

export const homeContent = {
  hero: {
    title: 'A arte de vestir espaços com excelência.',
    lead: 'Há 15 anos, a DECOR CORTINAS transforma ambientes com soluções personalizadas, tecidos selecionados e acabamentos que valorizam cada detalhe.',
    primary: { label: 'Conheça nossas soluções', href: '/para-sua-casa/' },
    secondary: { label: 'Seja nosso parceiro', href: '/parceiros/' },
  },
  history: {
    title: 'Nossa história é feita de detalhes.',
    lead: 'Unimos experiência, estrutura própria e sensibilidade estética para atender clientes e parceiros que buscam qualidade e sofisticação.',
    paragraphs: [
      'A DECOR CORTINAS nasceu da paixão por transformar ambientes e da convicção de que cada espaço merece uma composição única.',
      'Com 15 anos de experiência, construímos uma trajetória dedicada à confecção de cortinas sob medida, à personalização e ao cuidado com cada acabamento.',
      'Ao longo dessa história, ampliamos nossa estrutura, desenvolvemos nossa capacidade produtiva e construímos relações de confiança com clientes, arquitetos e empresas do mercado de interiores.',
    ],
    closing:
      'Mais do que vestir janelas, ajudamos a criar ambientes com conforto, identidade e sofisticação.',
  },
  structure: {
    title: 'Estrutura para grandes demandas. Excelência em cada detalhe.',
    subtitle: 'Uma grande estrutura fabril dedicada à confecção de cortinas sob medida.',
    text: 'Nossa fábrica própria, em Orleans, Santa Catarina, atende desde projetos exclusivos até demandas de grande volume, com qualidade, consistência e atenção aos acabamentos.',
    statement:
      'Nossa força está em unir a capacidade de uma grande fábrica ao cuidado artesanal que cada cortina sob medida exige.',
  },
  journeys: {
    title: 'Soluções para seus ambientes. Parcerias para seus projetos.',
    home: {
      title: 'Para sua casa',
      text: 'Cortinas sob medida, persianas, papéis de parede e higienização de cortinas.',
      cta: { label: 'Conhecer soluções', href: '/para-sua-casa/' },
      image: 'living-por-do-sol',
    },
    business: {
      title: 'Para sua empresa',
      text: 'Cortinas de tecido sob medida para empresas de decoração, arquitetura, interiores e projetos completos de Turn key.',
      note: 'Sua empresa cuida do cliente e da instalação. Nossa fábrica cuida da confecção.',
      cta: { label: 'Conhecer modelo de parceria', href: '/parceiros/' },
      image: 'salao-jantar-longo',
    },
  },
  portfolio: {
    title: 'Projetos que traduzem nossa essência.',
    text: 'Conheça alguns dos espaços que tivemos o privilégio de vestir.',
    cta: { label: 'Explorar nossos projetos', href: '/projetos/' },
    images: ['jantar-voil', 'chale-luz', 'salao-luminaria', 'quarto-mar'],
  },
  location: {
    title: 'Nossa origem é catarinense. Nosso trabalho cria conexões.',
    text: 'Nossa fábrica fica em Orleans, e nossa rede de parceiros está presente em Santa Catarina, Paraná e São Paulo.',
    availability:
      'A disponibilidade de atendimento e fornecimento é avaliada conforme a localização e as características de cada projeto.',
  },
  closing: {
    title: 'Vamos vestir seu próximo projeto?',
    text: 'Seja para transformar um ambiente ou desenvolver uma parceria comercial, queremos conhecer suas ideias.',
    quote: { label: 'Quero um orçamento' },
    partner: { label: 'Quero ser parceiro', href: '/parceiros/#formulario' },
  },
} as const;
