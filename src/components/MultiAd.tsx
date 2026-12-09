'use client'

import { useEffect, useRef } from 'react'

interface MultiAdProps {
  slot?: string
  format?: string
  className?: string
}

declare global {
  interface Window { adsbygoogle: Record<string, unknown>[] }
}

export default function MultiAd({ slot = '1982393284', format = 'auto', className = '' }: MultiAdProps) {
  const adRef = useRef<HTMLDivElement>(null)
  const pushed = useRef(false)

  useEffect(() => {
    if (pushed.current) return
    try {
      const adScript = document.querySelector('script[src*="pagead2.googlesyndication.com"]')
      if (!adScript) {
        const s = document.createElement('script')
        s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411'
        s.crossOrigin = 'anonymous'
        s.async = true
        document.head.appendChild(s)
      }
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      pushed.current = true
    } catch {}
  }, [])

  return (
    <div className={`my-6 text-center ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-6549371812887411"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
