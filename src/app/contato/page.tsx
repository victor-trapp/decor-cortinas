import { contatoContent } from '@/content/contato';
import { homeContent } from '@/content/home';
import { site } from '@/config/site';
import { pageMetadata } from '@/lib/seo';
import { formatWhatsappNumber, isWhatsappConfigured, whatsappHref } from '@/lib/whatsapp';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Frame } from '@/components/ui/Picture';

export const metadata = pageMetadata({
  title: 'Contato',
  description:
    'Fale com a DECOR CORTINAS: orçamento para sua casa ou parceria para sua empresa. Sede e fábrica em Orleans, Santa Catarina.',
  path: '/contato/',
});

export default function ContatoPage() {
  const { hero, quote, partner, channels } = contatoContent;
  return (
    <>
      <section className="section page-intro" aria-labelledby="contato-title">
        <div className="container page-intro__grid">
          <h1 id="contato-title" className="page-intro__title">
            {hero.title}
          </h1>
          <p className="lead page-intro__text">{hero.text}</p>
        </div>
      </section>

      <section className="contact-paths" aria-label="Como podemos ajudar">
        <div className="container contact-paths__grid">
          <article id="orcamento" className="contact-path" aria-labelledby="orcamento-title">
            <h2 id="orcamento-title" className="contact-path__title">
              Para sua casa
            </h2>
            <p className="contact-path__lead">{quote.title}</p>
            <p>{quote.text}</p>
            <ButtonLink journey="orcamento">{quote.cta.label}</ButtonLink>
          </article>
          <article id="parceria" className="contact-path" aria-labelledby="parceria-title">
            <h2 id="parceria-title" className="contact-path__title">
              Para sua empresa
            </h2>
            <p className="contact-path__lead">{partner.title}</p>
            <p>{partner.text}</p>
            <div className="actions">
              <ButtonLink href={partner.cta.href}>{partner.cta.label}</ButtonLink>
              <ButtonLink journey="parceria" variant="secondary">
                {partner.whatsappLabel}
              </ButtonLink>
            </div>
          </article>
        </div>
      </section>

      <section className="section field channels" aria-labelledby="channels-title">
        <div className="container channels__grid">
          <div className="channels__text">
            <h2 id="channels-title">{channels.title}</h2>
            <dl className="channels__list">
              <div id="whatsapp" className="channel">
                <dt>{channels.whatsappLabel}</dt>
                <dd>
                  {isWhatsappConfigured ? (
                    <a href={whatsappHref('conversa')} rel="noopener noreferrer" target="_blank">
                      {formatWhatsappNumber()}
                    </a>
                  ) : (
                    <span className="fill" data-fill="whatsapp">
                      {channels.whatsappPending}
                    </span>
                  )}
                </dd>
              </div>
              <div className="channel">
                <dt>{channels.instagramLabel}</dt>
                <dd>
                  <a href={site.instagram.url} rel="noopener noreferrer" target="_blank">
                    {site.instagram.handle}
                  </a>
                </dd>
              </div>
              <div className="channel">
                <dt>{channels.locationLabel}</dt>
                <dd>
                  {site.location.city}, {site.location.state}
                </dd>
              </div>
            </dl>
            <p className="channels__note">{homeContent.location.availability}</p>
          </div>
          <figure className="channels__figure">
            <Frame id="fabrica" ratio="4 / 3" sizes="(min-width: 60em) 50vw, 100vw" />
            <figcaption className="caption">
              Fábrica da DECOR CORTINAS em Orleans, Santa Catarina
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
