import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Converter PNG para JPG ou WebP: Qual Formato Escolher? | ImagemFacil',
  description: 'Entenda as diferenças entre PNG, JPG e WebP. Saiba quando usar cada formato e como converter imagens online grátis sem perder qualidade.',
  keywords: ['converter png para jpg', 'converter imagem', 'png vs jpg', 'webp', 'formato de imagem'],
  alternates: { canonical: 'https://imagemfacil.com.br/blog/converter-png-para-jpg-ou-webp' },
  openGraph: {
    title: 'Converter PNG para JPG ou WebP: Qual Formato Escolher?',
    description: 'Guia completo sobre formatos de imagem e conversao online.',
    url: 'https://imagemfacil.com.br/blog/converter-png-para-jpg-ou-webp',
    siteName: 'ImagemFacil',
    locale: 'pt_BR',
    type: 'article',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Converter PNG para JPG ou WebP: Qual Formato Escolher?',
  description: 'Entenda as diferenças entre formatos de imagem e saiba como converter.',
  author: { '@type': 'Organization', name: 'IT Booster' },
  publisher: { '@type': 'Organization', name: 'ImagemFacil' },
  datePublished: '2026-12-09',
  url: 'https://imagemfacil.com.br/blog/converter-png-para-jpg-ou-webp',
}

export default function ConverterArtigoPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="text-sm text-gray-400 mb-4">
        <Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '}
        <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '}
        <span className="text-gray-600">Converter PNG para JPG ou WebP</span>
      </nav>

      <article className="prose prose-gray max-w-none">
        <h1>Converter PNG para JPG ou WebP: Qual Formato Escolher?</h1>
        <p className="lead text-gray-500">Cada formato de imagem tem vantagens e desvantagens. Entenda quando usar cada um e como converter entre eles.</p>

        <MultiAd slot="1982393284" className="my-6" />

        <h2>Os tres principais formatos de imagem</h2>

        <h3>JPEG (JPG)</h3>
        <p>Criado em 1992 pelo Joint Photographic Experts Group, o JPEG e o formato mais usado no mundo. Ele usa compressao com perda, o que significa que descarta dados para reduzir o tamanho do arquivo. Para fotografias, essa perda e quase invisivel ao olho humano, tornando-o ideal para fotos, banners e imagens com muitas cores e gradientes.</p>
        <p><strong>Vantagens:</strong> arquivos pequenos, compatibilidade universal, otimo para fotos. <strong>Desvantagens:</strong> nao suporta transparencia, perde qualidade a cada salvamento, ruim para texto e logos.</p>

        <h3>PNG</h3>
        <p>O Portable Network Graphics foi criado em 1996 como alternativa ao GIF. Usa compressao sem perda, preservando cada pixel da imagem original. Suporta transparencia (canal alfa), o que o torna indispensavel para logos, icones, graficos com texto e qualquer imagem que precise de fundo transparente.</p>
        <p><strong>Vantagens:</strong> sem perda de qualidade, suporta transparencia, otimo para texto e logos. <strong>Desvantagens:</strong> arquivos grandes para fotos, nao ideal para imagens complexas com milhoes de cores.</p>

        <h3>WebP</h3>
        <p>Desenvolvido pelo Google em 2010, o WebP combina as melhores caracteristicas do JPG e PNG. Suporta compressao com e sem perda, transparencia e ate animacao. Arquivos WebP sao 25% a 35% menores que JPG/PNG equivalentes com qualidade similar.</p>
        <p><strong>Vantagens:</strong> menor tamanho, suporta transparencia e animacao, qualidade excelente. <strong>Desvantagens:</strong> compatibilidade com softwares antigos pode ser limitada (navegadores modernos suportam desde 2020).</p>

        <MultiAd slot="7043148278" className="my-6" />

        <h2>Quando converter e para qual formato</h2>

        <h3>Converta para JPG quando:</h3>
        <ul>
          <li>A imagem e uma foto ou ilustracao complexa sem transparencia</li>
          <li>Precisa enviar por e-mail ou WhatsApp (maior compatibilidade)</li>
          <li>O site ou plataforma nao aceita WebP ou PNG</li>
          <li>Quer reduzir drasticamente o tamanho de um PNG pesado que e foto</li>
        </ul>

        <h3>Converta para PNG quando:</h3>
        <ul>
          <li>Precisa de fundo transparente (logos, adesivos, recortes)</li>
          <li>A imagem tem texto, diagramas ou graficos vetorizados</li>
          <li>Precisa de qualidade perfeita sem perda nenhuma</li>
          <li>Vai editar a imagem varias vezes (cada salvamento em JPG perde qualidade)</li>
        </ul>

        <h3>Converta para WebP quando:</h3>
        <ul>
          <li>A imagem sera usada em sites ou blogs (melhor performance)</li>
          <li>Quer o menor arquivo possivel com boa qualidade</li>
          <li>Precisa de transparencia com arquivo menor que PNG</li>
          <li>Esta otimizando a velocidade de carregamento do seu site</li>
        </ul>

        <h2>Comparacao de tamanhos</h2>
        <p>Para uma foto tipica de 1920x1080 pixels:</p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr><th>Formato</th><th>Tamanho medio</th><th>Qualidade</th><th>Transparencia</th></tr>
            </thead>
            <tbody>
              <tr><td>PNG</td><td>~5 MB</td><td>Perfeita</td><td>Sim</td></tr>
              <tr><td>JPG (85%)</td><td>~400 KB</td><td>Muito boa</td><td>Nao</td></tr>
              <tr><td>WebP (85%)</td><td>~280 KB</td><td>Muito boa</td><td>Sim</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Como converter imagens online gratis</h2>
        <p>O <Link href="/conversor" className="text-primary-600 font-medium">conversor de imagem do ImagemFacil</Link> permite converter entre PNG, JPG e WebP em segundos, diretamente no navegador:</p>
        <ol>
          <li>Acesse o <Link href="/conversor">conversor de imagem</Link></li>
          <li>Arraste sua imagem ou clique para selecionar</li>
          <li>Escolha o formato de saida (JPG, PNG ou WebP)</li>
          <li>Ajuste a qualidade se necessario</li>
          <li>Clique em Converter e baixe o resultado</li>
        </ol>
        <p>A conversao acontece inteiramente no seu navegador. Nenhuma imagem e enviada para servidores externos.</p>

        <h2>Ferramentas relacionadas</h2>
        <ul>
          <li><Link href="/conversor">Conversor de Imagem Online</Link></li>
          <li><Link href="/comprimir">Comprimir Imagem</Link></li>
          <li><Link href="/redimensionar">Redimensionar Imagem</Link></li>
        </ul>
      </article>

      <MultiAd slot="7043148278" className="mt-8" />
    </div>
  )
}
