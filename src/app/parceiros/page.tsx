import type { CSSProperties } from 'react';
import { Plus } from 'lucide-react';
import { parceirosContent } from '@/content/parceiros';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/sections/PageHero';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Frame } from '@/components/ui/Picture';
import { PartnerForm } from '@/components/forms/PartnerForm';

export const metadata = pageMetadata({
  title: 'Seja nosso parceiro',
  description:
    'Cortinas de tecido sob medida, prontas para instalação, para lojas de decoração, arquitetos, revendas e empresas de projetos completos. Fábrica própria em Orleans, SC.',
  path: '/parceiros/',
});

export default function ParceirosPage() {
  const { hero, audience, process, advantages, faq, closing } = parceirosContent;
  const [first, ...rest] = advantages.items;
  return (
    <>
      <PageHero id="parceiros-title" title={hero.title} image={hero.image} field>
        <div className="prose">
          {hero.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="actions">
          <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
          <ButtonLink href={hero.secondary.href} variant="secondary">
            {hero.secondary.label}
          </ButtonLink>
        </div>
      </PageHero>

      <section className="section audience" aria-labelledby="audience-title">
        <div className="container audience__grid">
          <div className="audience__intro">
            <h2 id="audience-title" data-reveal>
              {audience.title}
            </h2>
            <p className="lead" data-reveal style={{ '--i': 1 } as CSSProperties}>
              {audience.text}
            </p>
          </div>
          <div className="audience__profiles">
            <h3 className="audience__label">{audience.profilesLabel}</h3>
            <ul className="profiles" role="list">
              {audience.profiles.map((profile, i) => (
                <li
                  key={profile}
                  className="profiles__item"
                  data-reveal
                  style={{ '--i': i } as CSSProperties}
                >
                  {profile}
                </li>
              ))}
            </ul>
            <p className="audience__closing" data-reveal>
              {audience.closing}
            </p>
          </div>
        </div>
      </section>

      <section
        id="como-funciona"
        className="section well lanes-section"
        aria-labelledby="process-title"
      >
        <div className="container">
          <h2 id="process-title" data-reveal>
            {process.title}
          </h2>
          <div className="lanes">
            <div className="lanes__heads" aria-hidden="true">
              <span className="lanes__head" data-who="parceiro">
                {process.lanes.parceiro}
              </span>
              <span className="lanes__head" data-who="decor">
                {process.lanes.decor}
              </span>
            </div>
            <ol className="lanes__list" role="list">
              {process.steps.map((step) => (
                <li key={step.number} className="lane-step" data-who={step.who} data-reveal>
                  <span className="lane-step__node num" aria-hidden="true">
                    {step.number}
                  </span>
                  <div className="lane-step__body">
                    <h3 className="lane-step__title">
                      {step.title}
                      <span className="visually-hidden">
                        . Responsável: {process.lanes[step.who]}.
                      </span>
                    </h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="notice field" aria-label={process.noticeLabel} data-reveal>
            <p className="notice__label">{process.noticeLabel}</p>
            <p className="notice__text">{process.notice}</p>
          </aside>
        </div>
      </section>

      <section className="section field advantages" aria-labelledby="advantages-title">
        <div className="container advantages__grid">
          <h2 id="advantages-title" className="advantages__title" data-reveal>
            {advantages.title}
          </h2>
          <figure className="advantages__figure">
            <Frame id="fabrica" ratio="4 / 3" sizes="(min-width: 60em) 46vw, 100vw" />
            <figcaption className="caption">
              Fábrica da DECOR CORTINAS em Orleans, Santa Catarina
            </figcaption>
          </figure>
          <dl className="advantages__list">
            {first && (
              <div className="advantage advantage--lead" data-reveal>
                <dt>
                  <span className="advantage__numeral num">15</span>
                  <span className="advantage__name">{first.title.replace(/^15 /, '')}</span>
                </dt>
                <dd>{first.text}</dd>
              </div>
            )}
            {rest.map((item, i) => (
              <div
                key={item.title}
                className="advantage"
                data-reveal
                style={{ '--i': i + 1 } as CSSProperties}
              >
                <dt className="advantage__name">{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section faq" aria-labelledby="faq-title">
        <div className="container faq__grid">
          <h2 id="faq-title" data-reveal>
            {faq.title}
          </h2>
          <div className="faq__list">
            {faq.items.map((item) => (
              <details key={item.question} className="faq__item">
                <summary className="faq__question">
                  <span>{item.question}</span>
                  <Plus aria-hidden="true" strokeWidth={1.5} className="faq__icon" />
                </summary>
                <div className="faq__answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="formulario"
        className="section well partner-signup"
        aria-labelledby="signup-title"
      >
        <div className="container partner-signup__grid">
          <div className="partner-signup__intro">
            <h2 id="signup-title" className="closing__title">
              {closing.title}
            </h2>
            <p className="lead">{closing.text}</p>
            <ButtonLink journey="parceria" variant="secondary">
              {closing.whatsappLabel}
            </ButtonLink>
          </div>
          <div className="partner-signup__form">
            <h3 className="partner-signup__form-title">{closing.formTitle}</h3>
            <PartnerForm />
          </div>
        </div>
      </section>
    </>
  );
}
