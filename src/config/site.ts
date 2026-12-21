/**
 * Configuração central da Decor.
 * Tudo o que é dado da empresa fica aqui. Componentes nunca repetem contatos à mão.
 * Valores vazios ('') são informações que a empresa ainda não forneceu: ver docs/PROJECT_REQUIREMENTS.md § 7.
 */

export const site = {
  name: 'Decor',
  /** Só no título da aba do navegador. No resto do site a marca é "Decor". */
  tabName: 'DECOR CORTINAS',
  /** Só no título que aparece ao compartilhar o link (WhatsApp, Instagram). */
  shareName: 'Decor Cortinas',
  shortName: 'Decor',
  tagline: 'A arte de vestir espaços com excelência.',
  footerLine: '15 anos vestindo ambientes com excelência.',
  description:
    'Há 15 anos, a Decor transforma ambientes com cortinas sob medida, persianas, papéis de parede e higienização de cortinas. Fábrica própria em Orleans, Santa Catarina.',
  locale: 'pt-BR',
  /** Domínio de produção. Sem ele o site não emite URL canônica. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/$/, ''),
  location: {
    city: 'Orleans',
    state: 'Santa Catarina',
    stateCode: 'SC',
    country: 'BR',
    /** Pendente: endereço completo da fábrica, se a empresa quiser divulgar. */
    streetAddress: '',
    postalCode: '',
  },
  partnerRegions: ['Santa Catarina', 'Paraná', 'São Paulo'],
  instagram: {
    handle: '@decorcortinas_',
    url: 'https://www.instagram.com/decorcortinas_/',
  },
  whatsapp: {
    /** Só dígitos: 55 + DDD + número. Número oficial informado pela empresa; a variável de
     *  ambiente só serve para trocar o número sem mexer no código. */
    number: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5548996346051').replace(/\D/g, ''),
  },
  /** Pendentes: não estão no briefing. */
  email: '',
  phone: '',
  legalName: '',
  cnpj: '',
  partnerForm: {
    /** Recebe POST com JSON. Pendente: o briefing não define destino. */
    endpoint: process.env.NEXT_PUBLIC_PARTNER_FORM_ENDPOINT ?? '',
    /** Rascunho: aguarda aprovação da empresa e da política de privacidade (LGPD). */
    privacyNotice:
      'Usamos estes dados apenas para avaliar a parceria e retornar o contato com sua empresa.',
  },
} as const;

export type NavItem = { href: string; label: string };

/** Navegação sugerida no briefing: Início | Para sua casa | Projetos | Seja parceiro | Contato */
export const mainNav: NavItem[] = [
  { href: '/', label: 'Início' },
  { href: '/para-sua-casa/', label: 'Para sua casa' },
  { href: '/projetos/', label: 'Projetos' },
  { href: '/parceiros/', label: 'Seja parceiro' },
  { href: '/contato/', label: 'Contato' },
];

/** Mensagens iniciais do WhatsApp por jornada. Não incluem dados pessoais do visitante. */
export const whatsappMessages = {
  casa: 'Olá! Vim pelo site e quero transformar um ambiente da minha casa.',
  orcamento: 'Olá! Vim pelo site e gostaria de solicitar um orçamento.',
  conversa: 'Olá! Vim pelo site e gostaria de conversar com a equipe Decor.',
  /** Texto pedido pela empresa para quem chega como parceiro (B2B). */
  parceria:
    'Olá! Vim pelo site e gostaria de saber mais informações sobre o modelo de fornecimento de cortinas sob medida para empresas do setor.',
} as const;
