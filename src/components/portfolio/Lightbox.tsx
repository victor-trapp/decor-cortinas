'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export type LightboxItem = {
  id: string;
  alt: string;
  caption: string;
  widths: number[];
  width: number;
  height: number;
};

const srcSet = (item: LightboxItem, format: 'avif' | 'webp') =>
  item.widths.map((w) => `/images/${item.id}-${w}.${format} ${w}w`).join(', ');

const largest = (item: LightboxItem, max = 1920) =>
  [...item.widths].reverse().find((w) => w <= max) ?? item.widths[0] ?? item.width;

/**
 * Tela cheia da galeria em <dialog> nativo. Liga-se à lista por delegação de evento: os botões
 * [data-lightbox-index] continuam renderizados no servidor.
 * Teclado: setas trocam, Esc fecha. Toque: deslizar para os lados troca.
 */
export function Lightbox({ listId, items }: { listId: string; items: LightboxItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  // O foco volta para o botão que abriu, mesmo depois de navegar por outras fotos.
  const openerRef = useRef<HTMLElement | null>(null);
  const count = items.length;

  const go = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + count) % count)),
    [count],
  );

  useEffect(() => {
    const list = document.getElementById(listId);
    if (!list) return;
    const onClick = (event: MouseEvent) => {
      const button = (event.target as HTMLElement).closest<HTMLElement>('[data-lightbox-index]');
      if (!button) return;
      openerRef.current = button;
      setIndex(Number(button.dataset.lightboxIndex));
      dialogRef.current?.showModal();
    };
    list.addEventListener('click', onClick);
    return () => list.removeEventListener('click', onClick);
  }, [listId]);

  // Pré-carrega as vizinhas para a troca ser imediata.
  useEffect(() => {
    if (index === null) return;
    for (const delta of [1, -1]) {
      const item = items[(index + delta + count) % count];
      if (!item) continue;
      const img = new Image();
      img.sizes = '100vw';
      img.srcset = srcSet(item, 'webp');
    }
  }, [index, items, count]);

  const close = () => dialogRef.current?.close();
  const item = index === null ? null : items[index];

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Imagem ampliada"
      onClose={() => {
        setIndex(null);
        openerRef.current?.focus();
        openerRef.current = null;
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') go(1);
        if (event.key === 'ArrowLeft') go(-1);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      {item && (
        <div className="lightbox__inner">
          <div
            className="lightbox__stage"
            onTouchStart={(e) => {
              touchX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const start = touchX.current;
              const end = e.changedTouches[0]?.clientX;
              touchX.current = null;
              if (start === null || end === undefined) return;
              if (Math.abs(end - start) > 48) go(end < start ? 1 : -1);
            }}
          >
            <picture key={item.id}>
              <source type="image/avif" srcSet={srcSet(item, 'avif')} sizes="100vw" />
              <source type="image/webp" srcSet={srcSet(item, 'webp')} sizes="100vw" />
              <img
                src={`/images/${item.id}-${largest(item)}.webp`}
                width={item.width}
                height={item.height}
                alt={item.alt}
                className="lightbox__img"
              />
            </picture>
          </div>
          <div className="lightbox__bar">
            <p className="lightbox__caption">{item.caption}</p>
            <p className="lightbox__count num" aria-live="polite">
              {(index ?? 0) + 1} de {count}
            </p>
            <div className="lightbox__controls">
              <button type="button" className="lightbox__button" onClick={() => go(-1)}>
                <ChevronLeft aria-hidden="true" strokeWidth={1.5} />
                <span className="visually-hidden">Anterior</span>
              </button>
              <button type="button" className="lightbox__button" onClick={() => go(1)}>
                <ChevronRight aria-hidden="true" strokeWidth={1.5} />
                <span className="visually-hidden">Próxima</span>
              </button>
              <button type="button" className="lightbox__button" onClick={close} autoFocus>
                <X aria-hidden="true" strokeWidth={1.5} />
                <span className="visually-hidden">Fechar</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
