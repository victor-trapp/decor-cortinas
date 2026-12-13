import type { ReactNode } from 'react';
import { Picture } from '@/components/ui/Picture';
import type { MediaId } from '@/lib/media';

type PageHeroProps = {
  id: string;
  title: string;
  children: ReactNode;
  image: MediaId;
  /** Fundo azul institucional em vez do papel. */
  field?: boolean;
};

/** Abertura das páginas internas: texto alinhado ao container, foto até a borda direita da tela. */
export function PageHero({ id, title, children, image, field = false }: PageHeroProps) {
  return (
    <section className={field ? 'page-hero field' : 'page-hero'} aria-labelledby={id}>
      <div className="page-hero__text photo-ink">
        <h1 id={id}>{title}</h1>
        {children}
      </div>
      <div className="page-hero__media">
        <Picture id={image} priority sizes="(min-width: 48em) 50vw, 100vw" />
      </div>
    </section>
  );
}
