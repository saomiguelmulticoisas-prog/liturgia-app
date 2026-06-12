// src/app/layout.tsx
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Liturgia Católica da Santa Missa',
  description: 'Acompanhe as leituras diárias da Santa Missa: 1ª leitura, salmo, 2ª leitura, Evangelho e orações — em formato de folheto litúrgico.',
  manifest: '/manifest.json',
  keywords: ['liturgia', 'missa', 'leituras', 'católico', 'evangelho', 'salmo', 'folheto'],
  authors: [{ name: 'Liturgia Católica' }],
  openGraph: {
    title: 'Liturgia Católica da Santa Missa',
    description: 'Folheto litúrgico digital — leituras da missa de cada dia.',
    type: 'website',
    locale: 'pt_BR',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Liturgia',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4F1720',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var dark = localStorage.getItem('liturgia_dark');
                var sysDark = window.matchMedia('(prefers-color-scheme:dark)').matches;
                if (dark === '1' || (dark === null && sysDark)) {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
