import Link from 'next/link'
import type { Metadata } from 'next'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Blog | ImagemFacil - Dicas de Edição de Imagem',
  description: 'Aprenda a comprimir, converter, redimensionar e editar imagens online. Dicas práticas para fotos 3x4, remoção de fundo e muito mais.',
  keywords: ['edição de imagem', 'dicas de imagem', 'comprimir foto', 'converter imagem', 'foto 3x4'],
  alternates: { canonical: 'https://imagemfacil.com.br/blog' },
  openGraph: {
    title: 'Blog | ImagemFacil',
    description: 'Dicas práticas de edição de imagem online grátis.',
    url: 'https://imagemfacil.com.br/blog',
    siteName: 'ImagemFacil',
    locale: 'pt_BR',
    type: 'website',
  },
}

const posts = [
  {
    slug: 'como-comprimir-imagem-sem-perder-qualidade',
    title: 'Como Comprimir Imagem Sem Perder Qualidade',
    excerpt: 'Aprenda técnicas para reduzir o tamanho de fotos mantendo a qualidade visual. Descubra quando usar JPG, PNG ou WebP.',
    date: '09/12/2026',
  },
  {
    slug: 'foto-3x4-para-documentos-como-fazer',
    title: 'Foto 3x4 para Documentos: Como Fazer em Casa',
    excerpt: 'Guia completo para tirar foto 3x4 em casa com qualidade profissional. Dicas de iluminação, fundo e enquadramento.',
    date: '09/12/2026',
  },
  {
    slug: 'converter-png-para-jpg-ou-webp',
    title: 'Converter PNG para JPG ou WebP: Qual Formato Escolher?',
    excerpt: 'Entenda as diferenças entre PNG, JPG e WebP e saiba quando usar cada formato de imagem.',
    date: '09/12/2026',
  },
  {
    slug: 'como-remover-fundo-de-foto-online',
    title: 'Como Remover Fundo de Foto Online Grátis',
    excerpt: 'Técnicas e dicas para remover o fundo de imagens de forma rápida e sem instalar nada.',
    date: '09/12/2026',
  },
  {
    slug: 'como-redimensionar-imagem-para-redes-sociais',
    title: 'Como Redimensionar Imagem para Redes Sociais',
    excerpt: 'Tamanhos ideais de imagem para Instagram, Facebook, Twitter, LinkedIn e YouTube em 2026.',
    date: '09/12/2026',
  },
]

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Blog ImagemFacil</h1>
      <p className="text-gray-500 mb-8">Dicas e tutoriais sobre edição de imagem online.</p>

      <MultiAd slot="1982393284" className="mb-8" />

      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="block bg-white border rounded-xl p-6 hover:shadow-lg transition-shadow group">
            <p className="text-xs text-gray-400 mb-2">{post.date}</p>
            <h2 className="text-lg font-semibold text-gray-800 group-hover:text-primary-600 transition-colors mb-2">{post.title}</h2>
            <p className="text-sm text-gray-500">{post.excerpt}</p>
          </Link>
        ))}
      </div>

      <MultiAd slot="7043148278" className="mt-8" />
    </div>
  )
}
