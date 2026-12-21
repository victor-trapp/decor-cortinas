import { z } from 'zod';
import { whatsappMessages } from '@/config/site';
import { isValidBrazilianPhone } from './phone';
import { whatsappTextHref } from './whatsapp';

// Opções exatamente como em "SUGESTÃO DE FORMULÁRIO B2B" no briefing.
export const cargoOptions = [
  'Proprietário(a) / Sócio(a)',
  'Diretor(a) / Gestor(a)',
  'Responsável comercial / Compras',
  'Outro',
] as const;

export const segmentoOptions = [
  'Loja de cortinas e persianas',
  'Loja de papel de parede/revestimentos',
  'Loja de decoração e interiores',
  'Empresa de projetos completos / Turnkey',
  'Outro',
] as const;

export const comercializaOptions = ['Sim', 'Não, mas temos interesse', 'Não'] as const;

export const instalacaoOptions = [
  'Equipe própria',
  'Instaladores terceirizados',
  'Equipe própria e terceirizada',
  'Ainda não oferece instalação',
] as const;

const required = (message: string) => z.string({ error: message }).trim().min(2, message);
const choice = <T extends readonly [string, ...string[]]>(options: T, message: string) =>
  z.enum(options, { error: message });

export const partnerSchema = z.object({
  empresa: required('Informe o nome da empresa.'),
  responsavel: required('Informe o nome do responsável.'),
  cargo: choice(cargoOptions, 'Escolha o seu cargo na empresa.'),
  cargoOutro: z.string().trim().max(80, 'Use até 80 caracteres.').optional(),
  whatsapp: z
    .string({ error: 'Informe o WhatsApp com DDD.' })
    .refine(
      isValidBrazilianPhone,
      'Confira o número: use DDD e número, por exemplo (48) 99999-9999.',
    ),
  segmento: choice(segmentoOptions, 'Escolha o principal segmento da empresa.'),
  segmentoOutro: z.string().trim().max(80, 'Use até 80 caracteres.').optional(),
  comercializa: choice(
    comercializaOptions,
    'Responda se a empresa já comercializa cortinas de tecido.',
  ),
  instalacao: choice(instalacaoOptions, 'Escolha como a empresa realiza a instalação.'),
  cidade: required('Informe a cidade ou região de atuação.'),
});

export type PartnerFormValues = z.infer<typeof partnerSchema>;

/**
 * O cadastro vai pelo WhatsApp da empresa: este link abre a conversa com as respostas já escritas,
 * e quem preencheu ainda precisa tocar em enviar. O site não recebe nem guarda nada.
 */
export function partnerWhatsappHref(values: PartnerFormValues): string {
  const orOther = (choice: string, other?: string) =>
    choice === 'Outro' && other ? `Outro (${other})` : choice;
  const lines = [
    ['Empresa', values.empresa],
    ['Responsável', values.responsavel],
    ['Cargo', orOther(values.cargo, values.cargoOutro)],
    ['WhatsApp', values.whatsapp],
    ['Segmento', orOther(values.segmento, values.segmentoOutro)],
    ['Já comercializa cortinas de tecido', values.comercializa],
    ['Instalação', values.instalacao],
    ['Cidade ou região', values.cidade],
  ].map(([label, value]) => `*${label}:* ${value}`);
  return whatsappTextHref([whatsappMessages.parceria, '', ...lines].join('\n'));
}
