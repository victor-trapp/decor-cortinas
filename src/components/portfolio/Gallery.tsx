import type { CSSProperties } from 'react';
import { portfolio as defaultItems, type PortfolioItem } from '@/content/portfolio';
import { getMedia } from '@/lib/media';
import { Picture } from '@/components/ui/Picture';
import { Lightbox, type LightboxItem } from './Lightbox';

/**
 * Ritmo editorial: a primeira imagem abre em formato horizontal; depois as linhas alternam
 * 7+5, 4+4+4, 5+7, 4+4+4 colunas. A ordem no HTML é a ordem visual (teclado e leitores de tela).
 */
const ROWS: { span: number; ratio: string; offset?: boolean }[][] = [
  [
    { span: 7, ratio: '4 / 5' },
    { span: 5, ratio: '3 / 4', offset: true },
  ],
  [
    { span: 4, ratio: '3 / 4' },
    { span: 4, ratio: '3 / 4', offset: true },
    { span: 4, ratio: '3 / 4' },
  ],
  [
    { span: 5, ratio: '3 / 4', offset: true },
    { span: 7, ratio: '4 / 5' },
  ],
  [
    { span: 4, ratio: '4 / 5', offset: true },
    { span: 4, ratio: '4 / 5' },
    { span: 4, ratio: '4 / 5', offset: true },
  ],
];

type Slot = { span: number; ratio: string; offset?: boolean };

function layout(count: number): Slot[] {
  const slots: Slot[] = [{ span: 12, ratio: '16 / 9' }];
  let row = 0;
  while (slots.length < count) {
    const pattern = ROWS[row % ROWS.length] ?? [];
    const remaining = count - slots.length;
    if (remaining < pattern.length) {
      // Última linha incompleta: divide as 12 colunas igualmente, sem sobra.
      const span = 12 / remaining;
      for (let i = 0; i < remaining; i++)
        slots.push({ span: Number.isInteger(span) ? span : 6, ratio: '4 / 5' });
      break;
    }
    slots.push(...pattern);
    row++;
  }
  return slots;
}

export function Gallery({
  items = defaultItems,
  id = 'galeria',
}: {
  items?: PortfolioItem[];
  id?: string;
}) {
  const slots = layout(items.length);
  const lightboxItems: LightboxItem[] = items.map((item) => {
    const media = getMedia(item.image);
    return {
      id: media.id,
      alt: media.alt,
      caption: item.caption,
      widths: media.widths,
      width: media.width,
      height: media.height,
    };
  });

  return (
    <section className="gallery-section" aria-label="Galeria de projetos">
      <ul id={id} className="gallery container" role="list">
        {items.map((item, i) => {
          const slot = slots[i] ?? { span: 4, ratio: '4 / 5' };
          const media = getMedia(item.image);
          const wide = slot.span === 12;
          return (
            <li
              key={item.image}
              className="gallery__item"
              data-offset={slot.offset ? 'true' : undefined}
              style={{ '--span': slot.span } as CSSProperties}
            >
              <figure>
                <button type="button" className="gallery__open" data-lightbox-index={i}>
                  {/* A primeira foto é o maior elemento da primeira tela (LCP): aparece com a
                      página, sem esperar a abertura. As demais abrem como cortina. */}
                  <span
                    className="frame"
                    data-reveal={i === 0 ? undefined : 'curtain'}
                    style={
                      {
                        '--ratio': slot.ratio,
                        '--frame-color': media.color,
                        '--i': i % 3,
                      } as CSSProperties
                    }
                  >
                    <Picture
                      id={item.image}
                      priority={i === 0}
                      landscapeFrom={wide ? '(min-width: 48em)' : undefined}
                      sizes={
                        wide
                          ? '(min-width: 90em) 1320px, 100vw'
                          : `(min-width: 60em) ${Math.round((slot.span / 12) * 100)}vw, 100vw`
                      }
                    />
                  </span>
                  <span className="visually-hidden">Ampliar imagem</span>
                </button>
                <figcaption className="caption">{item.caption}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      <Lightbox listId={id} items={lightboxItems} />
    </section>
  );
}
