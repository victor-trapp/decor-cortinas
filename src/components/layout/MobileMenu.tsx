'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { mainNav, site } from '@/config/site';
import { Logo } from '@/components/ui/Logo';
import { isCurrent } from './SiteHeader';
import { ButtonLink } from '@/components/ui/ButtonLink';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

/** Igual a --dur-menu: o diálogo só fecha depois que as folhas saíram da tela. */
const CLOSE_MS = 600;

/** Menu de tela cheia em <dialog> nativo: foco preso, Esc fecha, fundo inerte. */
export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<'open' | 'closed'>('closed');

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => setState('open'));
    }
    if (!open && dialog.open) {
      setState('closed');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const timer = window.setTimeout(
        () => {
          dialog.close();
          document.documentElement.style.overflow = '';
        },
        reduce ? 0 : CLOSE_MS,
      );
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  // Fecha ao trocar de página.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <dialog
      ref={ref}
      className="mobile-menu"
      aria-label="Menu"
      data-state={state}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="mobile-menu__panel mobile-menu__panel--left" aria-hidden="true" />
      <div className="mobile-menu__panel mobile-menu__panel--right" aria-hidden="true" />
      <div className="mobile-menu__content">
        <div className="mobile-menu__top">
          <Logo tone="areia" height={36} alt="DECOR CORTINAS" />
          <button type="button" className="mobile-menu__close" onClick={onClose}>
            Fechar
            <X aria-hidden="true" strokeWidth={1.5} />
          </button>
        </div>
        <nav aria-label="Principal">
          <ul className="mobile-menu__list">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="mobile-menu__link"
                  aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__foot">
          <ButtonLink href="/parceiros/#formulario" onClick={onClose}>
            Quero ser parceiro
          </ButtonLink>
          <p>
            {site.location.city}, {site.location.state}
            <br />
            <a href={site.instagram.url} rel="noopener noreferrer" target="_blank">
              Instagram {site.instagram.handle}
            </a>
          </p>
        </div>
      </div>
    </dialog>
  );
}
