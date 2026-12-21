// Portfólio. Para adicionar um projeto:
//   1. coloque a foto em PROJETOS/ e cadastre-a em src/content/media-sources.json (id, src, alt);
//   2. rode `npm run images`;
//   3. acrescente o id aqui, na posição desejada.
// As fotos aparecem sem legenda. O que se vê em cada uma está no `alt`, para leitores de tela.

import type { MediaId } from '@/lib/media';

export type PortfolioItem = {
  image: MediaId;
};

export const portfolio: PortfolioItem[] = [
  { image: 'hero-mar' },
  { image: 'jantar-contraluz' },
  { image: 'detalhe-pingente' },
  { image: 'jantar-voil' },
  { image: 'lounge-movimento' },
  { image: 'quarto-floral' },
  { image: 'quarto-claro' },
  { image: 'quarto-movimento' },
  { image: 'salao-luminaria' },
  { image: 'salao-jantar-longo' },
  { image: 'salao-madeira' },
  { image: 'chale-luz' },
  { image: 'chale-banheira' },
  { image: 'living-integrado' },
  { image: 'cozinha-bancada' },
  { image: 'cozinha-branca' },
  { image: 'cozinha-persiana' },
  { image: 'cozinha-ilha-persiana' },
  { image: 'quarto-mar' },
  { image: 'living-pedra' },
  { image: 'cozinha-curva' },
  { image: 'hall-persiana' },
  { image: 'living-por-do-sol' },
  { image: 'sofa-roda-gigante' },
  { image: 'suite-varanda' },
  { image: 'living-longo' },
  { image: 'pe-direito-duplo' },
  { image: 'voil-contraluz' },
  { image: 'escritorio-persiana' },
  { image: 'restaurante-tijolos' },
  { image: 'restaurante-mesa-redonda' },
];
