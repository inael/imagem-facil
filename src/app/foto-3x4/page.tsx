'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import ImageDropzone from '@/components/ImageDropzone'
import MultiAd from '@/components/MultiAd'

const OUTPUT_W = 354
const OUTPUT_H = 472

export default function Foto3x4Page() {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [fileName, setFileName] = useState('')
  const [offsetX, setOffsetX] = useState(0)
  const [offsetY, setOffsetY] = useState(0)
  const [scale, setScale] = useState(1)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [result, setResult] = useState<string | null>(null)

  const handleImage = useCallback((img: HTMLImageElement, file: File) => {
    setImage(img)
    setFileName(file.name.replace(/\.[^.]+$/, ''))
    const s = Math.max(OUTPUT_W / img.naturalWidth, OUTPUT_H / img.naturalHeight) * 1.2
    setScale(s)
    setOffsetX((img.naturalWidth * s - OUTPUT_W) / 2)
    setOffsetY((img.naturalHeight * s - OUTPUT_H) / 2.5)
    setResult(null)
  }, [])

  useEffect(() => {
    if (!image || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')!
    canvas.width = OUTPUT_W
    canvas.height = OUTPUT_H
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, OUTPUT_W, OUTPUT_H)
    ctx.drawImage(image, -offsetX, -offsetY, image.naturalWidth * scale, image.naturalHeight * scale)

    ctx.strokeStyle = 'rgba(99,102,241,0.5)'
    ctx.lineWidth = 1
    ctx.setLineDash([6, 4])
    const headTop = OUTPUT_H * 0.08
    const chinLine = OUTPUT_H * 0.55
    ctx.beginPath(); ctx.moveTo(0, headTop); ctx.lineTo(OUTPUT_W, headTop); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, chinLine); ctx.lineTo(OUTPUT_W, chinLine); ctx.stroke()
    const centerX = OUTPUT_W / 2
    ctx.beginPath(); ctx.moveTo(centerX, 0); ctx.lineTo(centerX, OUTPUT_H); ctx.stroke()
    ctx.setLineDash([])
  }, [image, offsetX, offsetY, scale])

  const generate = () => {
    if (!canvasRef.current) return
    const out = document.createElement('canvas')
    out.width = OUTPUT_W
    out.height = OUTPUT_H
    const ctx = out.getContext('2d')!
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, OUTPUT_W, OUTPUT_H)
    if (image) ctx.drawImage(image, -offsetX, -offsetY, image.naturalWidth * scale, image.naturalHeight * scale)
    setResult(out.toDataURL('image/jpeg', 0.95))
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Gerador de Foto 3x4 Online Gratis</h1>
      <p className="text-gray-500 mb-6">Crie fotos 3x4 para documentos com guias de posicionamento. Sem cadastro.</p>

      {!image ? (
        <ImageDropzone onImageLoad={handleImage} />
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border p-6">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <p className="text-xs text-gray-400 mb-2 text-center">Preview (354x472px - 3x4cm a 300dpi)</p>
                <canvas ref={canvasRef} width={OUTPUT_W} height={OUTPUT_H} className="border rounded-lg" style={{ width: 177, height: 236 }} />
                <p className="text-xs text-primary-500 mt-1 text-center">Linhas: topo da cabeca e queixo</p>
              </div>
              <div className="flex-1 w-full space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Posicao horizontal</label>
                  <input type="range" min="0" max={Math.max(0, (image.naturalWidth * scale) - OUTPUT_W)} value={offsetX} onChange={(e) => setOffsetX(Number(e.target.value))} className="w-full accent-primary-600" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Posicao vertical</label>
                  <input type="range" min="0" max={Math.max(0, (image.naturalHeight * scale) - OUTPUT_H)} value={offsetY} onChange={(e) => setOffsetY(Number(e.target.value))} className="w-full accent-primary-600" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Zoom: {(scale * 100).toFixed(0)}%</label>
                  <input type="range" min="10" max="300" value={scale * 100} onChange={(e) => setScale(Number(e.target.value) / 100)} className="w-full accent-primary-600" />
                </div>
                <button onClick={generate} className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                  Gerar Foto 3x4
                </button>
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-green-50 rounded-xl border border-green-200 p-6 text-center">
              <p className="text-green-700 font-medium mb-3">Foto 3x4 gerada!</p>
              <img src={result} alt="Foto 3x4" className="mx-auto rounded-lg border mb-4" style={{ width: 177, height: 236 }} />
              <a href={result} download={`${fileName}-3x4.jpg`} className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
                Baixar Foto 3x4
              </a>
            </div>
          )}

          <button onClick={() => { setImage(null); setResult(null) }} className="text-sm text-gray-500 hover:text-gray-700">&larr; Usar outra foto</button>
        </div>
      )}

      <MultiAd slot="7043148278" className="mt-8" />

      <section className="mt-12 prose prose-gray max-w-none">
        <h2>Como fazer foto 3x4 pelo celular ou computador</h2>
        <p>O gerador de foto 3x4 do ImagemFacil cria imagens no tamanho exato para documentos brasileiros: 3cm x 4cm a 300 DPI (354x472 pixels). Use as guias visuais para posicionar corretamente o rosto: a linha superior deve ficar no topo da cabeca e a inferior na altura do queixo.</p>
        <p>Dicas para uma boa foto 3x4: use fundo branco ou claro, iluminacao frontal, olhe direto para a camera, sem sorriso exagerado, sem oculos escuros ou chapeu. Para RG e CNH, o fundo deve ser branco.</p>
        <h3>Veja tambem</h3>
        <ul>
          <li><a href="/recortar">Recortar Imagem</a></li>
          <li><a href="/remover-fundo">Remover Fundo</a> - Coloque fundo branco</li>
        </ul>
      </section>
    </div>
  )
}
