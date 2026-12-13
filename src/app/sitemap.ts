import type { MetadataRoute } from 'next';
import { mainNav, site } from '@/config/site';

export const dynamic = 'force-static';

// Sitemaps exigem URLs absolutas. Sem NEXT_PUBLIC_SITE_URL o arquivo sai com localhost: configure antes do build de produção.
const base = site.url || 'http://localhost:3000';

export default function sitemap(): MetadataRoute.Sitemap {
  return mainNav.map((item) => ({
    url: `${base}${item.href}`,
    changeFrequency: 'monthly',
    priority: item.href === '/' ? 1 : 0.8,
  }));
}
