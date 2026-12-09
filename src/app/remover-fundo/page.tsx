'use client'

import { useState, useCallback } from 'react'
import ImageDropzone from '@/components/ImageDropzone'
import MultiAd from '@/components/MultiAd'

export default function RemoverFundoPage() {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [fileName, setFileName] = useState('')
  const [tolerance, setTolerance] = useState(30)
  const [bgColor, setBgColor] = useState('#ffffff')
  const [result, setResult] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)

  const handleImage = useCallback((img: HTMLImageElement, file: File) => {
    setImage(img)
    setFileName(file.name.replace(/\.[^.]+$/, ''))
    setResult(null)
  }, [])

  const removeBg = () => {
    if (!image) return
    setProcessing(true)
    setTimeout(() => {
      const canvas = document.createElement('canvas')
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(image, 0, 0)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data

      const samplePixels: number[][] = []
      const corners = [
        [0, 0], [canvas.width - 1, 0],
        [0, canvas.height - 1], [canvas.width - 1, canvas.height - 1],
      ]
      for (const [sx, sy] of corners) {
        for (let dx = 0; dx < 5; dx++) {
          for (let dy = 0; dy < 5; dy++) {
            const px = Math.min(sx + dx, canvas.width - 1)
            const py = Math.min(sy + dy, canvas.height - 1)
            const i = (py * canvas.width + px) * 4
            samplePixels.push([data[i], data[i + 1], data[i + 2]])
          }
        }
      }

      const avgR = samplePixels.reduce((s, p) => s + p[0], 0) / samplePixels.length
      const avgG = samplePixels.reduce((s, p) => s + p[1], 0) / samplePixels.length
      const avgB = samplePixels.reduce((s, p) => s + p[2], 0) / samplePixels.length

      const tol = tolerance * 2.55

      for (let i = 0; i < data.length; i += 4) {
        const dr = Math.abs(data[i] - avgR)
        const dg = Math.abs(data[i + 1] - avgG)
        const db = Math.abs(data[i + 2] - avgB)
        if (dr < tol && dg < tol && db < tol) {
          data[i + 3] = 0
        }
      }

      ctx.putImageData(imageData, 0, 0)
      setResult(canvas.toDataURL('image/png'))
      setProcessing(false)
    }, 100)
  }

  const addBgColor = () => {
    if (!result || !image) return
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle = bgColor
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0)
      setResult(canvas.toDataURL('image/png'))
    }
    img.src = result
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Remover Fundo de Imagem Online Gratis</h1>
      <p className="text-gray-500 mb-6">Remova o fundo de fotos automaticamente. Funciona melhor com fundos uniformes.</p>

      {!image ? (
        <ImageDropzone onImageLoad={handleImage} />
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border p-6">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <p className="text-xs text-gray-400 mb-1">Original</p>
                <img src={image.src} alt="Original" className="max-h-48 rounded-lg" />
              </div>
              <div className="flex-1">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tolerancia: {tolerance}%</label>
                  <input type="range" min="5" max="80" value={tolerance} onChange={(e) => { setTolerance(Number(e.target.value)); setResult(null) }} className="w-full accent-primary-600" />
                  <p className="text-xs text-gray-400 mt-1">Maior tolerancia = remove mais do fundo</p>
                </div>
                <button onClick={removeBg} disabled={processing} className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium disabled:opacity-50">
                  {processing ? 'Processando...' : 'Remover Fundo'}
                </button>
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-green-50 rounded-xl border border-green-200 p-6">
              <p className="text-green-700 font-medium mb-3 text-center">Fundo removido!</p>
              <div className="flex justify-center mb-4">
                <div className="bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZTVlN2ViIi8+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNlNWU3ZWIiLz48L3N2Zz4=')] rounded-lg p-2">
                  <img src={result} alt="Sem fundo" className="max-h-48 rounded" />
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 mb-4">
                <label className="text-sm text-gray-600">Cor de fundo:</label>
                <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer" />
                <button onClick={addBgColor} className="text-sm bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300">Aplicar cor</button>
              </div>
              <div className="text-center">
                <a href={result} download={`${fileName}-sem-fundo.png`} className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Baixar PNG (transparente)
                </a>
              </div>
            </div>
          )}

          <button onClick={() => { setImage(null); setResult(null) }} className="text-sm text-gray-500 hover:text-gray-700">&larr; Usar outra imagem</button>
        </div>
      )}

      <MultiAd slot="7043148278" className="mt-8" />

      <section className="mt-12 prose prose-gray max-w-none">
        <h2>Como remover fundo de imagem online</h2>
        <p>O removedor de fundo do ImagemFacil detecta a cor predominante nos cantos da imagem e remove pixels similares, tornando-os transparentes. Funciona melhor com fotos tiradas em fundo branco, verde ou qualquer cor uniforme.</p>
        <p>Ajuste a tolerancia para controlar quanta variacao de cor e considerada como "fundo". Valores mais altos removem mais, mas podem afetar partes do objeto principal. Depois de remover, voce pode adicionar uma cor solida como fundo.</p>
        <h3>Veja tambem</h3>
        <ul>
          <li><a href="/foto-3x4">Foto 3x4</a> - Gere fotos para documentos</li>
          <li><a href="/recortar">Recortar Imagem</a></li>
        </ul>
      </section>
    </div>
  )
}
