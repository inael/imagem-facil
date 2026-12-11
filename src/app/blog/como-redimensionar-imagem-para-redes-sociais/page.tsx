import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Como Redimensionar Imagem para Redes Sociais em 2026 | ImagemFacil',
  description: 'Tamanhos ideais de imagem para Instagram, Facebook, Twitter, LinkedIn e YouTube. Redimensione suas fotos online grátis.',
  keywords: ['tamanho imagem instagram', 'tamanho imagem facebook', 'redimensionar para redes sociais', 'tamanho foto youtube'],
  alternates: { canonical: 'https://imagemfacil.com.br/blog/como-redimensionar-imagem-para-redes-sociais' },
  openGraph: {
    title: 'Como Redimensionar Imagem para Redes Sociais em 2026',
    description: 'Guia com tamanhos ideais pra cada rede social.',
    url: 'https://imagemfacil.com.br/blog/como-redimensionar-imagem-para-redes-sociais',
    siteName: 'ImagemFacil',
    locale: 'pt_BR',
    type: 'article',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Como Redimensionar Imagem para Redes Sociais em 2026',
  description: 'Tamanhos ideais de imagem para cada rede social atualizado.',
  author: { '@type': 'Organization', name: 'IT Booster' },
  publisher: { '@type': 'Organization', name: 'ImagemFacil' },
  datePublished: '2026-12-09',
  url: 'https://imagemfacil.com.br/blog/como-redimensionar-imagem-para-redes-sociais',
}

export default function RedimensionarRedesArtigoPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="text-sm text-gray-400 mb-4">
        <Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '}
        <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '}
        <span className="text-gray-600">Redimensionar para Redes Sociais</span>
      </nav>

      <article className="prose prose-gray max-w-none">
        <h1>Como Redimensionar Imagem para Redes Sociais em 2026</h1>
        <p className="lead text-gray-500">Cada rede social tem tamanhos especificos para fotos de perfil, capa, posts e stories. Use os tamanhos corretos para suas imagens nunca ficarem cortadas ou pixeladas.</p>

        <MultiAd slot="1982393284" className="my-6" />

        <h2>Por que o tamanho da imagem importa?</h2>
        <p>Postar uma imagem no tamanho errado causa problemas visiveis: a foto fica cortada, esticada, com bordas pretas ou pixelada. Isso passa uma imagem amadora e reduz o engajamento. As redes sociais redimensionam automaticamente, mas o resultado quase sempre e pior do que se voce ajustar antes.</p>
        <p>Alem disso, imagens no tamanho correto carregam mais rapido e ocupam mais espaco no feed, aumentando a visibilidade do seu conteudo.</p>

        <h2>Tamanhos para Instagram</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr><th>Tipo</th><th>Tamanho (px)</th><th>Proporcao</th></tr>
            </thead>
            <tbody>
              <tr><td>Foto de perfil</td><td>320 x 320</td><td>1:1</td></tr>
              <tr><td>Post quadrado</td><td>1080 x 1080</td><td>1:1</td></tr>
              <tr><td>Post retrato</td><td>1080 x 1350</td><td>4:5</td></tr>
              <tr><td>Post paisagem</td><td>1080 x 566</td><td>1.91:1</td></tr>
              <tr><td>Stories / Reels</td><td>1080 x 1920</td><td>9:16</td></tr>
              <tr><td>Carrossel</td><td>1080 x 1080</td><td>1:1</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Dica:</strong> o formato retrato (1080x1350) ocupa mais espaco no feed e costuma ter melhor engajamento que o quadrado.</p>

        <h2>Tamanhos para Facebook</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr><th>Tipo</th><th>Tamanho (px)</th><th>Proporcao</th></tr>
            </thead>
            <tbody>
              <tr><td>Foto de perfil</td><td>176 x 176</td><td>1:1</td></tr>
              <tr><td>Capa (desktop)</td><td>820 x 312</td><td>2.63:1</td></tr>
              <tr><td>Capa (mobile)</td><td>640 x 360</td><td>16:9</td></tr>
              <tr><td>Post com imagem</td><td>1200 x 630</td><td>1.91:1</td></tr>
              <tr><td>Stories</td><td>1080 x 1920</td><td>9:16</td></tr>
              <tr><td>Evento</td><td>1920 x 1005</td><td>1.91:1</td></tr>
            </tbody>
          </table>
        </div>

        <MultiAd slot="7043148278" className="my-6" />

        <h2>Tamanhos para Twitter (X)</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr><th>Tipo</th><th>Tamanho (px)</th><th>Proporcao</th></tr>
            </thead>
            <tbody>
              <tr><td>Foto de perfil</td><td>400 x 400</td><td>1:1</td></tr>
              <tr><td>Header / Capa</td><td>1500 x 500</td><td>3:1</td></tr>
              <tr><td>Post com imagem</td><td>1600 x 900</td><td>16:9</td></tr>
              <tr><td>Imagem em card</td><td>800 x 418</td><td>1.91:1</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Tamanhos para LinkedIn</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr><th>Tipo</th><th>Tamanho (px)</th><th>Proporcao</th></tr>
            </thead>
            <tbody>
              <tr><td>Foto de perfil</td><td>400 x 400</td><td>1:1</td></tr>
              <tr><td>Capa pessoal</td><td>1584 x 396</td><td>4:1</td></tr>
              <tr><td>Capa de empresa</td><td>1128 x 191</td><td>5.9:1</td></tr>
              <tr><td>Post com imagem</td><td>1200 x 627</td><td>1.91:1</td></tr>
              <tr><td>Artigo</td><td>1200 x 644</td><td>1.86:1</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Tamanhos para YouTube</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr><th>Tipo</th><th>Tamanho (px)</th><th>Proporcao</th></tr>
            </thead>
            <tbody>
              <tr><td>Foto de perfil</td><td>800 x 800</td><td>1:1</td></tr>
              <tr><td>Banner do canal</td><td>2560 x 1440</td><td>16:9</td></tr>
              <tr><td>Thumbnail</td><td>1280 x 720</td><td>16:9</td></tr>
              <tr><td>Shorts</td><td>1080 x 1920</td><td>9:16</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Tamanhos para WhatsApp</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr><th>Tipo</th><th>Tamanho (px)</th><th>Proporcao</th></tr>
            </thead>
            <tbody>
              <tr><td>Foto de perfil</td><td>500 x 500</td><td>1:1</td></tr>
              <tr><td>Status</td><td>1080 x 1920</td><td>9:16</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Como redimensionar suas imagens</h2>
        <p>Use o <Link href="/redimensionar" className="text-primary-600 font-medium">redimensionador de imagem do ImagemFacil</Link> para ajustar suas fotos ao tamanho exato de cada rede social:</p>
        <ol>
          <li>Acesse o <Link href="/redimensionar">redimensionador</Link></li>
          <li>Carregue sua imagem</li>
          <li>Digite a largura e altura desejadas (use a tabela acima)</li>
          <li>Ative o cadeado para manter a proporcao, ou desative para esticar</li>
          <li>Clique em Redimensionar e baixe</li>
        </ol>
        <p>Se precisar recortar a imagem em uma proporcao especifica antes de redimensionar, use o <Link href="/recortar">recortador de imagem</Link> com as proporcoes pre-definidas (1:1, 4:3, 16:9, etc.).</p>

        <h2>Dicas gerais</h2>
        <ul>
          <li><strong>Sempre use a maior resolucao possivel:</strong> as redes sociais comprimem a imagem internamente, entao quanto melhor o original, melhor o resultado final.</li>
          <li><strong>Salve em JPG para fotos:</strong> menor tamanho com boa qualidade.</li>
          <li><strong>Salve em PNG para graficos:</strong> textos e logos ficam mais nitidos.</li>
          <li><strong>Teste no celular:</strong> a maioria das pessoas ve redes sociais no celular, entao sempre confira como a imagem aparece em tela pequena.</li>
        </ul>

        <h2>Ferramentas relacionadas</h2>
        <ul>
          <li><Link href="/redimensionar">Redimensionar Imagem</Link></li>
          <li><Link href="/recortar">Recortar Imagem</Link></li>
          <li><Link href="/comprimir">Comprimir Imagem</Link></li>
          <li><Link href="/conversor">Conversor de Imagem</Link></li>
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
