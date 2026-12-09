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
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🖼️</span>
            <span className="text-xl font-bold text-primary-600">ImagemFacil</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {tools.map((t) => (
              <Link key={t.href} href={t.href} className="px-3 py-2 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                {t.name}
              </Link>
            ))}
          </nav>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-600" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {open && (
          <nav className="md:hidden pb-4 space-y-1">
            {tools.map((t) => (
              <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                {t.name}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
