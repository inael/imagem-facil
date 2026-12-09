'use client'

import { useCallback, useState } from 'react'

interface ImageDropzoneProps {
  onImageLoad: (img: HTMLImageElement, file: File) => void
  accept?: string
}

export default function ImageDropzone({ onImageLoad, accept = 'image/*' }: ImageDropzoneProps) {
  const [dragging, setDragging] = useState(false)

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => onImageLoad(img, file)
    img.src = url
  }, [onImageLoad])

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]) }}
      className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${dragging ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'}`}
    >
      <input
        type="file"
        accept={accept}
        onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]) }}
        className="hidden"
        id="image-upload"
      />
      <label htmlFor="image-upload" className="cursor-pointer">
        <span className="text-4xl block mb-3">📁</span>
        <p className="text-gray-600 font-medium">Arraste uma imagem ou clique para selecionar</p>
        <p className="text-sm text-gray-400 mt-1">PNG, JPG, WebP, AVIF</p>
      </label>
    </div>
  )
}
