import type { NextConfig } from 'next';

// Exportação estática: o site vira HTML, CSS e JS em out/ e roda em qualquer hospedagem.
// trailingSlash gera /parceiros/index.html, que servidores comuns (Apache, Nginx) entregam sem regras extras.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
