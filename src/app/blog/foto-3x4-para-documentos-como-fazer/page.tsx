import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Foto 3x4 para Documentos: Como Fazer em Casa | ImagemFacil',
  description: 'Guia completo para tirar foto 3x4 em casa. Dicas de iluminação, fundo branco, enquadramento e como gerar no tamanho correto online grátis.',
  keywords: ['foto 3x4', 'foto documento', 'foto 3x4 online', 'fazer foto 3x4 em casa', 'foto para rg'],
  alternates: { canonical: 'https://imagemfacil.com.br/blog/foto-3x4-para-documentos-como-fazer' },
  openGraph: {
    title: 'Foto 3x4 para Documentos: Como Fazer em Casa',
    description: 'Aprenda a tirar foto 3x4 profissional em casa.',
    url: 'https://imagemfacil.com.br/blog/foto-3x4-para-documentos-como-fazer',
    siteName: 'ImagemFacil',
    locale: 'pt_BR',
    type: 'article',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Foto 3x4 para Documentos: Como Fazer em Casa',
  description: 'Guia completo para tirar foto 3x4 em casa com qualidade profissional.',
  author: { '@type': 'Organization', name: 'IT Booster' },
  publisher: { '@type': 'Organization', name: 'ImagemFacil' },
  datePublished: '2026-12-09',
  url: 'https://imagemfacil.com.br/blog/foto-3x4-para-documentos-como-fazer',
}

export default function Foto3x4ArtigoPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="text-sm text-gray-400 mb-4">
        <Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '}
        <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '}
        <span className="text-gray-600">Foto 3x4 para Documentos</span>
      </nav>

      <article className="prose prose-gray max-w-none">
        <h1>Foto 3x4 para Documentos: Como Fazer em Casa</h1>
        <p className="lead text-gray-500">Precisa de foto 3x4 para RG, CNH, passaporte ou concurso? Aprenda a tirar uma foto profissional usando apenas seu celular.</p>

        <MultiAd slot="1982393284" className="my-6" />

        <h2>O que e uma foto 3x4?</h2>
        <p>A foto 3x4 e o formato padrao exigido pela maioria dos documentos brasileiros. O nome vem das dimensoes: 3 centimetros de largura por 4 centimetros de altura. Em pixels, considerando 300 DPI (a resolucao padrao para impressao), isso equivale a 354 x 472 pixels.</p>
        <p>Esse formato e usado em RG, CPF, CNH, passaporte, carteira de trabalho, cracha, carteirinha de estudante, concursos publicos e processos seletivos.</p>

        <h2>Requisitos oficiais da foto 3x4</h2>
        <p>Embora cada orgao possa ter regras especificas, os requisitos mais comuns sao:</p>
        <ul>
          <li><strong>Fundo branco ou claro:</strong> a maioria dos documentos exige fundo branco uniforme, sem sombras</li>
          <li><strong>Rosto centralizado:</strong> o rosto deve ocupar cerca de 70% da foto, do topo da cabeca ate o inicio do peito</li>
          <li><strong>Expressao neutra:</strong> boca fechada, sem sorriso, olhos abertos olhando para a camera</li>
          <li><strong>Sem acessorios:</strong> sem oculos de sol, bone, chapeu ou qualquer cobertura (exceto por razoes religiosas)</li>
          <li><strong>Iluminacao uniforme:</strong> sem sombras no rosto ou no fundo</li>
          <li><strong>Foto recente:</strong> tirada nos ultimos 6 meses</li>
        </ul>

        <h2>Como tirar foto 3x4 em casa: passo a passo</h2>

        <h3>1. Prepare o ambiente</h3>
        <p>Escolha um local com boa iluminacao natural. Fique de frente para uma janela grande para que a luz ilumine seu rosto uniformemente. Evite luz direta do sol, que cria sombras duras. Se nao tiver janela adequada, use duas lampadas brancas (uma de cada lado) para simular iluminacao de estudio.</p>

        <h3>2. Prepare o fundo</h3>
        <p>Use uma parede branca lisa ou pendure um lencol branco sem rugas. Fique a pelo menos 50 cm da parede para evitar sombras. Se a parede nao for perfeitamente branca, nao se preocupe: voce pode usar o <Link href="/remover-fundo" className="text-primary-600 font-medium">removedor de fundo do ImagemFacil</Link> depois.</p>

        <h3>3. Posicione a camera</h3>
        <p>Coloque o celular na altura dos seus olhos, a cerca de 1 a 1,5 metros de distancia. Use um tripe ou apoie o celular em algo estavel. Ative o temporizador de 3 ou 5 segundos para evitar tremidas. Use a camera traseira (tem melhor qualidade) com o temporizador.</p>

        <h3>4. Enquadramento</h3>
        <p>Centralize seu rosto na foto. Deixe espaco acima da cabeca e abaixo do peito. A foto sera recortada depois, entao e melhor ter mais espaco do que menos. Olhe diretamente para a lente, mantenha os ombros retos e a expressao neutra.</p>

        <MultiAd slot="7043148278" className="my-6" />

        <h3>5. Tire varias fotos</h3>
        <p>Tire pelo menos 5 a 10 fotos com pequenas variacoes. Depois, escolha a melhor. Verifique se os olhos estao abertos, se nao ha sombras no rosto e se a iluminacao esta uniforme.</p>

        <h3>6. Gere a foto 3x4</h3>
        <p>Use o <Link href="/foto-3x4" className="text-primary-600 font-medium">gerador de foto 3x4 do ImagemFacil</Link> para recortar e ajustar sua foto no tamanho correto. A ferramenta mostra guias visuais para posicionar o rosto corretamente e gera a imagem em 354x472 pixels (300 DPI), pronta para impressao.</p>

        <h2>Dicas extras para uma foto perfeita</h2>
        <ul>
          <li><strong>Vista roupas escuras:</strong> camisas ou blusas escuras contrastam bem com o fundo branco</li>
          <li><strong>Arrume o cabelo:</strong> cabelo arrumado e rente ao rosto, sem cobrir os olhos ou orelhas</li>
          <li><strong>Evite maquiagem pesada:</strong> maquiagem leve e natural e permitida</li>
          <li><strong>Para bebes:</strong> deite o bebe sobre um lencol branco e fotografe de cima</li>
          <li><strong>Impressao:</strong> imprima em papel fotografico para melhor qualidade. Papelarias e farmacias oferecem impressao por R$1 a R$3</li>
        </ul>

        <h2>Onde imprimir foto 3x4?</h2>
        <p>Apos gerar sua foto 3x4 digital, voce pode imprimir em:</p>
        <ul>
          <li>Farmacias com servico de revelacao (Drogasil, Panvel, etc.)</li>
          <li>Papelarias e copiadoras</li>
          <li>Em casa, usando impressora com papel fotografico</li>
          <li>Servicos online de revelacao de fotos</li>
        </ul>

        <h2>Ferramentas relacionadas</h2>
        <ul>
          <li><Link href="/foto-3x4">Gerador de Foto 3x4</Link></li>
          <li><Link href="/remover-fundo">Remover Fundo de Imagem</Link></li>
          <li><Link href="/recortar">Recortar Imagem</Link></li>
        </ul>
      </article>

      <MultiAd slot="7043148278" className="mt-8" />
    </div>
  )
}
