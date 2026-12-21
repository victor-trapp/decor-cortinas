import { site, whatsappMessages } from '@/config/site';

export type WhatsappJourney = keyof typeof whatsappMessages;

/** Página que explica os canais enquanto o número oficial não está configurado. */
export const WHATSAPP_FALLBACK_HREF = '/contato/#whatsapp';

export const isWhatsappConfigured = site.whatsapp.number.length >= 12;

/** Link do WhatsApp com a mensagem inicial da jornada; sem número configurado, leva para /contato. */
export function whatsappHref(journey: WhatsappJourney): string {
  if (!isWhatsappConfigured) return WHATSAPP_FALLBACK_HREF;
  return whatsappTextHref(whatsappMessages[journey]);
}

/** Link do WhatsApp com um texto qualquer já escrito na conversa. */
export function whatsappTextHref(text: string): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

/** Número formatado para leitura: +55 (48) 99999-9999 */
export function formatWhatsappNumber(digits: string = site.whatsapp.number): string {
  const m = /^55(\d{2})(\d{4,5})(\d{4})$/.exec(digits);
  return m ? `+55 (${m[1]}) ${m[2]}-${m[3]}` : digits;
}
