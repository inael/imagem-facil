import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Termos de Uso | ImagemFacil',
  description: 'Termos de uso do ImagemFacil. Condicoes para uso das ferramentas de edicao de imagem online.',
  alternates: { canonical: 'https://imagemfacil.com.br/termos' },
}

export default function TermosPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Termos de Uso</h1>
      <p className="text-sm text-gray-400 mb-6">Ultima atualizacao: 09 de dezembro de 2026</p>
      <div className="prose prose-gray max-w-none">
        <h2>1. Aceitacao dos termos</h2>
        <p>Ao acessar e usar o ImagemFacil (imagemfacil.com.br), voce concorda com estes termos de uso. Se nao concordar, nao utilize o servico.</p>

        <h2>2. Descricao do servico</h2>
        <p>O ImagemFacil oferece ferramentas gratuitas de edicao de imagem que funcionam no navegador do usuario. As ferramentas incluem conversao de formato, compressao, redimensionamento, recorte, geracao de foto 3x4 e remocao de fundo.</p>

        <h2>3. Uso permitido</h2>
        <p>Voce pode usar o ImagemFacil para fins pessoais e comerciais. Voce e responsavel pelas imagens que processa e pelo uso que faz dos resultados. Nao utilize o servico para processar conteudo ilegal, difamatorio ou que viole direitos de terceiros.</p>

        <h2>4. Processamento local</h2>
        <p>Todas as imagens sao processadas localmente no seu navegador. O ImagemFacil nao tem acesso, nao armazena e nao transmite suas imagens. Voce e responsavel por salvar os resultados antes de fechar a pagina.</p>

        <h2>5. Disponibilidade</h2>
        <p>O servico e oferecido "como esta", sem garantias de disponibilidade ininterrupta. Podemos realizar manutencoes, atualizacoes ou descontinuar ferramentas a qualquer momento.</p>

        <h2>6. Propriedade intelectual</h2>
        <p>O codigo, design e conteudo do ImagemFacil sao propriedade da IT Booster. As imagens que voce processa continuam sendo suas; nao reivindicamos nenhum direito sobre elas.</p>

        <h2>7. Limitacao de responsabilidade</h2>
        <p>O ImagemFacil nao se responsabiliza por perda de dados, resultados insatisfatorios ou qualquer dano decorrente do uso do servico. Use as ferramentas por sua conta e risco.</p>

        <h2>8. Anuncios</h2>
        <p>O servico e mantido por anuncios do Google AdSense. Ao usar o site, voce concorda com a exibicao de anuncios. Nao use bloqueadores de anuncios se desejar apoiar a continuidade do servico.</p>

        <h2>9. Alteracoes</h2>
        <p>Estes termos podem ser alterados a qualquer momento. O uso continuado do servico apos alteracoes constitui aceitacao dos novos termos.</p>

        <h2>10. Contato</h2>
        <p>Duvidas sobre estes termos: <strong>contato@itbooster.com.br</strong></p>

        <h2>11. Foro</h2>
        <p>Fica eleito o foro da comarca de residencia do usuario para resolver quaisquer controversias decorrentes destes termos.</p>
      </div>
    </div>
  )
}
