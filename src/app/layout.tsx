import type { Metadata, Viewport } from 'next';
import { Jost, Marcellus } from 'next/font/google';
import { site } from '@/config/site';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { WhatsappFloat } from '@/components/layout/WhatsappFloat';
import { RevealObserver } from '@/components/motion/RevealObserver';
import { organizationJsonLd } from '@/lib/seo';
import './globals.css';

const marcellus = Marcellus({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-marcellus',
});

const jost = Jost({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jost',
});

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [{ url: '/og/decor-cortinas.jpg', width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#143C56',
  width: 'device-width',
  initialScale: 1,
};

/**
 * Roda antes do primeiro paint:
 *  - marca .js (as animações de entrada só existem com JavaScript);
 *  - liga a abertura (.intro-play) só na primeira visita da sessão, só na página inicial e nunca com
 *    movimento reduzido;
 *  - se o React não hidratar em 6 s, tira .js para que nenhum conteúdo fique escondido.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var k='decor:intro',first=!sessionStorage.getItem(k);sessionStorage.setItem(k,'1');if(first&&location.pathname==='/'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-play');window.__decorIntroAt=performance.now();}}catch(e){}setTimeout(function(){if(!window.__decorReady){d.classList.remove('js','intro-play');}},6000);})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // data-scroll-behavior: sem ele, a rolagem suave do CSS também anima a troca de página, e o
  // visitante cai no meio da página nova (Next 16).
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${marcellus.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <WhatsappFloat />
        <RevealObserver />
      </body>
    </html>
  );
}
