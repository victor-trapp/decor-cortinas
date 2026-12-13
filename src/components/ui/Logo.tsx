type LogoProps = {
  tone?: 'azul' | 'areia';
  className?: string;
  /** Altura de exibição em px; a largura segue a proporção do arquivo. */
  height?: number;
  alt?: string;
};

// Dimensões dos arquivos gerados em public/logos (logotipo recortado).
const LOGO_RATIO = 726 / 414;

export function Logo({ tone = 'azul', className, height = 42, alt = 'DECOR CORTINAS' }: LogoProps) {
  return (
    <img
      className={className}
      src={`/logos/decor-cortinas-${tone}.webp`}
      width={Math.round(height * LOGO_RATIO)}
      height={height}
      alt={alt}
      decoding="async"
    />
  );
}
