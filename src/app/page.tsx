import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  { name: 'Conversor de Imagem', desc: 'Converta entre PNG, JPG, WebP e AVIF. Rapido e sem perda de qualidade.', href: '/conversor', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></svg>
  )},
  { name: 'Comprimir Imagem', desc: 'Reduza o tamanho do arquivo mantendo a qualidade. Ideal para email e web.', href: '/comprimir', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
  )},
  { name: 'Redimensionar Imagem', desc: 'Altere as dimensoes da imagem com ou sem manter a proporcao original.', href: '/redimensionar', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg>
  )},
  { name: 'Foto 3x4', desc: 'Gere fotos 3x4 para documentos com guias de posicionamento do rosto.', href: '/foto-3x4', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="12" cy="10" r="3" /><path d="M7 21v-1a5 5 0 0 1 10 0v1" /></svg>
  )},
  { name: 'Recortar Imagem', desc: 'Recorte suas imagens com proporcoes livres ou fixas (1:1, 4:3, 16:9).', href: '/recortar', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M6.13 1L6 16a2 2 0 0 0 2 2h15" /><path d="M1 6.13L16 6a2 2 0 0 1 2 2v15" /></svg>
  )},
  { name: 'Remover Fundo', desc: 'Remova o fundo de fotos automaticamente direto no navegador.', href: '/remover-fundo', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M8 12h8" /></svg>
  )},
]

const features = [
  { title: '100% Gratuito', desc: 'Todas as ferramentas sao gratis, sem limites de uso ou marcas d\'agua.', icon: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  )},
  { title: 'Sem Cadastro', desc: 'Use agora mesmo. Nao precisa criar conta nem fornecer email.', icon: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" /></svg>
  )},
  { title: 'Privacidade Total', desc: 'Processamento local no navegador. Suas imagens nunca saem do dispositivo.', icon: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
  )},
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

const faqItems = [
  { q: 'Como converter imagem PNG para JPG online?', a: 'Use o Conversor de Imagem. Faca upload do arquivo PNG, selecione JPG como formato de saida e clique em converter. O processamento e 100% local no seu navegador.' },
  { q: 'Como comprimir imagem sem perder qualidade?', a: 'Use o Compressor de Imagem. Ajuste o slider de qualidade (recomendamos 80-85%) e faca o download. Imagens JPG e WebP suportam compressao com perda controlada.' },
  { q: 'E seguro editar imagens online?', a: 'Sim. Todo processamento e feito localmente no seu navegador. Suas imagens nunca sao enviadas para servidores externos.' },
  { q: 'Qual o melhor formato de imagem para web?', a: 'WebP oferece o melhor equilibrio entre qualidade e tamanho. AVIF e ainda menor, mas tem menos suporte. JPG e ideal para fotos e PNG para imagens com transparencia.' },
]

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-white to-white py-20 md:py-28 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,63,94,0.06),transparent_50%)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 border border-rose-100 px-4 py-1.5 text-sm font-medium text-rose-700 mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            100% gratuito e sem cadastro
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
            Ferramentas de Imagem
            <br />
            <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">Online e Gratis</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Converta, comprima, redimensione e edite suas imagens direto no navegador. Sem cadastro, sem envio de dados, sem limites.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#ferramentas" className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-600 to-pink-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-rose-500/25 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-0.5 transition-all">
              Ver ferramentas
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </Link>
            <Link href="/conversor" className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 font-semibold px-8 py-3.5 rounded-xl shadow-sm hover:shadow-md hover:border-gray-300 hover:-translate-y-0.5 transition-all">
              Converter agora
            </Link>
          </div>
        </div>
      </section>

      {/* Features badges */}
      <section className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600">
                {f.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">{f.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <MultiAd slot="1982393284" />
      </div>

      {/* Tools Grid */}
      <section id="ferramentas" className="max-w-6xl mx-auto px-4 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Escolha uma ferramenta</h2>
          <p className="text-gray-600 max-w-xl mx-auto">Todas funcionam direto no navegador, sem instalar nada e sem envio de dados.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-xl hover:border-rose-100 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-rose-50 group-hover:bg-gradient-to-br group-hover:from-rose-500 group-hover:to-pink-600 flex items-center justify-center text-rose-600 group-hover:text-white transition-all duration-300 mb-4">
                {t.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-rose-600 transition-colors">{t.name}</h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">{t.desc}</p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-rose-600 group-hover:gap-2 transition-all">
                Usar ferramenta
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-16 md:py-20">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Sobre o ImagemFacil</h2>
          <div className="text-gray-600 space-y-4 leading-relaxed">
            <p>O ImagemFacil e um conjunto de ferramentas online gratuitas para edicao e manipulacao de imagens. Todas as ferramentas funcionam diretamente no seu navegador, sem necessidade de instalar programas ou criar conta. Seus arquivos nunca saem do seu dispositivo.</p>
            <p>Oferecemos conversao entre formatos populares como PNG, JPG, WebP e AVIF, compressao inteligente, redimensionamento, recorte com proporcoes pre-definidas, geracao de fotos 3x4 e remocao automatica de fundo.</p>
            <p>Ideal para profissionais que precisam otimizar imagens para sites, redes sociais e documentos. Funciona em qualquer dispositivo com navegador moderno.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-16 md:py-20">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Perguntas Frequentes</h2>
        <div className="space-y-4">
          {faqItems.map((faq) => (
            <details key={faq.q} className="group bg-white rounded-2xl border border-gray-100 shadow-sm">
              <summary className="flex items-center justify-between cursor-pointer p-6 text-gray-900 font-medium hover:text-rose-600 transition-colors">
                {faq.q}
                <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-6 pb-6 text-gray-600 leading-relaxed -mt-2">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 pb-20">
        <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl border border-rose-100 p-10 md:p-14 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">Pronto para comecar?</h2>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto">Escolha uma ferramenta e comece a editar suas imagens agora. Gratuito, sem cadastro, sem limites.</p>
          <Link href="#ferramentas" className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-600 to-pink-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-rose-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Ver ferramentas
          </Link>
        </div>
      </section>
    </>
  )
}
