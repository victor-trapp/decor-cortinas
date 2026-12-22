import Link from 'next/link';
import { mainNav, site } from '@/config/site';
import { Logo } from '@/components/ui/Logo';
import { formatWhatsappNumber, isWhatsappConfigured, whatsappHref } from '@/lib/whatsapp';

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer field field--deep">
      <div className="container">
        <div className="site-footer__mast">
          <div className="site-footer__brand">
            <Logo tone="areia" height={120} alt="Decor" />
            <p className="site-footer__line">{site.footerLine}</p>
          </div>
          <div className="site-footer__cols">
            <nav aria-labelledby="footer-nav">
              <h2 id="footer-nav" className="site-footer__heading">
                Navegação
              </h2>
              <ul className="site-footer__list">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="site-footer__heading">Contato</h2>
              <ul className="site-footer__list">
                <li>
                  <a href={site.instagram.url} rel="noopener noreferrer" target="_blank">
                    Instagram {site.instagram.handle}
                  </a>
                </li>
                {isWhatsappConfigured && (
                  <li>
                    <a href={whatsappHref('conversa')} rel="noopener noreferrer" target="_blank">
                      WhatsApp {formatWhatsappNumber()}
                    </a>
                  </li>
                )}
                <li>
                  <Link href="/parceiros/#formulario">Formulário de parceria</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="site-footer__heading">Sede e fábrica</h2>
              <ul className="site-footer__list">
                <li>
                  {site.location.city}, {site.location.state}
                </li>
                <li>
                  Rede de parceiros em{' '}
                  {site.partnerRegions.join(', ').replace(/, ([^,]*)$/, ' e $1')}
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="site-footer__base">
          <p>
            © {year} {site.name}
          </p>
          <p>{site.tagline}</p>
          <p>
            Desenvolvido por Victor Antunes ·{' '}
            <a
              href="https://www.instagram.com/victorantunesdev/"
              rel="noopener noreferrer"
              target="_blank"
            >
              @victorantunesdev
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
