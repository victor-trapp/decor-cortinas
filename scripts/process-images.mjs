// Gera as imagens otimizadas do site a partir dos arquivos originais em PROJETOS/ e LOGO DECOR/.
// Uso: npm run images            (pula arquivos já gerados)
//      npm run images -- --force (regera tudo)
//
// Entrada:  src/content/media-sources.json
// Saída:    public/images/*.avif|webp, public/logos/*, src/app/icon.png, src/app/apple-icon.png,
//           public/og/decor-cortinas.jpg e src/content/media-manifest.json (gerado, não editar à mão).

import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const force = process.argv.includes('--force');
const WIDTHS = [480, 768, 1080, 1440, 1920, 2560];
const QUALITY = { avif: 52, webp: 74 };
const BRAND_NAVY = { r: 20, g: 60, b: 86, alpha: 1 }; // #143C56, manual da marca (CORES.png)

const outDir = path.join(root, 'public/images');
const sources = JSON.parse(
  await readFile(path.join(root, 'src/content/media-sources.json'), 'utf8'),
);

await mkdir(outDir, { recursive: true });

async function encodeSet(pipelineFactory, baseName, sourceWidth) {
  const widths = WIDTHS.filter((w) => w <= sourceWidth);
  if (widths.length === 0 || widths.at(-1) < sourceWidth) widths.push(Math.min(sourceWidth, 2560));
  const unique = [...new Set(widths)].sort((a, b) => a - b);
  for (const w of unique) {
    for (const format of ['avif', 'webp']) {
      const file = path.join(outDir, `${baseName}-${w}.${format}`);
      if (!force && existsSync(file)) continue;
      await pipelineFactory()
        .resize({ width: w, withoutEnlargement: true })
        [format]({ quality: QUALITY[format], effort: format === 'avif' ? 4 : 5 })
        .toFile(file);
    }
  }
  return unique;
}

async function dominantColor(input) {
  const { dominant } = await sharp(input).rotate().resize(64).stats();
  const hex = (n) => n.toString(16).padStart(2, '0');
  return `#${hex(dominant.r)}${hex(dominant.g)}${hex(dominant.b)}`;
}

const manifest = {};

for (const image of sources.images) {
  const input = path.join(root, image.src);
  const meta = await sharp(input).rotate().metadata();
  // metadata() devolve as dimensões antes da rotação EXIF; corrige para orientações 5 a 8.
  const rotated = (meta.orientation ?? 1) >= 5;
  const width = rotated ? meta.height : meta.width;
  const height = rotated ? meta.width : meta.height;
  const base = () => sharp(input, { limitInputPixels: false }).rotate();

  const widths = await encodeSet(base, image.id, width);
  const entry = {
    width,
    height,
    widths,
    color: await dominantColor(input),
  };

  if (image.crops?.landscape) {
    const { aspect, y } = image.crops.landscape;
    const cropHeight = Math.round(width / aspect);
    const top = Math.round(Math.max(0, Math.min(height - cropHeight, (height - cropHeight) * y)));
    // rotate() antes de extract(): o recorte é feito sobre a imagem já orientada.
    const cropped = () => base().extract({ left: 0, top, width, height: cropHeight });
    const cropWidths = await encodeSet(cropped, `${image.id}--landscape`, width);
    entry.landscape = { width, height: cropHeight, widths: cropWidths };
  }

  manifest[image.id] = entry;
  console.log(`ok  ${image.id}  ${width}x${height}  [${widths.join(', ')}]`);
}

await writeFile(
  path.join(root, 'src/content/media-manifest.json'),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

// ---------------------------------------------------------------------------
// Marca: logotipos, favicon e imagem de compartilhamento (Open Graph)
// ---------------------------------------------------------------------------
const logoDir = path.join(root, 'public/logos');
await mkdir(logoDir, { recursive: true });
const brand = (file) => path.join(root, 'LOGO DECOR', file);

const logos = [
  ['azul sem fundo.png', 'decor-cortinas-azul'],
  ['bege sem fundo.png', 'decor-cortinas-areia'],
];
for (const [file, name] of logos) {
  const trimmed = await sharp(brand(file)).trim({ threshold: 1 }).toBuffer();
  await sharp(trimmed)
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(path.join(logoDir, `${name}.webp`));
  const m = await sharp(trimmed).metadata();
  console.log(`ok  logo ${name}  ${m.width}x${m.height}`);
}

async function iconOnNavy(size, iconScale) {
  const icon = await sharp(brand('icone bege sem fundo.png'))
    .trim({ threshold: 1 })
    .resize({ width: Math.round(size * iconScale) })
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: BRAND_NAVY } })
    .composite([{ input: icon, gravity: 'centre' }])
    .png();
}
await (await iconOnNavy(512, 0.62)).toFile(path.join(root, 'src/app/icon.png'));
await (await iconOnNavy(180, 0.62)).toFile(path.join(root, 'src/app/apple-icon.png'));

const ogDir = path.join(root, 'public/og');
await mkdir(ogDir, { recursive: true });
const ogPhoto = await sharp(path.join(root, sources.images[0].src))
  .rotate()
  .resize({ width: 760, height: 630, fit: 'cover', position: 'attention' })
  .toBuffer();
const ogLogo = await sharp(brand('bege sem fundo.png'))
  .trim({ threshold: 1 })
  .resize({ width: 330 })
  .toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: BRAND_NAVY } })
  .composite([
    { input: ogLogo, left: 55, top: 225 },
    { input: ogPhoto, left: 440, top: 0 },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(ogDir, 'decor-cortinas.jpg'));

console.log('ok  marca, favicon e imagem Open Graph');
