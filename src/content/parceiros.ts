// Textos da página Seja nosso parceiro. Fonte: SITE DECOR CORTINAS.docx, seção SEJA NOSSO PARCEIRO.

export type Responsible = 'parceiro' | 'decor';

export const parceirosContent = {
  hero: {
    title: 'Sua empresa vende. Nossa fábrica confecciona.',
    paragraphs: [
      'Amplie as soluções oferecidas aos seus clientes com cortinas de tecido sob medida, produzidas por uma empresa com 15 anos de experiência e estrutura fabril própria.',
      'A DECOR CORTINAS é sua parceira no fornecimento especializado de cortinas prontas para instalação.',
    ],
    primary: { label: 'Quero ser parceiro', href: '#formulario' },
    secondary: { label: 'Entender como funciona', href: '#como-funciona' },
    image: 'salao-luminaria',
  },
  audience: {
    title: 'Uma parceria pensada para quem trabalha com interiores.',
    text: 'Nosso modelo de fornecimento atende empresas que desejam oferecer cortinas de tecido sob medida sem precisar manter uma estrutura própria de confecção.',
    profilesLabel: 'Perfis de parceiros',
    profiles: [
      'Lojas de decoração e acabamentos',
      'Revendas de persianas e papéis de parede',
      'Escritórios e empresas de arquitetura e interiores',
      'Empresas que executam projetos completos ou turnkey',
      'Empresas de automação residencial',
      'Showrooms de móveis e decoração',
    ],
    closing:
      'Se sua empresa já atende clientes que precisam de cortinas, podemos complementar suas soluções com nossa especialidade.',
  },
  process: {
    title: 'Cada empresa na sua especialidade. Um resultado construído em conjunto.',
    lanes: { parceiro: 'Sua empresa', decor: 'DECOR' },
    steps: [
      {
        number: '01',
        who: 'parceiro',
        title: 'Sua empresa atende o cliente',
        text: 'O parceiro mantém o relacionamento comercial, apresenta as soluções e identifica as necessidades do projeto.',
      },
      {
        number: '02',
        who: 'decor',
        title: 'Nós oferecemos suporte especializado',
        text: 'A DECOR auxilia com orientações sobre tecidos, modelos, acabamentos e informações necessárias à confecção.',
      },
      {
        number: '03',
        who: 'parceiro',
        title: 'Sua equipe realiza as medições',
        text: 'A medição técnica e a definição das medidas finais são de responsabilidade do parceiro.',
      },
      {
        number: '04',
        who: 'decor',
        title: 'Nossa fábrica confecciona as cortinas',
        text: 'Após a aprovação das especificações, realizamos a confecção e fornecemos as cortinas prontas para instalação.',
      },
      {
        number: '05',
        who: 'parceiro',
        title: 'Sua equipe realiza a instalação',
        text: 'O parceiro conduz a instalação e a entrega ao cliente, contando com nosso suporte técnico relacionado ao fornecimento.',
      },
    ] satisfies { number: string; who: Responsible; title: string; text: string }[],
    noticeLabel: 'Informação importante',
    notice: 'Nesse modelo, a DECOR fornece exclusivamente cortinas de tecido sob medida.',
  },
  advantages: {
    title: 'A estrutura de uma fábrica. A atenção de quem conhece cada detalhe.',
    items: [
      {
        title: '15 anos de experiência',
        text: 'Conhecimento construído ao longo de uma trajetória especializada em cortinas sob medida.',
      },
      {
        title: 'Fábrica própria',
        text: 'Estrutura produtiva para atender projetos personalizados e demandas de maior volume.',
      },
      {
        title: 'Confecção de alto padrão',
        text: 'Atenção às especificações, à qualidade dos materiais e aos acabamentos.',
      },
      {
        title: 'Ampliação do portfólio',
        text: 'Sua empresa pode passar a oferecer cortinas de tecido sem precisar investir em confecção própria.',
      },
      {
        title: 'Suporte técnico',
        text: 'Orientações especializadas para auxiliar a equipe do parceiro durante as etapas de fornecimento.',
      },
    ],
  },
  faq: {
    title: 'Perguntas frequentes',
    items: [
      {
        question: 'A DECOR faz a medição e instalação para empresas parceiras?',
        answer:
          'Não. Nosso modelo B2B é voltado ao fornecimento das cortinas prontas. A medição técnica e a instalação são realizadas pelo parceiro.',
      },
      {
        question: 'Minha loja ainda não vende cortinas de tecido. Posso me tornar parceiro?',
        answer:
          'Sim. Nosso modelo é especialmente interessante para empresas que desejam ampliar suas soluções sem investir em estrutura própria de confecção. É necessário alinhar previamente como serão realizadas as medições e instalações.',
      },
      {
        question: 'Como faço para solicitar um orçamento?',
        answer:
          'Entre em contato com nossa equipe e apresente as informações do projeto. Orientaremos sobre os dados necessários para elaborar a proposta.',
      },
    ],
  },
  closing: {
    title: 'Vamos construir grandes projetos juntos?',
    text: 'Queremos conhecer seu negócio e apresentar as possibilidades de uma parceria duradoura.',
    formTitle: 'Quero ser parceiro DECOR',
    whatsappLabel: 'Conversar pelo WhatsApp',
  },
} as const;
