// Página Contato. O briefing não tem textos próprios para ela: reúne os textos de encerramento aprovados
// (página inicial, Para sua casa e Seja nosso parceiro) e os canais oficiais.

export const contatoContent = {
  hero: {
    title: 'Vamos vestir seu próximo projeto?',
    text: 'Seja para transformar um ambiente ou desenvolver uma parceria comercial, queremos conhecer suas ideias e encontrar a solução adequada para sua necessidade.',
  },
  quote: {
    title: 'O próximo ambiente pode ser o seu.',
    text: 'Conte-nos o que você imagina para seu espaço. Nossa equipe terá prazer em conhecer suas necessidades.',
    cta: { label: 'Solicitar orçamento' },
  },
  partner: {
    title: 'Vamos construir grandes projetos juntos?',
    text: 'Queremos conhecer seu negócio e apresentar as possibilidades de uma parceria duradoura.',
    cta: { label: 'Quero ser parceiro Decor', href: '/parceiros/#formulario' },
    whatsappLabel: 'Conversar pelo WhatsApp',
  },
  channels: {
    title: 'Onde nos encontrar',
    whatsappLabel: 'WhatsApp',
    whatsappPending: 'Número a confirmar',
    instagramLabel: 'Instagram',
    locationLabel: 'Sede e fábrica',
  },
} as const;
