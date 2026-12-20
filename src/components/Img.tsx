import { useState } from 'react'
import manifest from '../data/images.json'

const images = manifest as Record<string, { widths: number[]; width: number; height: number }>

interface Props {
  id: string
  alt: string
  sizes?: string
  className?: string
  eager?: boolean
}

/** A screenshot from public/images with the right size for the screen. Shows its description if the file is missing. */
export function Img({ id, alt, sizes = '100vw', className = '', eager }: Props) {
  const [failed, setFailed] = useState(false)
  const info = images[id]
  if (!info || failed) {
    return (
      <span className={`flex min-h-40 items-center justify-center bg-panel p-6 text-center text-sm text-mute ${className}`}>
        Image unavailable: {alt}
      </span>
    )
  }
  const src = (w: number) => `${import.meta.env.BASE_URL}images/${id}-${w}.webp`
  return (
    <img
      src={src(info.width)}
      srcSet={info.widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={info.width}
      height={info.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
