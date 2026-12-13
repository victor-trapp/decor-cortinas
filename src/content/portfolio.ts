// Portfólio. Para adicionar um projeto:
//   1. coloque a foto em PROJETOS/ e cadastre-a em src/content/media-sources.json (id, src, alt);
//   2. rode `npm run images`;
//   3. acrescente o id aqui, na posição desejada.
// As legendas descrevem apenas o ambiente. Os campos opcionais (projeto, local, ano) ficam vazios até a
// empresa informar: nada é inventado.

import type { MediaId } from '@/lib/media';

export type PortfolioItem = {
  image: MediaId;
  /** Ambiente mostrado na foto. */
  caption: string;
  project?: string;
  location?: string;
  year?: string;
};

export const portfolio: PortfolioItem[] = [
  { image: 'hero-mar', caption: 'Sala de jantar com vista para o mar' },
  { image: 'jantar-contraluz', caption: 'Sala de jantar' },
  { image: 'detalhe-pingente', caption: 'Detalhe de acabamento' },
  { image: 'jantar-voil', caption: 'Sala de jantar' },
  { image: 'lounge-movimento', caption: 'Área de convivência' },
  { image: 'quarto-floral', caption: 'Dormitório' },
  { image: 'quarto-claro', caption: 'Dormitório' },
  { image: 'quarto-movimento', caption: 'Dormitório' },
  { image: 'salao-luminaria', caption: 'Sala de jantar' },
  { image: 'salao-jantar-longo', caption: 'Sala de jantar' },
  { image: 'salao-madeira', caption: 'Salão com forro de madeira' },
  { image: 'chale-luz', caption: 'Chalé' },
  { image: 'chale-banheira', caption: 'Chalé' },
  { image: 'living-integrado', caption: 'Living integrado' },
  { image: 'cozinha-bancada', caption: 'Cozinha' },
  { image: 'cozinha-branca', caption: 'Cozinha' },
  { image: 'cozinha-persiana', caption: 'Cozinha com persiana' },
  { image: 'cozinha-ilha-persiana', caption: 'Cozinha com persiana' },
  { image: 'quarto-mar', caption: 'Dormitório com vista para o mar' },
  { image: 'living-pedra', caption: 'Sala de estar' },
  { image: 'cozinha-curva', caption: 'Cozinha integrada' },
  { image: 'hall-persiana', caption: 'Hall de entrada com persianas' },
  { image: 'living-por-do-sol', caption: 'Sala de estar' },
  { image: 'sofa-roda-gigante', caption: 'Sala de estar' },
  { image: 'suite-varanda', caption: 'Suíte' },
  { image: 'living-longo', caption: 'Living' },
  { image: 'pe-direito-duplo', caption: 'Pé-direito duplo' },
  { image: 'voil-contraluz', caption: 'Voil em contraluz' },
  { image: 'escritorio-persiana', caption: 'Home office com persiana' },
  { image: 'restaurante-tijolos', caption: 'Salão' },
  { image: 'restaurante-mesa-redonda', caption: 'Salão' },
];
