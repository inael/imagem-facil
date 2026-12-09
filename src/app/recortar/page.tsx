'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import ImageDropzone from '@/components/ImageDropzone'
import MultiAd from '@/components/MultiAd'

const presets = [
  { label: 'Livre', ratio: 0 },
  { label: '1:1', ratio: 1 },
  { label: '4:3', ratio: 4 / 3 },
  { label: '16:9', ratio: 16 / 9 },
  { label: '3:4', ratio: 3 / 4 },
  { label: '9:16', ratio: 9 / 16 },
]

export default function RecortarPage() {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [fileName, setFileName] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [cropRatio, setCropRatio] = useState(0)
  const [crop, setCrop] = useState({ x: 0, y: 0, w: 100, h: 100 })
  const [result, setResult] = useState<string | null>(null)
  const [displayScale, setDisplayScale] = useState(1)

  const handleImage = useCallback((img: HTMLImageElement, file: File) => {
    setImage(img)
    setFileName(file.name.replace(/\.[^.]+$/, ''))
    const maxDisplay = 500
    const ds = Math.min(1, maxDisplay / img.naturalWidth, maxDisplay / img.naturalHeight)
    setDisplayScale(ds)
    setCrop({ x: 0, y: 0, w: img.naturalWidth, h: img.naturalHeight })
    setResult(null)
  }, [])

  const updateRatio = (r: number) => {
    setCropRatio(r)
    if (!image || r === 0) return
    const iw = image.naturalWidth
    const ih = image.naturalHeight
    let cw = iw, ch = ih
    if (iw / ih > r) { cw = Math.round(ih * r) } else { ch = Math.round(iw / r) }
    setCrop({ x: Math.round((iw - cw) / 2), y: Math.round((ih - ch) / 2), w: cw, h: ch })
    setResult(null)
  }

  useEffect(() => {
    if (!image || !canvasRef.current) return
    const canvas = canvasRef.current
    const dw = image.naturalWidth * displayScale
    const dh = image.naturalHeight * displayScale
    canvas.width = dw
    canvas.height = dh
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(image, 0, 0, dw, dh)
    ctx.fillStyle = 'rgba(0,0,0,0.4)'
    ctx.fillRect(0, 0, dw, dh)
    const sx = crop.x * displayScale, sy = crop.y * displayScale
    const sw = crop.w * displayScale, sh = crop.h * displayScale
    ctx.clearRect(sx, sy, sw, sh)
    ctx.drawImage(image, crop.x, crop.y, crop.w, crop.h, sx, sy, sw, sh)
    ctx.strokeStyle = '#6366f1'
    ctx.lineWidth = 2
    ctx.strokeRect(sx, sy, sw, sh)
  }, [image, crop, displayScale])

  const doCrop = () => {
    if (!image) return
    const canvas = document.createElement('canvas')
    canvas.width = crop.w
    canvas.height = crop.h
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(image, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h)
    setResult(canvas.toDataURL('image/png'))
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Recortar Imagem Online Gratis</h1>
      <p className="text-gray-500 mb-6">Corte suas imagens com proporcoes livres ou pre-definidas. Sem cadastro.</p>

      {!image ? (
        <ImageDropzone onImageLoad={handleImage} />
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border p-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {presets.map((p) => (
                <button key={p.label} onClick={() => updateRatio(p.ratio)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${cropRatio === p.ratio ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {p.label}
                </button>
              ))}
            </div>
            <canvas ref={canvasRef} className="mx-auto rounded-lg cursor-crosshair" />
            <div className="grid grid-cols-4 gap-3 mt-4">
              <div>
                <label className="text-xs text-gray-500">X</label>
                <input type="number" value={crop.x} onChange={(e) => setCrop({ ...crop, x: +e.target.value })} className="w-full border rounded px-2 py-1 text-sm" />
              </div>
              <div>
                <label className="text-xs text-gray-500">Y</label>
                <input type="number" value={crop.y} onChange={(e) => setCrop({ ...crop, y: +e.target.value })} className="w-full border rounded px-2 py-1 text-sm" />
              </div>
              <div>
                <label className="text-xs text-gray-500">Largura</label>
                <input type="number" value={crop.w} onChange={(e) => setCrop({ ...crop, w: +e.target.value })} className="w-full border rounded px-2 py-1 text-sm" />
              </div>
              <div>
                <label className="text-xs text-gray-500">Altura</label>
                <input type="number" value={crop.h} onChange={(e) => setCrop({ ...crop, h: +e.target.value })} className="w-full border rounded px-2 py-1 text-sm" />
              </div>
            </div>
            <button onClick={doCrop} className="mt-4 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium">
              Recortar
            </button>
          </div>

          {result && (
            <div className="bg-green-50 rounded-xl border border-green-200 p-6 text-center">
              <p className="text-green-700 font-medium mb-3">Recorte concluido! ({crop.w}x{crop.h})</p>
              <a href={result} download={`${fileName}-recortada.png`} className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
                Baixar imagem recortada
              </a>
            </div>
          )}

          <button onClick={() => { setImage(null); setResult(null) }} className="text-sm text-gray-500 hover:text-gray-700">&larr; Usar outra imagem</button>
        </div>
      )}

      <MultiAd slot="7043148278" className="mt-8" />

      <section className="mt-12 prose prose-gray max-w-none">
        <h2>Recortar imagens para redes sociais e documentos</h2>
        <p>O recortador do ImagemFacil permite cortar imagens em proporcoes especificas ou livremente. Proporcoes comuns: 1:1 para Instagram e foto de perfil, 16:9 para capa do YouTube, 4:3 para apresentacoes, 9:16 para stories e Reels.</p>
        <p>Use os campos numericos para definir posicao e tamanho exatos do recorte quando precisar de precisao, ou arraste diretamente na imagem para um recorte visual.</p>
      </section>
    </div>
  )
}
