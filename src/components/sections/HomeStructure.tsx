import type { CSSProperties } from 'react';
import { homeContent } from '@/content/home';
import { Picture } from '@/components/ui/Picture';
import { getMedia } from '@/lib/media';

export function HomeStructure() {
  const { structure } = homeContent;
  const [first, second] = structure.title.split('. ');
  const factory = getMedia('fabrica');
  return (
    <section className="section field structure" aria-labelledby="structure-title">
      <div className="container structure__grid">
        <div className="structure__head">
          <h2 id="structure-title" data-reveal>
            <span className="line">{first}.</span> <span className="line">{second}</span>
          </h2>
          <p className="lead structure__subtitle" data-reveal style={{ '--i': 1 } as CSSProperties}>
            {structure.subtitle}
          </p>
        </div>
        <figure className="structure__figure">
          <div
            className="frame"
            data-reveal="curtain"
            style={{ '--ratio': '4 / 3', '--frame-color': factory.color } as CSSProperties}
          >
            <Picture id="fabrica" sizes="(min-width: 60em) 62vw, 100vw" />
          </div>
          <figcaption className="caption">
            Fábrica da DECOR CORTINAS em Orleans, Santa Catarina
          </figcaption>
        </figure>
        <div className="prose structure__text" data-reveal>
          {structure.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="structure__statement">
          <p className="statement" data-reveal>
            {structure.statement}
          </p>
          <p className="structure__closing" data-reveal style={{ '--i': 1 } as CSSProperties}>
            {structure.closing}
          </p>
        </div>
      </div>
    </section>
  );
}
