import type { Metadata } from 'next';
import { site } from '@/config/site';

/** Metadados de uma página. A URL canônica só existe quando o domínio de produção está configurado. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    ...(site.url ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: site.name,
      title: title ? `${title} | ${site.shareName}` : `${site.shareName} | ${site.tagline}`,
      description,
      images: [{ url: '/og/decor-cortinas.jpg', width: 1200, height: 630, alt: site.name }],
      ...(site.url ? { url: path } : {}),
    },
  };
}

/** Dados estruturados apenas com o que o briefing confirma. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    ...(site.url ? { url: site.url, image: `${site.url}/og/decor-cortinas.jpg` } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.city,
      addressRegion: site.location.stateCode,
      addressCountry: site.location.country,
      ...(site.location.streetAddress ? { streetAddress: site.location.streetAddress } : {}),
      ...(site.location.postalCode ? { postalCode: site.location.postalCode } : {}),
    },
    sameAs: [site.instagram.url],
  };
}
