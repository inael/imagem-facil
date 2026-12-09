'use client'

import { useState, useCallback } from 'react'
import ImageDropzone from '@/components/ImageDropzone'
import MultiAd from '@/components/MultiAd'

export default function RedimensionarPage() {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [fileName, setFileName] = useState('')
  const [width, setWidth] = useState(0)
  const [height, setHeight] = useState(0)
  const [keepRatio, setKeepRatio] = useState(true)
  const [ratio, setRatio] = useState(1)
  const [result, setResult] = useState<string | null>(null)

  const handleImage = useCallback((img: HTMLImageElement, file: File) => {
    setImage(img)
    setFileName(file.name.replace(/\.[^.]+$/, ''))
    setWidth(img.naturalWidth)
    setHeight(img.naturalHeight)
    setRatio(img.naturalWidth / img.naturalHeight)
    setResult(null)
  }, [])

  const updateWidth = (w: number) => {
    setWidth(w)
    if (keepRatio) setHeight(Math.round(w / ratio))
    setResult(null)
  }

  const updateHeight = (h: number) => {
    setHeight(h)
    if (keepRatio) setWidth(Math.round(h * ratio))
    setResult(null)
  }

  const resize = () => {
    if (!image) return
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')!
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(image, 0, 0, width, height)
    setResult(canvas.toDataURL('image/png'))
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Redimensionar Imagem Online Gratis</h1>
      <p className="text-gray-500 mb-6">Altere as dimensoes da imagem mantendo ou nao a proporcao. Sem cadastro.</p>

      {!image ? (
        <ImageDropzone onImageLoad={handleImage} />
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border p-6">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <img src={image.src} alt="Preview" className="max-h-48 rounded-lg" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-4">Original: {image.naturalWidth} x {image.naturalHeight} px</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Largura (px)</label>
                    <input type="number" value={width} onChange={(e) => updateWidth(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Altura (px)</label>
                    <input type="number" value={height} onChange={(e) => updateHeight(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm" />
                  </div>
                </div>
                <label className="flex items-center gap-2 mt-3 text-sm text-gray-600">
                  <input type="checkbox" checked={keepRatio} onChange={(e) => setKeepRatio(e.target.checked)} className="accent-primary-600" />
                  Manter proporcao
                </label>
                <div className="flex gap-2 mt-3 flex-wrap">
                  {[{ l: '50%', f: 0.5 }, { l: '75%', f: 0.75 }, { l: '150%', f: 1.5 }, { l: '200%', f: 2 }].map(({ l, f }) => (
                    <button key={l} onClick={() => { const w = Math.round(image.naturalWidth * f); setWidth(w); setHeight(Math.round(w / ratio)); setResult(null) }} className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-600">
                      {l}
                    </button>
                  ))}
                </div>
                <button onClick={resize} className="mt-4 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                  Redimensionar
                </button>
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-green-50 rounded-xl border border-green-200 p-6 text-center">
              <p className="text-green-700 font-medium mb-2">Redimensionamento concluido! ({width}x{height})</p>
              <a href={result} download={`${fileName}-${width}x${height}.png`} className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
                Baixar imagem
              </a>
            </div>
          )}

          <button onClick={() => { setImage(null); setResult(null) }} className="text-sm text-gray-500 hover:text-gray-700">&larr; Usar outra imagem</button>
        </div>
      )}

      <MultiAd slot="7043148278" className="mt-8" />

      <section className="mt-12 prose prose-gray max-w-none">
        <h2>Redimensionar imagens para diferentes usos</h2>
        <p>Redimensionar imagens e uma tarefa comum para adequar fotos a diferentes plataformas. O redimensionador do ImagemFacil permite alterar largura e altura com um clique, mantendo ou nao a proporcao original.</p>
        <p>Para redes sociais: Instagram post (1080x1080), story (1080x1920), capa Facebook (820x312). Para web, imagens menores carregam mais rapido e melhoram o SEO do site.</p>
        <h3>Veja tambem</h3>
        <ul>
          <li><a href="/recortar">Recortar Imagem</a></li>
          <li><a href="/comprimir">Comprimir Imagem</a></li>
        </ul>
      </section>
    </div>
  )
}
