import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politica de Privacidade | ImagemFacil',
  description: 'Politica de privacidade do ImagemFacil. Saiba como tratamos seus dados e imagens.',
  alternates: { canonical: 'https://imagemfacil.com.br/privacidade' },
}

export default function PrivacidadePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Politica de Privacidade</h1>
      <p className="text-sm text-gray-400 mb-6">Ultima atualizacao: 09 de dezembro de 2026</p>
      <div className="prose prose-gray max-w-none">
        <h2>1. Processamento de imagens</h2>
        <p>Todas as ferramentas do ImagemFacil processam suas imagens <strong>localmente no seu navegador</strong>. Nenhuma imagem e enviada para nossos servidores ou servidores de terceiros. As imagens existem apenas na memoria do seu navegador durante o uso e sao descartadas quando voce fecha a pagina.</p>

        <h2>2. Dados coletados</h2>
        <p>Nao coletamos dados pessoais como nome, e-mail ou telefone. Nao exigimos cadastro para usar nossas ferramentas. Os unicos dados coletados sao:</p>
        <ul>
          <li><strong>Dados de navegacao anonimos:</strong> paginas visitadas, tempo de permanencia e tipo de dispositivo, coletados pelo Google Analytics para fins estatisticos</li>
          <li><strong>Cookies de anuncios:</strong> o Google AdSense pode usar cookies para exibir anuncios relevantes. Voce pode gerenciar suas preferencias de anuncios em <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com</a></li>
        </ul>

        <h2>3. Cookies</h2>
        <p>Utilizamos cookies essenciais para o funcionamento do site e cookies de terceiros (Google Analytics e Google AdSense) para analise de trafego e exibicao de anuncios. Voce pode desativar cookies nas configuracoes do seu navegador.</p>

        <h2>4. Anuncios</h2>
        <p>O ImagemFacil exibe anuncios do Google AdSense para manter o servico gratuito. O Google pode usar cookies e dados de navegacao para personalizar anuncios. Consulte a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Politica de Privacidade do Google</a> para mais detalhes.</p>

        <h2>5. Seguranca</h2>
        <p>O site utiliza conexao HTTPS criptografada. Como nao armazenamos dados pessoais nem imagens em nossos servidores, o risco de vazamento de dados e minimo.</p>

        <h2>6. Direitos do usuario (LGPD)</h2>
        <p>Em conformidade com a Lei Geral de Protecao de Dados (LGPD), voce tem direito a:</p>
        <ul>
          <li>Saber quais dados coletamos (descrito nesta politica)</li>
          <li>Solicitar a exclusao de dados (entre em contato por e-mail)</li>
          <li>Revogar consentimento para cookies (nas configuracoes do navegador)</li>
        </ul>

        <h2>7. Contato</h2>
        <p>Para duvidas sobre esta politica, entre em contato: <strong>contato@itbooster.com.br</strong></p>

        <h2>8. Alteracoes</h2>
        <p>Esta politica pode ser atualizada periodicamente. A data da ultima atualizacao sera sempre exibida no topo da pagina.</p>
      </div>
    </div>
  )
}
