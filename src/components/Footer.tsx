import Link from 'next/link'

const networkSites = [
  { name: 'SenhaSegura', url: 'https://senha.itbooster.com.br' },
  { name: 'AudioFacil', url: 'https://audio.itbooster.com.br' },
  { name: 'CalculaFacil', url: 'https://calcula.itbooster.com.br' },
  { name: 'ConverteFacil', url: 'https://converte.itbooster.com.br' },
  { name: 'CoresFacil', url: 'https://cores.itbooster.com.br' },
  { name: 'CurriculoFacil', url: 'https://curriculo.itbooster.com.br' },
  { name: 'DataFacil', url: 'https://data.itbooster.com.br' },
  { name: 'DescontoFacil', url: 'https://desconto.itbooster.com.br' },
  { name: 'GeradorFacil', url: 'https://gerador.itbooster.com.br' },
  { name: 'JogosFacil', url: 'https://jogos.itbooster.com.br' },
  { name: 'LegendaFacil', url: 'https://legenda.itbooster.com.br' },
  { name: 'MapaFacil', url: 'https://mapa.itbooster.com.br' },
  { name: 'NotaFacil', url: 'https://nota.itbooster.com.br' },
  { name: 'PDFRapido', url: 'https://pdf.itbooster.com.br' },
  { name: 'QRFacil', url: 'https://qr.itbooster.com.br' },
  { name: 'SaudeFacil', url: 'https://saude.itbooster.com.br' },
  { name: 'SorteioFacil', url: 'https://sorteio.itbooster.com.br' },
  { name: 'TextoFacil', url: 'https://texto.itbooster.com.br' },
  { name: 'TimerFacil', url: 'https://timer.itbooster.com.br' },
  { name: 'ValidaFacil', url: 'https://valida.itbooster.com.br' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
              <span className="text-lg font-bold text-gray-900">ImagemFacil</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">Ferramentas de imagem online gratis. Processamento 100% no navegador, sem envio de dados.</p>
          </div>

          {/* Ferramentas */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Ferramentas</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/conversor" className="text-gray-500 hover:text-gray-700 transition-colors">Conversor de Imagem</Link></li>
              <li><Link href="/comprimir" className="text-gray-500 hover:text-gray-700 transition-colors">Comprimir Imagem</Link></li>
              <li><Link href="/redimensionar" className="text-gray-500 hover:text-gray-700 transition-colors">Redimensionar Imagem</Link></li>
              <li><Link href="/foto-3x4" className="text-gray-500 hover:text-gray-700 transition-colors">Foto 3x4</Link></li>
              <li><Link href="/recortar" className="text-gray-500 hover:text-gray-700 transition-colors">Recortar Imagem</Link></li>
              <li><Link href="/remover-fundo" className="text-gray-500 hover:text-gray-700 transition-colors">Remover Fundo</Link></li>
            </ul>
          </div>

          {/* Institucional */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Institucional</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/blog" className="text-gray-500 hover:text-gray-700 transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="text-gray-500 hover:text-gray-700 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-gray-500 hover:text-gray-700 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-gray-500 hover:text-gray-700 transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>

          {/* Mais ferramentas */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Mais ferramentas</h3>
            <div className="flex flex-wrap gap-2">
              {networkSites.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener" className="bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors">{s.name}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} ImagemFacil. Todos os direitos reservados.</p>
          <p className="text-xs text-gray-400">Feito com carinho pela <a href="https://itbooster.com.br" target="_blank" rel="noopener" className="text-gray-500 hover:text-blue-600 transition-colors font-medium">IT Booster</a></p>
        </div>
      </div>
    </footer>
  )
}
