'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Observa [data-reveal] na página atual e marca .is-in quando entram na tela. Uma vez por elemento. */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    window.__decorReady = true;
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    );
    elements.forEach((el) => observer.observe(el));

    // As molduras ficam recortadas até abrir, e o carregamento preguiçoso do navegador não começa
    // dentro de um recorte. Então a imagem passa a "eager" uma tela antes de chegar. Numa faixa com
    // rolagem lateral, que esconde os itens de fora, a faixa inteira carrega junta.
    const preload = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const group = entry.target.closest('.strip') ?? entry.target;
          group.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
            img.loading = 'eager';
          });
          preload.unobserve(entry.target);
        }
      },
      { rootMargin: '100% 0px 100% 0px' },
    );
    document
      .querySelectorAll<HTMLElement>('[data-reveal="curtain"]:not(.is-in)')
      .forEach((el) => preload.observe(el));

    return () => {
      observer.disconnect();
      preload.disconnect();
    };
  }, [pathname]);

  return null;
}
