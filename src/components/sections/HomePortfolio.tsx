import { homeContent } from '@/content/home';
import { portfolio } from '@/content/portfolio';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Frame } from '@/components/ui/Picture';

const captionFor = (id: string) => portfolio.find((p) => p.image === id)?.caption ?? '';

export function HomePortfolio() {
  const { portfolio: content } = homeContent;
  const [a, b, c] = content.images;
  return (
    <section className="section portfolio-preview" aria-labelledby="portfolio-title">
      <div className="container portfolio-preview__grid">
        <h2 id="portfolio-title" className="portfolio-preview__title" data-reveal>
          {content.title}
        </h2>
        <div className="portfolio-preview__intro prose" data-reveal>
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ButtonLink href={content.cta.href} variant="secondary">
            {content.cta.label}
          </ButtonLink>
        </div>
        <figure className="portfolio-preview__a">
          <Frame id={a} ratio="4 / 5" sizes="(min-width: 60em) 46vw, 100vw" />
          <figcaption className="caption">{captionFor(a)}</figcaption>
        </figure>
        <figure className="portfolio-preview__b">
          <Frame id={b} ratio="3 / 4" sizes="(min-width: 60em) 24vw, 50vw" index={1} />
          <figcaption className="caption">{captionFor(b)}</figcaption>
        </figure>
        <figure className="portfolio-preview__c">
          <Frame id={c} ratio="2 / 3" sizes="(min-width: 60em) 24vw, 50vw" index={2} />
          <figcaption className="caption">{captionFor(c)}</figcaption>
        </figure>
      </div>
    </section>
  );
}
