'use client';

import { useLayoutEffect } from 'react';

/** Tempo total da abertura com folga. Depois disso a classe .intro-play não deve tocar a cortina de novo. */
const INTRO_WINDOW_MS = 5200;

/**
 * The Curtain Reveal. A animação é toda CSS (src/styles/hero.css) e é ligada pelo script inline do
 * <head>. Este componente só:
 *  - desliga a abertura quando a página inicial é montada de novo numa navegação interna;
 *  - permite pular a abertura com qualquer clique, toque, rolagem ou tecla;
 *  - encerra a abertura no prazo, mesmo que a animação trave.
 */
export function CurtainReveal() {
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('intro-play')) return;

    const startedAt = window.__decorIntroAt ?? 0;
    if (performance.now() - startedAt > INTRO_WINDOW_MS) {
      html.classList.remove('intro-play');
      return;
    }

    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    const skip = (event: Event) => {
      // Quem recarrega com F5 ou Ctrl+R ainda está com a tecla apertada: a repetição não conta.
      if (event instanceof KeyboardEvent && event.repeat) return;
      html.classList.add('intro-skip');
    };
    events.forEach((name) => window.addEventListener(name, skip, { passive: true }));
    const timer = window.setTimeout(() => {
      events.forEach((name) => window.removeEventListener(name, skip));
      // Num computador sobrecarregado a animação pode atrasar: a cortina nunca fica presa na tela.
      html.classList.remove('intro-play');
    }, INTRO_WINDOW_MS);
    return () => {
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, skip));
    };
  }, []);

  return (
    <div className="curtain" aria-hidden="true">
      {/* Duas camadas, como numa janela de verdade: o voil atrás, o tecido azul na frente. */}
      <div className="curtain__panel curtain__panel--left curtain__panel--voil" />
      <div className="curtain__panel curtain__panel--right curtain__panel--voil" />
      <div className="curtain__panel curtain__panel--left curtain__panel--drape" />
      <div className="curtain__panel curtain__panel--right curtain__panel--drape" />
      <div className="curtain__mark">
        <img
          src="/logos/decor-cortinas-areia.webp"
          alt=""
          width={300}
          height={171}
          decoding="sync"
        />
      </div>
    </div>
  );
}
