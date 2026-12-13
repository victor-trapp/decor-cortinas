import { Fragment, type CSSProperties } from 'react';
import { homeContent } from '@/content/home';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Picture } from '@/components/ui/Picture';
import { CurtainReveal } from '@/components/motion/CurtainReveal';

export function HomeHero() {
  const { hero } = homeContent;
  const words = hero.title.split(' ');
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <Picture id="hero-mar" priority sizes="100vw" landscapeFrom="(min-width: 48em)" />
      </div>
      <div className="hero__scrim" aria-hidden="true" />
      <div className="container hero__content photo-ink">
        <h1 id="hero-title" className="hero__title">
          {words.map((word, i) => (
            <Fragment key={`${word}-${i}`}>
              <span className="hero__word" style={{ '--w': i } as CSSProperties}>
                <span>{word}</span>
              </span>
              {i < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </h1>
        <p className="hero__lead">{hero.lead}</p>
        <div className="actions">
          <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
          <ButtonLink href={hero.secondary.href} variant="secondary">
            {hero.secondary.label}
          </ButtonLink>
        </div>
      </div>
      <CurtainReveal />
    </section>
  );
}
