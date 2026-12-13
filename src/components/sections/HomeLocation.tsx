import type { CSSProperties } from 'react';
import { homeContent } from '@/content/home';
import { PresenceMap } from './PresenceMap';

export function HomeLocation() {
  const { location } = homeContent;
  const [first, second] = location.title.split('. ');
  return (
    <section className="section field location" aria-labelledby="location-title">
      <div className="container location__grid">
        <div className="location__text">
          <h2 id="location-title" data-reveal>
            <span className="line">{first}.</span> <span className="line">{second}</span>
          </h2>
          <div className="prose" data-reveal style={{ '--i': 1 } as CSSProperties}>
            {location.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="location__note" data-reveal style={{ '--i': 2 } as CSSProperties}>
            {location.availability}
          </p>
        </div>
        <PresenceMap />
      </div>
    </section>
  );
}
