import type { CSSProperties } from 'react';
import { fallbackWidth, getMedia, mediaSrcSet, mediaUrl, type MediaId } from '@/lib/media';

type PictureProps = {
  id: MediaId;
  /** Atributo sizes: quanto da tela a imagem ocupa em cada largura. */
  sizes: string;
  /** Imagem principal da tela (LCP): carrega primeiro, sem lazy loading. */
  priority?: boolean;
  /** Usa o recorte horizontal a partir desta media query (direção de arte). */
  landscapeFrom?: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
};

/** <picture> com AVIF e WebP gerados por scripts/process-images.mjs. */
export function Picture({
  id,
  sizes,
  priority = false,
  landscapeFrom,
  alt,
  className,
  style,
}: PictureProps) {
  const media = getMedia(id);
  const useLandscape = Boolean(landscapeFrom && media.landscape);
  return (
    <picture className={className}>
      {useLandscape && (
        <>
          <source
            media={landscapeFrom}
            type="image/avif"
            srcSet={mediaSrcSet(media, 'avif', 'landscape')}
            sizes={sizes}
          />
          <source
            media={landscapeFrom}
            type="image/webp"
            srcSet={mediaSrcSet(media, 'webp', 'landscape')}
            sizes={sizes}
          />
        </>
      )}
      <source type="image/avif" srcSet={mediaSrcSet(media, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={mediaSrcSet(media, 'webp')} sizes={sizes} />
      <img
        src={mediaUrl(media.id, fallbackWidth(media), 'webp')}
        width={media.width}
        height={media.height}
        alt={alt ?? media.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={{ objectPosition: media.position, ...style }}
      />
    </picture>
  );
}

type FrameProps = PictureProps & {
  /** Proporção da moldura, ex.: '4 / 5'. */
  ratio?: string;
  reveal?: boolean;
  index?: number;
  frameClassName?: string;
};

/** Imagem numa moldura de proporção fixa, com a cor dominante enquanto carrega. */
export function Frame({
  ratio = '4 / 5',
  reveal = true,
  index,
  frameClassName,
  ...picture
}: FrameProps) {
  const media = getMedia(picture.id);
  const style = {
    '--ratio': ratio,
    '--frame-color': media.color,
    ...(index !== undefined ? { '--i': index } : {}),
  } as CSSProperties;
  return (
    <div
      className={['frame', frameClassName].filter(Boolean).join(' ')}
      style={style}
      data-reveal={reveal ? 'curtain' : undefined}
    >
      <Picture {...picture} />
    </div>
  );
}
