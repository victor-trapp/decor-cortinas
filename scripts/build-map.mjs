// Converte as malhas estaduais do IBGE (GeoJSON, qualidade mínima) em caminhos SVG para o mapa do site.
// Fonte: https://servicodados.ibge.gov.br/api/v3/malhas/estados/<código>?formato=application/vnd.geo+json&qualidade=minima
// Uso: node scripts/build-map.mjs <pasta com uf_<código>.json>
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dir = process.argv[2];
const root = path.resolve(import.meta.dirname, '..');
const states = [
  { code: 42, uf: 'SC', name: 'Santa Catarina', active: true },
  { code: 41, uf: 'PR', name: 'Paraná', active: true },
  { code: 35, uf: 'SP', name: 'São Paulo', active: true },
  { code: 43, uf: 'RS', name: 'Rio Grande do Sul', active: false },
  { code: 50, uf: 'MS', name: 'Mato Grosso do Sul', active: false },
  { code: 31, uf: 'MG', name: 'Minas Gerais', active: false },
  { code: 33, uf: 'RJ', name: 'Rio de Janeiro', active: false },
];
// Janela do mapa (graus) e projeção equirretangular corrigida pela latitude média.
const bounds = { west: -55.2, east: -43.8, north: -19.6, south: -29.6 };
const k = Math.cos(((bounds.north + bounds.south) / 2) * (Math.PI / 180));
const W = 1000;
const scale = W / ((bounds.east - bounds.west) * k);
const H = Math.round((bounds.north - bounds.south) * scale);
const project = ([lon, lat]) => [
  ((lon - bounds.west) * k * scale).toFixed(1),
  ((bounds.north - lat) * scale).toFixed(1),
];

const ring = (coords) =>
  coords.map((c, i) => `${i ? 'L' : 'M'}${project(c).join(' ')}`).join('') + 'Z';
const out = [];
for (const s of states) {
  const geo = JSON.parse(await readFile(path.join(dir, `uf_${s.code}.json`), 'utf8'));
  const g = geo.features[0].geometry;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  const d = polys.map((p) => p.map(ring).join('')).join('');
  out.push({ uf: s.uf, name: s.name, active: s.active, d });
}
const label = (lon, lat) => project([lon, lat]).map(Number);
const file = `// Gerado por scripts/build-map.mjs a partir das malhas do IBGE. Não editar à mão.
export const MAP_VIEWBOX = '0 0 ${W} ${H}';
export const MAP_STATES = ${JSON.stringify(out, null, 2)} as const;
/** Orleans (SC), sede e fábrica. Coordenadas aproximadas do centro do município. */
export const MAP_ORLEANS = ${JSON.stringify(label(-49.29, -28.36))} as const;
export const MAP_LABELS = ${JSON.stringify({ SC: label(-50.6, -27.25), PR: label(-51.6, -24.7), SP: label(-48.9, -22.3) })} as const;
`;
await writeFile(path.join(root, 'src/content/map-data.ts'), file);
console.log('viewBox', W, H, 'bytes', file.length);
