import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WhatsappIcon } from '@/components/ui/WhatsappIcon';
import { WhatsappLink } from '@/components/ui/WhatsappLink';
import type { WhatsappJourney } from '@/lib/whatsapp';

type ClosingJourneysProps = {
  id: string;
  title: string;
  text: string;
  quote: { label: string; journey: WhatsappJourney; audience: string };
  partner: { label: string; href: string; audience: string };
};

/** Encerramento com as duas jornadas lado a lado: orçamento (casa) e parceria (empresa). */
export function ClosingJourneys({ id, title, text, quote, partner }: ClosingJourneysProps) {
  return (
    <section className="section closing" aria-labelledby={id}>
      <div className="container">
        <div className="closing__head">
          <h2 id={id} className="closing__title" data-reveal>
            {title}
          </h2>
          <p className="lead" data-reveal>
            {text}
          </p>
        </div>
        <div className="closing__paths">
          <WhatsappLink journey={quote.journey} className="path-link">
            <span className="path-link__title">{quote.label}</span>
            <span className="path-link__audience">{quote.audience}</span>
            <WhatsappIcon className="path-link__icon" />
          </WhatsappLink>
          <Link href={partner.href} className="path-link">
            <span className="path-link__title">{partner.label}</span>
            <span className="path-link__audience">{partner.audience}</span>
            <ArrowRight className="path-link__icon" aria-hidden="true" strokeWidth={1} />
          </Link>
        </div>
      </div>
    </section>
  );
}
