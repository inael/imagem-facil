'use client'

import { useState, useCallback } from 'react'
import ImageDropzone from '@/components/ImageDropzone'
import MultiAd from '@/components/MultiAd'

export default function ComprimirPage() {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [fileName, setFileName] = useState('')
  const [quality, setQuality] = useState(80)
  const [originalSize, setOriginalSize] = useState(0)
  const [result, setResult] = useState<{ url: string; size: number } | null>(null)

  const handleImage = useCallback((img: HTMLImageElement, file: File) => {
    setImage(img)
    setFileName(file.name.replace(/\.[^.]+$/, ''))
    setOriginalSize(file.size)
    setResult(null)
  }, [])

  const compress = () => {
    if (!image) return
    const canvas = document.createElement('canvas')
    canvas.width = image.naturalWidth
    canvas.height = image.naturalHeight
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(image, 0, 0)
    canvas.toBlob((blob) => {
      if (!blob) return
      setResult({ url: URL.createObjectURL(blob), size: blob.size })
    }, 'image/jpeg', quality / 100)
  }

  const reduction = result ? Math.round((1 - result.size / originalSize) * 100) : 0

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Comprimir Imagem Online Gratis</h1>
      <p className="text-gray-500 mb-6">Reduza o tamanho das suas imagens mantendo a qualidade. Sem cadastro.</p>

      {!image ? (
        <ImageDropzone onImageLoad={handleImage} />
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border p-6">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <img src={image.src} alt="Preview" className="max-h-48 rounded-lg" />
              <div className="flex-1 w-full">
                <p className="text-sm text-gray-500">Original: {(originalSize / 1024).toFixed(1)} KB ({image.naturalWidth}x{image.naturalHeight})</p>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Qualidade: {quality}%</label>
                  <input type="range" min="10" max="100" value={quality} onChange={(e) => { setQuality(Number(e.target.value)); setResult(null) }} className="w-full accent-primary-600" />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>Menor arquivo</span>
                    <span>Maior qualidade</span>
                  </div>
                </div>
                <button onClick={compress} className="mt-4 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                  Comprimir
                </button>
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-green-50 rounded-xl border border-green-200 p-6 text-center">
              <p className="text-green-700 font-medium mb-1">Compressao concluida!</p>
              <p className="text-sm text-green-600 mb-1">De {(originalSize / 1024).toFixed(1)} KB para {(result.size / 1024).toFixed(1)} KB</p>
              <p className="text-2xl font-bold text-green-700 mb-4">-{reduction}%</p>
              <a href={result.url} download={`${fileName}-comprimida.jpg`} className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
                Baixar imagem comprimida
              </a>
            </div>
          )}

          <button onClick={() => { setImage(null); setResult(null) }} className="text-sm text-gray-500 hover:text-gray-700">&larr; Usar outra imagem</button>
        </div>
      )}

      <MultiAd slot="7043148278" className="mt-8" />

      <section className="mt-12 prose prose-gray max-w-none">
        <h2>Como comprimir imagens sem perder qualidade</h2>
        <p>A compressao de imagens e essencial para sites rapidos, emails leves e economia de espaco. O compressor do ImagemFacil usa a tecnologia nativa do navegador para reduzir o tamanho do arquivo JPG ajustando o nivel de qualidade.</p>
        <p>A qualidade de 80% geralmente oferece o melhor equilibrio: reducao significativa no tamanho do arquivo com diferenca visual imperceptivel. Para fotos de redes sociais, 70% ja e suficiente. Para impressao, mantenha acima de 90%.</p>
        <h3>Veja tambem</h3>
        <ul>
          <li><a href="/conversor">Conversor de Imagem</a> - Mude o formato para WebP (menor)</li>
          <li><a href="/redimensionar">Redimensionar</a> - Reduza as dimensoes para diminuir ainda mais</li>
        </ul>
      </section>
    </div>
  )
}
