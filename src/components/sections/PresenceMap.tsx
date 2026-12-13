import type { CSSProperties } from 'react';
import { MAP_LABELS, MAP_ORLEANS, MAP_STATES, MAP_VIEWBOX } from '@/content/map-data';

const [, , W, H] = MAP_VIEWBOX.split(' ').map(Number) as [number, number, number, number];
const pct = ([x, y]: readonly [number, number]) =>
  ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }) as CSSProperties;

/** Curva da sede até um estado, com o ponto de controle deslocado para o lado. */
function arc(from: readonly [number, number], to: readonly [number, number], bend = 0.28) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const cx = mx + (y2 - y1) * bend;
  const cy = my - (x2 - x1) * bend;
  return `M${x1} ${y1}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

const labels = [
  { uf: 'SC', name: 'Santa Catarina' },
  { uf: 'PR', name: 'Paraná' },
  { uf: 'SP', name: 'São Paulo' },
] as const;

/** Mapa esquemático: contornos do IBGE, sede em Orleans e os três estados da rede de parceiros. */
export function PresenceMap() {
  return (
    <figure className="presence-map" data-reveal>
      <div className="presence-map__canvas">
        <div className="presence-map__shape">
          <svg
            viewBox={MAP_VIEWBOX}
            className="presence-map__svg"
            role="img"
            aria-labelledby="map-title map-desc"
          >
            <title id="map-title">Mapa da sede e da rede de parceiros</title>
            <desc id="map-desc">
              Sede e fábrica em Orleans, Santa Catarina. Rede de parceiros em Santa Catarina, Paraná
              e São Paulo.
            </desc>
            {MAP_STATES.map((state) => (
              <path
                key={state.uf}
                d={state.d}
                className={state.active ? 'presence-map__state is-active' : 'presence-map__state'}
              />
            ))}
            <path className="presence-map__arc" d={arc(MAP_ORLEANS, MAP_LABELS.PR)} />
            <path className="presence-map__arc" d={arc(MAP_ORLEANS, MAP_LABELS.SP, 0.22)} />
            <circle className="presence-map__ring" cx={MAP_ORLEANS[0]} cy={MAP_ORLEANS[1]} r="18" />
            <circle className="presence-map__dot" cx={MAP_ORLEANS[0]} cy={MAP_ORLEANS[1]} r="7" />
          </svg>
        </div>
        {labels.map((label) => (
          <span
            key={label.uf}
            className="presence-map__label"
            style={pct(MAP_LABELS[label.uf])}
            aria-hidden="true"
          >
            {label.name}
          </span>
        ))}
        <span
          className="presence-map__label presence-map__label--hq"
          style={pct(MAP_ORLEANS)}
          aria-hidden="true"
        >
          Orleans, sede e fábrica
        </span>
      </div>
    </figure>
  );
}
