'use client'

import { useState, useCallback } from 'react'
import ImageDropzone from '@/components/ImageDropzone'
import MultiAd from '@/components/MultiAd'

type Format = 'image/png' | 'image/jpeg' | 'image/webp'

const formats: { label: string; value: Format; ext: string }[] = [
  { label: 'PNG', value: 'image/png', ext: 'png' },
  { label: 'JPG', value: 'image/jpeg', ext: 'jpg' },
  { label: 'WebP', value: 'image/webp', ext: 'webp' },
]

export default function ConversorPage() {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [fileName, setFileName] = useState('')
  const [format, setFormat] = useState<Format>('image/png')
  const [result, setResult] = useState<string | null>(null)
  const [originalSize, setOriginalSize] = useState(0)
  const [newSize, setNewSize] = useState(0)

  const handleImage = useCallback((img: HTMLImageElement, file: File) => {
    setImage(img)
    setFileName(file.name.replace(/\.[^.]+$/, ''))
    setOriginalSize(file.size)
    setResult(null)
  }, [])

  const convert = () => {
    if (!image) return
    const canvas = document.createElement('canvas')
    canvas.width = image.naturalWidth
    canvas.height = image.naturalHeight
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(image, 0, 0)
    canvas.toBlob((blob) => {
      if (!blob) return
      setNewSize(blob.size)
      setResult(URL.createObjectURL(blob))
    }, format, 0.92)
  }

  const ext = formats.find(f => f.value === format)?.ext || 'png'

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Conversor de Imagem Online Gratis</h1>
      <p className="text-gray-500 mb-6">Converta entre PNG, JPG e WebP direto no navegador. Sem upload para servidores.</p>

      {!image ? (
        <ImageDropzone onImageLoad={handleImage} />
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border p-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <img src={image.src} alt="Preview" className="max-h-48 rounded-lg" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Original: {fileName} ({(originalSize / 1024).toFixed(1)} KB)</p>
                <p className="text-sm text-gray-500">{image.naturalWidth} x {image.naturalHeight} pixels</p>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Converter para:</label>
                  <div className="flex gap-2">
                    {formats.map((f) => (
                      <button key={f.value} onClick={() => { setFormat(f.value); setResult(null) }} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${format === f.value ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
                <button onClick={convert} className="mt-4 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                  Converter
                </button>
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-green-50 rounded-xl border border-green-200 p-6 text-center">
              <p className="text-green-700 font-medium mb-2">Conversao concluida!</p>
              <p className="text-sm text-green-600 mb-4">Novo tamanho: {(newSize / 1024).toFixed(1)} KB</p>
              <a href={result} download={`${fileName}.${ext}`} className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
                Baixar {ext.toUpperCase()}
              </a>
            </div>
          )}

          <button onClick={() => { setImage(null); setResult(null) }} className="text-sm text-gray-500 hover:text-gray-700">
            &larr; Usar outra imagem
          </button>
        </div>
      )}

      <MultiAd slot="7043148278" className="mt-8" />

      <section className="mt-12 prose prose-gray max-w-none">
        <h2>Como converter imagens online</h2>
        <p>O Conversor de Imagem do ImagemFacil permite transformar suas imagens entre os formatos mais populares da web: PNG, JPG e WebP. Todo o processamento acontece no seu navegador usando a Canvas API, garantindo privacidade total dos seus arquivos.</p>
        <p><strong>PNG</strong> e ideal para imagens com transparencia, capturas de tela e graficos. <strong>JPG</strong> e o formato mais compativel, perfeito para fotos. <strong>WebP</strong> oferece melhor compressao que JPG e PNG, sendo o formato recomendado pelo Google para sites.</p>
        <p>Para converter, basta fazer upload da imagem, escolher o formato desejado e clicar em converter. O download e instantaneo pois nada precisa ser processado em servidores remotos.</p>
        <h3>Veja tambem</h3>
        <ul>
          <li><a href="/comprimir">Comprimir Imagem</a> - Reduza o tamanho sem perder qualidade</li>
          <li><a href="/redimensionar">Redimensionar Imagem</a> - Mude as dimensoes</li>
          <li><a href="/recortar">Recortar Imagem</a> - Corte nas proporcoes certas</li>
        </ul>
      </section>
    </div>
  )
}
