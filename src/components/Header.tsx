'use client'

import Link from 'next/link'
import { useState } from 'react'

const tools = [
  { name: 'Conversor', href: '/conversor' },
  { name: 'Comprimir', href: '/comprimir' },
  { name: 'Redimensionar', href: '/redimensionar' },
  { name: 'Foto 3x4', href: '/foto-3x4' },
  { name: 'Recortar', href: '/recortar' },
  { name: 'Remover Fundo', href: '/remover-fundo' },
  { name: 'Blog', href: '/blog' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 glass-header border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">ImagemFacil</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {tools.map((t) => (
              <Link key={t.href} href={t.href} className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 rounded-lg transition-colors">
                {t.name}
              </Link>
            ))}
            <Link href="/conversor" className="ml-2 inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm shadow-blue-500/20 hover:shadow-md hover:-translate-y-0.5 transition-all">
              Converter agora
            </Link>
          </nav>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-colors" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {open && (
          <nav className="md:hidden pb-4 space-y-1 border-t border-gray-100 pt-3">
            {tools.map((t) => (
              <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
                {t.name}
              </Link>
            ))}
            <Link href="/conversor" onClick={() => setOpen(false)} className="block mx-3 mt-2 text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg">
              Converter agora
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
