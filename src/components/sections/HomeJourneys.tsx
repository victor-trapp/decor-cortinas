import { homeContent } from '@/content/home';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Picture } from '@/components/ui/Picture';
import type { MediaId } from '@/lib/media';

type Journey = {
  title: string;
  text: string;
  note?: string;
  cta: { label: string; href: string };
  image: MediaId;
};

function JourneyPanel({ journey, id }: { journey: Journey; id: string }) {
  return (
    <article className="journey" aria-labelledby={id}>
      <div className="journey__media">
        <Picture id={journey.image} sizes="(min-width: 48em) 50vw, 100vw" alt="" />
      </div>
      <div className="journey__body on-photo">
        <h3 id={id} className="journey__title">
          {journey.title}
        </h3>
        <p className="journey__text">{journey.text}</p>
        {journey.note && <p className="journey__note">{journey.note}</p>}
        <ButtonLink href={journey.cta.href} variant="secondary" className="journey__cta">
          {journey.cta.label}
        </ButtonLink>
      </div>
    </article>
  );
}

export function HomeJourneys() {
  const { journeys } = homeContent;
  const [first, second] = journeys.title.split('. ');
  return (
    <section className="journeys" aria-labelledby="journeys-title">
      <div className="container journeys__head">
        <h2 id="journeys-title" data-reveal>
          <span className="line">{first}.</span> <span className="line">{second}</span>
        </h2>
      </div>
      <div className="journeys__split">
        <JourneyPanel journey={journeys.home} id="journey-home" />
        <JourneyPanel journey={journeys.business} id="journey-business" />
      </div>
    </section>
  );
}
