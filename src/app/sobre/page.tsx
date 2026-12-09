import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Sobre | ImagemFacil - Ferramentas de Imagem Online Gratis',
  description: 'Conheça o ImagemFacil: ferramentas gratuitas de edição de imagem que funcionam direto no navegador, sem upload para servidores.',
  alternates: { canonical: 'https://imagemfacil.com.br/sobre' },
}

export default function SobrePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Sobre o ImagemFacil</h1>
      <div className="prose prose-gray max-w-none">
        <p>O <strong>ImagemFacil</strong> e um conjunto de ferramentas gratuitas de edicao de imagem que funcionam diretamente no seu navegador. Nao precisa instalar nada, criar conta ou fazer upload para servidores externos.</p>

        <h2>Nossa missao</h2>
        <p>Oferecer ferramentas simples, rapidas e gratuitas para que qualquer pessoa possa editar imagens sem barreiras tecnicas. Acreditamos que edicao de imagem basica nao deveria exigir software caro ou conhecimento avancado.</p>

        <h2>Privacidade em primeiro lugar</h2>
        <p>Todas as nossas ferramentas processam suas imagens localmente, no seu proprio navegador. Suas fotos nunca sao enviadas para nossos servidores. Isso garante privacidade total e velocidade de processamento, independente da sua conexao com a internet.</p>

        <h2>Nossas ferramentas</h2>
        <ul>
          <li><Link href="/conversor">Conversor de Imagem</Link> - Converta entre PNG, JPG e WebP</li>
          <li><Link href="/comprimir">Comprimir Imagem</Link> - Reduza o tamanho sem perder qualidade</li>
          <li><Link href="/redimensionar">Redimensionar Imagem</Link> - Altere as dimensoes mantendo a proporcao</li>
          <li><Link href="/foto-3x4">Foto 3x4</Link> - Gere fotos para documentos</li>
          <li><Link href="/recortar">Recortar Imagem</Link> - Recorte com proporcoes pre-definidas</li>
          <li><Link href="/remover-fundo">Remover Fundo</Link> - Torne o fundo transparente</li>
        </ul>

        <h2>Quem somos</h2>
        <p>O ImagemFacil e desenvolvido pela <strong>IT Booster</strong>, uma empresa brasileira de tecnologia focada em criar ferramentas uteis e acessiveis. Mantemos o servico gratuito atraves de anuncios nao intrusivos.</p>

        <h2>Contato</h2>
        <p>Duvidas, sugestoes ou problemas? Entre em contato pelo e-mail <strong>contato@itbooster.com.br</strong>.</p>
      </div>
    </div>
  )
}
