import { projetosContent } from '@/content/projetos';
import { pageMetadata } from '@/lib/seo';
import { Gallery } from '@/components/portfolio/Gallery';
import { ButtonLink } from '@/components/ui/ButtonLink';

export const metadata = pageMetadata({
  title: 'Nossos projetos',
  description:
    'Ambientes vestidos pela DECOR CORTINAS: cortinas sob medida e persianas em projetos residenciais e comerciais.',
  path: '/projetos/',
});

export default function ProjetosPage() {
  const { hero, closing } = projetosContent;
  return (
    <>
      <section className="section page-intro" aria-labelledby="projetos-title">
        <div className="container page-intro__grid">
          <h1 id="projetos-title" className="page-intro__title">
            {hero.title}
          </h1>
          <div className="prose page-intro__text">
            {hero.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <Gallery />

      <section className="section closing-simple" aria-labelledby="projetos-closing-title">
        <div className="container closing-simple__inner">
          <h2 id="projetos-closing-title" className="closing__title" data-reveal>
            {closing.title}
          </h2>
          <div className="closing-simple__body" data-reveal>
            <p className="lead">{closing.text}</p>
            <div className="actions">
              <ButtonLink href={closing.primary.href}>
                {closing.primary.label}
              </ButtonLink>
              <ButtonLink href={closing.secondary.href} variant="secondary">
                {closing.secondary.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
