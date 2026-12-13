import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { isWhatsappConfigured, type WhatsappJourney } from '@/lib/whatsapp';
import { WhatsappIcon } from './WhatsappIcon';
import { WhatsappLink } from './WhatsappLink';

type ButtonLinkProps = {
  children: ReactNode;
  /** primary: painel de tecido que se abre. secondary: texto sobre um fio. */
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
} & ({ href: string; journey?: never } | { journey: WhatsappJourney; href?: never });

/**
 * Botão que leva a algum lugar. O ícone diz para onde: seta para outra página, seta para baixo
 * para outro ponto da mesma página, símbolo do WhatsApp para a conversa.
 */
export function ButtonLink({
  children,
  variant = 'primary',
  className,
  onClick,
  href,
  journey,
}: ButtonLinkProps) {
  const classes = ['btn', `btn--${variant}`, className].filter(Boolean).join(' ');
  const label = <span className="btn__label">{children}</span>;

  if (journey) {
    return (
      <WhatsappLink journey={journey} className={classes}>
        {label}
        {isWhatsappConfigured ? (
          <WhatsappIcon className="btn__icon" />
        ) : (
          <ArrowRight className="btn__icon" aria-hidden="true" strokeWidth={1.25} />
        )}
      </WhatsappLink>
    );
  }

  const samePage = href.startsWith('#');
  const Arrow = samePage ? ArrowDown : ArrowRight;
  return (
    <Link href={href} className={classes} onClick={onClick}>
      {label}
      <Arrow
        className="btn__icon"
        data-direction={samePage ? 'down' : 'right'}
        aria-hidden="true"
        strokeWidth={1.25}
      />
    </Link>
  );
}
