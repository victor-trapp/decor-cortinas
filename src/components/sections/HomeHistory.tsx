import type { CSSProperties } from 'react';
import { homeContent } from '@/content/home';
import { Frame } from '@/components/ui/Picture';

export function HomeHistory() {
  const { history, hero } = homeContent;
  return (
    <section className="section history" aria-labelledby="history-title">
      <div className="container history__grid">
        <div className="history__text">
          <h2 id="history-title" data-reveal>
            {history.title}
          </h2>
          <p className="lead" data-reveal style={{ '--i': 1 } as CSSProperties}>
            {hero.leadSecond}
          </p>
          <div className="prose" data-reveal style={{ '--i': 2 } as CSSProperties}>
            {history.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <Frame
          id="detalhe-pingente"
          ratio="4 / 5"
          sizes="(min-width: 60em) 44vw, 100vw"
          frameClassName="history__main"
        />
        <p className="statement history__closing" data-reveal>
          {history.closing}
        </p>
      </div>
    </section>
  );
}
