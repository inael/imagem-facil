import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  { name: 'Conversor de Imagem', desc: 'Converta entre PNG, JPG, WebP e AVIF. Rapido e sem perda de qualidade.', href: '/conversor', icon: '🔄' },
  { name: 'Comprimir Imagem', desc: 'Reduza o tamanho do arquivo mantendo a qualidade. Ideal para email e web.', href: '/comprimir', icon: '📦' },
  { name: 'Redimensionar Imagem', desc: 'Altere as dimensoes da imagem com ou sem manter a proporcao original.', href: '/redimensionar', icon: '📐' },
  { name: 'Foto 3x4', desc: 'Gere fotos 3x4 para documentos com guias de posicionamento do rosto.', href: '/foto-3x4', icon: '🪪' },
  { name: 'Recortar Imagem', desc: 'Recorte suas imagens com proporcoes livres ou fixas (1:1, 4:3, 16:9).', href: '/recortar', icon: '✂️' },
  { name: 'Remover Fundo', desc: 'Remova o fundo de fotos automaticamente direto no navegador.', href: '/remover-fundo', icon: '🎭' },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Como converter imagem PNG para JPG online?', acceptedAnswer: { '@type': 'Answer', text: 'Use o Conversor de Imagem do ImagemFacil. Faca upload do arquivo PNG, selecione JPG como formato de saida e clique em converter. O processamento e feito no seu navegador, sem enviar dados para servidores.' } },
    { '@type': 'Question', name: 'Como comprimir imagem sem perder qualidade?', acceptedAnswer: { '@type': 'Answer', text: 'Use o Compressor de Imagem. Ajuste o slider de qualidade (recomendamos 80-85% para melhor equilibrio) e faca o download. Imagens JPG e WebP suportam compressao com perda controlada.' } },
    { '@type': 'Question', name: 'Como fazer foto 3x4 no celular?', acceptedAnswer: { '@type': 'Answer', text: 'Acesse o ImagemFacil pelo celular, va em Foto 3x4, faca upload de uma foto com fundo claro. As guias visuais ajudam a posicionar o rosto corretamente. Baixe a foto em 354x472 pixels (3x4cm a 300dpi).' } },
    { '@type': 'Question', name: 'E seguro editar imagens online?', acceptedAnswer: { '@type': 'Answer', text: 'Sim. No ImagemFacil, todo processamento e feito localmente no seu navegador. Suas imagens nunca sao enviadas para servidores externos. Apos fechar a pagina, nada fica armazenado.' } },
    { '@type': 'Question', name: 'Qual o melhor formato de imagem para web?', acceptedAnswer: { '@type': 'Answer', text: 'WebP oferece o melhor equilibrio entre qualidade e tamanho para web. AVIF e ainda menor, mas tem menos suporte. JPG e ideal para fotos e PNG para imagens com transparencia.' } },
  ],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">Ferramentas de Imagem Online e Gratis</h1>
          <p className="text-lg text-primary-100 max-w-2xl mx-auto">Converta, comprima, redimensione e edite suas imagens direto no navegador. Sem cadastro, sem envio de dados.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Escolha uma ferramenta</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-primary-200 transition-all group">
              <span className="text-3xl mb-3 block">{t.icon}</span>
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-primary-600 transition-colors">{t.name}</h3>
              <p className="text-sm text-gray-500 mt-2">{t.desc}</p>
              <span className="inline-block mt-3 text-sm text-primary-600 font-medium">Usar ferramenta &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd slot="1982393284" />

      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Sobre o ImagemFacil</h2>
        <div className="prose prose-gray max-w-none text-gray-600 space-y-4">
          <p>O ImagemFacil e um conjunto de ferramentas online gratuitas para edicao e manipulacao de imagens. Todas as ferramentas funcionam diretamente no seu navegador, sem necessidade de instalar programas ou criar conta. Seus arquivos nunca saem do seu dispositivo.</p>
          <p>Oferecemos conversao entre formatos populares como PNG, JPG, WebP e AVIF, compressao inteligente que reduz o tamanho sem comprometer a qualidade visivel, redimensionamento com proporcao mantida, recorte com proporcoes pre-definidas, geracao de fotos 3x4 para documentos e remocao automatica de fundo.</p>
          <p>Ideal para profissionais que precisam otimizar imagens para sites, redes sociais e documentos, ou para qualquer pessoa que queira editar fotos rapidamente sem precisar de software pesado como Photoshop. Funciona em qualquer dispositivo com navegador moderno, incluindo celular e tablet.</p>
        </div>
      </section>
    </>
  )
}
