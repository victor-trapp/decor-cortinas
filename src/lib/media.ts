import manifest from '@/content/media-manifest.json';
import sources from '@/content/media-sources.json';

export type MediaId = keyof typeof manifest;
export type MediaVariant = 'default' | 'landscape';

type ManifestEntry = {
  width: number;
  height: number;
  widths: number[];
  color: string;
  landscape?: { width: number; height: number; widths: number[] };
};

export type Media = {
  id: MediaId;
  alt: string;
  position: string;
  color: string;
  width: number;
  height: number;
  widths: number[];
  landscape?: { width: number; height: number; widths: number[] };
};

const byId = new Map(sources.images.map((s) => [s.id, s]));

export function getMedia(id: MediaId): Media {
  const entry = (manifest as Record<string, ManifestEntry>)[id];
  const source = byId.get(id);
  if (!entry || !source) throw new Error(`Imagem não cadastrada: ${id}. Rode npm run images.`);
  return {
    id,
    alt: source.alt,
    position: source.position ?? '50% 50%',
    color: entry.color,
    width: entry.width,
    height: entry.height,
    widths: entry.widths,
    landscape: entry.landscape,
  };
}

export function mediaUrl(
  id: MediaId,
  width: number,
  format: 'avif' | 'webp',
  variant: MediaVariant = 'default',
) {
  const name = variant === 'landscape' ? `${id}--landscape` : id;
  return `/images/${name}-${width}.${format}`;
}

export function mediaSrcSet(
  media: Media,
  format: 'avif' | 'webp',
  variant: MediaVariant = 'default',
) {
  const widths = variant === 'landscape' ? (media.landscape?.widths ?? []) : media.widths;
  return widths.map((w) => `${mediaUrl(media.id, w, format, variant)} ${w}w`).join(', ');
}

/** Maior largura disponível até `max`, usada no src de fallback. */
export function fallbackWidth(media: Media, max = 1080) {
  return [...media.widths].reverse().find((w) => w <= max) ?? media.widths[0] ?? media.width;
}
