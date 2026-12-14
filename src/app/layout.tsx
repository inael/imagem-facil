import type { Metadata, Viewport } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#e11d48',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://imagem.itbooster.com.br'),
  title: {
    default: 'ImagemFacil - Ferramentas de Imagem Online Gratis e Sem Cadastro',
    template: '%s | ImagemFacil',
  },
  description: 'Converta, comprima, redimensione, recorte imagens e gere fotos 3x4 online. 100% gratis, sem cadastro, processamento no navegador.',
  keywords: ['converter imagem', 'comprimir imagem online', 'redimensionar foto', 'foto 3x4', 'recortar imagem', 'remover fundo', 'converter png jpg', 'compressor de imagem gratis'],
  robots: 'index, follow, max-image-preview:large, max-snippet:-1',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'ImagemFacil',
    title: 'ImagemFacil - Ferramentas de Imagem Online Gratis',
    description: 'Converta, comprima, redimensione e edite imagens direto no navegador. Gratis e sem cadastro.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ImagemFacil - Ferramentas de Imagem Online Gratis',
    description: 'Converta, comprima, redimensione e edite imagens direto no navegador.',
  },
  alternates: {
    canonical: 'https://imagem.itbooster.com.br',
    languages: { 'pt-BR': 'https://imagem.itbooster.com.br' },
  },
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'ImagemFacil',
  },
  icons: { icon: '/favicon.svg' },
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ImagemFacil',
  url: 'https://imagem.itbooster.com.br',
  description: 'Ferramentas de imagem online gratis e sem cadastro.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411" crossOrigin="anonymous" />
        <meta name="google-site-verification" content="g2j9tWloBrGZ-oCb6MY8FrrmECMt99GC-n6wikiCKHE" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PWWWYZNG3G" />
        <script dangerouslySetInnerHTML={{ __html: 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-PWWWYZNG3G");' }} />
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-gray-50 font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
