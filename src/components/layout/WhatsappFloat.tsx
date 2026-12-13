'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { WhatsappIcon } from '@/components/ui/WhatsappIcon';
import { WhatsappLink } from '@/components/ui/WhatsappLink';

/**
 * Botão do WhatsApp fixo no canto inferior direito, em todas as páginas.
 * Em Parceiros abre com a mensagem para empresas; nas demais, com a mensagem geral.
 * Sai da frente quando um botão da página passa por baixo dele, para não roubar o toque.
 */
export function WhatsappFloat() {
  const pathname = usePathname();
  const journey = pathname?.startsWith('/parceiros') ? 'parceria' : 'conversa';
  const ref = useRef<HTMLAnchorElement>(null);
  const [away, setAway] = useState(false);

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    const watch = () => {
      observer?.disconnect();
      const float = ref.current;
      if (!float) return;
      const { offsetTop: top, offsetLeft: left, offsetWidth: w, offsetHeight: h } = float;
      const right = document.documentElement.clientWidth - left - w;
      const bottom = window.innerHeight - top - h;
      const under = new Set<Element>();
      // A área observada é só o canto que o botão ocupa.
      observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (isIntersecting) under.add(target);
            else under.delete(target);
          }
          setAway(under.size > 0);
        },
        { rootMargin: `${-top}px ${-right}px ${-bottom}px ${-left}px` },
      );
      document.querySelectorAll('main .btn').forEach((button) => observer?.observe(button));
    };
    watch();
    window.addEventListener('resize', watch);
    return () => {
      window.removeEventListener('resize', watch);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <WhatsappLink ref={ref} journey={journey} className="whatsapp-float" data-away={away}>
      <WhatsappIcon />
      <span className="visually-hidden">Fale conosco</span>
    </WhatsappLink>
  );
}
