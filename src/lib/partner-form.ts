import { z } from 'zod';
import { site } from '@/config/site';
import { isValidBrazilianPhone, onlyDigits } from './phone';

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

export type SubmitResult = 'sent' | 'not-configured' | 'error';

/**
 * Único ponto de envio do formulário de parceria. O destino vem de NEXT_PUBLIC_PARTNER_FORM_ENDPOINT
 * (ver .env.example). Sem destino configurado, nada é enviado e o formulário diz isso ao visitante.
 * Corpo: JSON com os campos do formulário, o WhatsApp só com dígitos, a origem e a data de envio.
 */
export async function submitPartnerApplication(
  values: PartnerFormValues,
  endpoint: string = site.partnerForm.endpoint,
): Promise<SubmitResult> {
  if (!endpoint) return 'not-configured';
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...values,
        whatsapp: onlyDigits(values.whatsapp),
        origem: 'site: /parceiros',
        enviadoEm: new Date().toISOString(),
      }),
    });
    return response.ok ? 'sent' : 'error';
  } catch {
    return 'error';
  }
}
