'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { mainNav } from '@/config/site';
import { Logo } from '@/components/ui/Logo';
import { MobileMenu } from './MobileMenu';

export function isCurrent(pathname: string, href: string) {
  const clean = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p);
  return clean(pathname) === clean(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const overlay = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="site-header" data-overlay={overlay} data-scrolled={scrolled}>
      <div className="container site-header__inner">
        <Link href="/" className="site-header__brand" aria-label="DECOR CORTINAS, página inicial">
          <Logo alt="" height={58} />
        </Link>
        <nav className="site-nav" aria-label="Principal">
          <ul className="site-nav__list">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="site-nav__link"
                  aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="menu-button"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          Menu
          <Menu aria-hidden="true" strokeWidth={1.5} />
        </button>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </header>
  );
}
