import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Como Comprimir Imagem Sem Perder Qualidade | ImagemFacil',
  description: 'Aprenda a comprimir imagens mantendo a qualidade visual. Dicas sobre JPG, PNG, WebP e como reduzir o tamanho de fotos online grátis.',
  keywords: ['comprimir imagem', 'reduzir tamanho foto', 'comprimir jpg', 'comprimir png', 'otimizar imagem'],
  alternates: { canonical: 'https://imagemfacil.com.br/blog/como-comprimir-imagem-sem-perder-qualidade' },
  openGraph: {
    title: 'Como Comprimir Imagem Sem Perder Qualidade',
    description: 'Dicas práticas para comprimir fotos sem perder qualidade visual.',
    url: 'https://imagemfacil.com.br/blog/como-comprimir-imagem-sem-perder-qualidade',
    siteName: 'ImagemFacil',
    locale: 'pt_BR',
    type: 'article',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Como Comprimir Imagem Sem Perder Qualidade',
  description: 'Aprenda a comprimir imagens mantendo a qualidade visual.',
  author: { '@type': 'Organization', name: 'IT Booster' },
  publisher: { '@type': 'Organization', name: 'ImagemFacil' },
  datePublished: '2026-12-09',
  url: 'https://imagemfacil.com.br/blog/como-comprimir-imagem-sem-perder-qualidade',
}

export default function ComprimirArtigoPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="text-sm text-gray-400 mb-4">
        <Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '}
        <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '}
        <span className="text-gray-600">Comprimir Imagem</span>
      </nav>

      <article className="prose prose-gray max-w-none">
        <h1>Como Comprimir Imagem Sem Perder Qualidade</h1>
        <p className="lead text-gray-500">Fotos pesadas demais para enviar por e-mail ou subir em um site? Veja como reduzir o tamanho sem prejudicar a qualidade visual.</p>

        <MultiAd slot="1982393284" className="my-6" />

        <h2>Por que comprimir imagens?</h2>
        <p>Imagens grandes deixam sites lentos, ocupam espaço no celular e muitas vezes ultrapassam o limite de upload de plataformas como WhatsApp, e-mail e redes sociais. A compressão reduz o tamanho do arquivo eliminando dados redundantes que o olho humano quase não percebe.</p>
        <p>Um site que carrega em menos de 3 segundos retém muito mais visitantes. Segundo o Google, 53% dos usuários abandonam uma pagina mobile que demora mais de 3 segundos. Imagens costumam representar 50% a 70% do peso total de uma pagina, então comprimir e essencial para SEO e experiencia do usuario.</p>

        <h2>Diferença entre compressão com perda e sem perda</h2>
        <p>Existem dois tipos principais de compressão:</p>
        <ul>
          <li><strong>Com perda (lossy):</strong> remove dados permanentemente. O arquivo fica menor, mas nao e possivel recuperar a qualidade original. JPEG e o exemplo classico. Ideal para fotos e imagens com muitas cores.</li>
          <li><strong>Sem perda (lossless):</strong> comprime os dados sem perder informacao. O arquivo original pode ser reconstruido. PNG usa compressao sem perda. Ideal para logos, icones e imagens com texto.</li>
        </ul>

        <h2>Quando usar JPG, PNG ou WebP?</h2>
        <h3>JPEG (JPG)</h3>
        <p>Melhor para fotografias e imagens com gradientes. Suporta milhoes de cores e oferece otima compressao com perda. Um JPEG com qualidade 80% costuma ser visualmente identico ao original para a maioria das pessoas, com reducao de 60% a 80% no tamanho.</p>

        <h3>PNG</h3>
        <p>Ideal para imagens com transparencia, logos, capturas de tela e graficos com texto. A compressao e sem perda, entao o arquivo tende a ser maior que JPG para fotos, mas preserva cada pixel. Use PNG quando precisar de fundo transparente ou nitidez perfeita em textos.</p>

        <h3>WebP</h3>
        <p>Formato criado pelo Google que combina o melhor dos dois mundos: suporta transparencia (como PNG) e compressao com perda (como JPG), mas com arquivos 25% a 35% menores. E suportado por todos os navegadores modernos. Se o seu publico usa navegadores atualizados, WebP e a melhor escolha para a web.</p>

        <MultiAd slot="7043148278" className="my-6" />

        <h2>Dicas praticas para comprimir sem perder qualidade</h2>
        <ol>
          <li><strong>Comece com qualidade 80-85%:</strong> para JPG, essa faixa oferece reducao significativa com diferenca visual quase imperceptivel.</li>
          <li><strong>Redimensione antes de comprimir:</strong> se a imagem tem 4000x3000 pixels mas sera exibida em 800x600, redimensione primeiro. Menos pixels = arquivo muito menor.</li>
          <li><strong>Use WebP para a web:</strong> converta suas imagens para WebP antes de subir em sites e blogs.</li>
          <li><strong>Remova metadados EXIF:</strong> fotos de celular carregam dados de GPS, camera e configuracoes que podem adicionar 50KB+ ao arquivo. Remova-os se nao precisar.</li>
          <li><strong>Compare antes e depois:</strong> sempre verifique visualmente o resultado. Se a qualidade caiu demais, aumente um pouco o slider.</li>
        </ol>

        <h2>Como comprimir imagem online gratis</h2>
        <p>Voce pode usar o <Link href="/comprimir" className="text-primary-600 font-medium">compressor de imagem do ImagemFacil</Link> diretamente no navegador. O processo e simples:</p>
        <ol>
          <li>Acesse a ferramenta de <Link href="/comprimir">comprimir imagem</Link></li>
          <li>Arraste sua foto ou clique para selecionar</li>
          <li>Ajuste o slider de qualidade (recomendamos 75-85%)</li>
          <li>Clique em Comprimir</li>
          <li>Baixe a imagem otimizada</li>
        </ol>
        <p>Tudo acontece no seu navegador. Sua imagem nao e enviada para nenhum servidor, garantindo privacidade total.</p>

        <h2>Tabela de referencia rapida</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr><th>Formato</th><th>Melhor para</th><th>Transparencia</th><th>Tamanho</th></tr>
            </thead>
            <tbody>
              <tr><td>JPG</td><td>Fotos, imagens complexas</td><td>Nao</td><td>Pequeno</td></tr>
              <tr><td>PNG</td><td>Logos, icones, texto</td><td>Sim</td><td>Medio/Grande</td></tr>
              <tr><td>WebP</td><td>Web (tudo)</td><td>Sim</td><td>Muito pequeno</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Ferramentas relacionadas</h2>
        <ul>
          <li><Link href="/comprimir">Comprimir Imagem Online</Link></li>
          <li><Link href="/conversor">Converter Formato de Imagem</Link></li>
          <li><Link href="/redimensionar">Redimensionar Imagem</Link></li>
        </ul>
      
        {/* Ferramentas relacionadas */}
        <div className="mt-8 p-6 bg-primary-50 rounded-xl border border-primary-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Explore outras ferramentas gratuitas</h3>
          <div className="flex flex-wrap gap-2">
            <a href="https://cores-facil.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              CoresFacil <span className="text-gray-400">- Ferramentas de cores</span>
            </a>
            <a href="https://pdf-rapido.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              PDFRapido <span className="text-gray-400">- Converter para PDF</span>
            </a>
            <a href="https://qr-facil-4qf.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              QRFacil <span className="text-gray-400">- Gerador de QR Code</span>
            </a>
          </div>
        </div>
      </article>

      <MultiAd slot="7043148278" className="mt-8" />
    </div>
  )
}
