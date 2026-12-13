import type { ComponentProps } from 'react';
import { isWhatsappConfigured, whatsappHref, type WhatsappJourney } from '@/lib/whatsapp';

type WhatsappLinkProps = Omit<ComponentProps<'a'>, 'href' | 'target' | 'rel'> & {
  journey: WhatsappJourney;
};

/** Link para o WhatsApp da jornada. Sem número configurado, leva para /contato (ver src/config/site.ts). */
export function WhatsappLink({ journey, children, ...rest }: WhatsappLinkProps) {
  const external = isWhatsappConfigured;
  return (
    <a
      {...rest}
      href={whatsappHref(journey)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {external && <span className="visually-hidden"> (abre o WhatsApp)</span>}
    </a>
  );
}
