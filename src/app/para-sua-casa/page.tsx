import type { CSSProperties } from 'react';
import { casaContent } from '@/content/casa';
import { portfolio } from '@/content/portfolio';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/sections/PageHero';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Frame } from '@/components/ui/Picture';

export const metadata = pageMetadata({
  title: 'Para sua casa',
  description:
    'Cortinas sob medida, persianas, papéis de parede e higienização de cortinas para transformar seus ambientes com conforto, personalidade e elegância.',
  path: '/para-sua-casa/',
});

const captionFor = (id: string) => portfolio.find((p) => p.image === id)?.caption ?? '';

export default function ParaSuaCasaPage() {
  const { hero, solutions, solutionsTitle, process, portfolio: gallery, closing } = casaContent;
  return (
    <>
      <PageHero id="casa-title" title={hero.title} image={hero.image}>
        <div className="prose">
          {hero.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="actions">
          <ButtonLink journey="casa">{hero.cta.label}</ButtonLink>
        </div>
      </PageHero>

      <section className="section solutions" aria-labelledby="solutions-title">
        <div className="container">
          <h2 id="solutions-title" className="solutions__title" data-reveal>
            {solutionsTitle}
          </h2>
          <ul className="solutions__list" role="list">
            {solutions.map((s, i) =>
              s.image ? (
                <li
                  key={s.id}
                  id={s.id}
                  className="solution"
                  data-side={i % 2 === 0 ? 'right' : 'left'}
                >
                  <div className="solution__text" data-reveal>
                    <h3 className="solution__name">{s.title}</h3>
                    <p className="solution__tagline">{s.tagline}</p>
                    <p>{s.text}</p>
                  </div>
                  <Frame
                    id={s.image}
                    ratio={i === 0 ? '4 / 5' : '1 / 1'}
                    sizes="(min-width: 60em) 42vw, 100vw"
                    frameClassName="solution__media"
                  />
                </li>
              ) : (
                <li key={s.id} id={s.id} className="solution solution--type well">
                  <h3 className="solution__name" data-reveal>
                    {s.title}
                  </h3>
                  <p className="statement" data-reveal style={{ '--i': 1 } as CSSProperties}>
                    {s.tagline}
                  </p>
                  <p
                    className="solution__type-text"
                    data-reveal
                    style={{ '--i': 2 } as CSSProperties}
                  >
                    {s.text}
                  </p>
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      <section className="section field steps-section" aria-labelledby="process-title">
        <div className="container">
          <h2 id="process-title" data-reveal>
            {process.title}
          </h2>
          <ol className="steps" role="list">
            {process.steps.map((step, i) => (
              <li
                key={step.number}
                className="step"
                data-reveal
                style={{ '--i': i } as CSSProperties}
              >
                <span className="step__number num" aria-hidden="true">
                  {step.number}
                </span>
                <h3 className="step__title">{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section strip-section" aria-labelledby="casa-portfolio-title">
        <div className="container strip-section__head">
          <h2 id="casa-portfolio-title" data-reveal>
            {gallery.title}
          </h2>
          <div className="prose" data-reveal>
            <p>{gallery.text}</p>
            <ButtonLink href={gallery.cta.href} variant="secondary">
              {gallery.cta.label}
            </ButtonLink>
          </div>
        </div>
        <ul
          className="strip container"
          role="list"
          tabIndex={0}
          aria-label="Ambientes que já vestimos"
        >
          {gallery.images.map((id, i) => (
            <li key={id} className="strip__item">
              <figure>
                <Frame
                  id={id}
                  ratio={i % 2 ? '3 / 4' : '2 / 3'}
                  sizes="(min-width: 60em) 20vw, 70vw"
                  index={i}
                />
                <figcaption className="caption">{captionFor(id)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="section closing-simple" aria-labelledby="casa-closing-title">
        <div className="container closing-simple__inner">
          <h2 id="casa-closing-title" className="closing__title" data-reveal>
            {closing.title}
          </h2>
          <div className="closing-simple__body" data-reveal>
            <p className="lead">{closing.text}</p>
            <div className="actions">
              <ButtonLink href={closing.quote.href}>{closing.quote.label}</ButtonLink>
              <ButtonLink journey="conversa" variant="secondary">
                {closing.whatsapp.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
