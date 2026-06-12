/** @type {import('next').NextConfig} */
const nextConfig = {
  // PWA será adicionado via next-pwa se desejado
  images: {
    domains: [],
  },
  // Permite usar variáveis públicas no frontend
  env: {
    NEXT_PUBLIC_APP_NAME: 'Liturgia Católica da Santa Missa',
  },
}

module.exports = nextConfig
