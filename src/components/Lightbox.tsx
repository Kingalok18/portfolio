import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import * as m from 'motion/react-m'
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Shot } from '../data/types'
import { Img } from './Img'

type Open = (shots: Shot[], index: number) => void
const LightboxContext = createContext<Open>(() => {})
export const useLightbox = () => useContext(LightboxContext)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [shots, setShots] = useState<Shot[]>([])
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  const open = useCallback<Open>((list, i) => {
    setShots(list)
    setIndex(i)
    dialog.current?.showModal()
  }, [])

  const step = useCallback((by: number) => setIndex((i) => (i + by + shots.length) % shots.length), [shots.length])

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    const onKey = (e: KeyboardEvent) => {
      if (shots.length < 2) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    el.addEventListener('keydown', onKey)
    return () => el.removeEventListener('keydown', onKey)
  }, [shots.length, step])

  // Every screenshot opens fitted to the screen.
  useEffect(() => setZoomed(false), [index, shots])

  const shot = shots[index]
  const button = 'pointer-events-auto grid size-11 shrink-0 place-items-center rounded-full border border-line-strong bg-panel text-paper transition-colors hover:bg-raised'

  return (
    <LightboxContext value={open}>
      {children}
      {/* A native dialog keeps focus inside, closes on Escape and returns focus to the image. */}
      <dialog
        ref={dialog}
        aria-label="Screenshot viewer"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-paper backdrop:bg-black/70 open:flex open:flex-col"
      >
        {shot && (
          <>
            {/* In a short window the controls sit over the sides, so the image gets the full height. */}
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 short:pointer-events-none short:absolute short:inset-x-0 short:top-0 short:z-10 short:px-3 short:py-2">
              <p className="text-sm text-mute">
                {index + 1} of {shots.length}
              </p>
              <button type="button" className={button} onClick={() => dialog.current?.close()} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <div
              className={`min-h-0 flex-1 px-4 sm:px-6 short:px-16 short:py-2 ${zoomed ? 'overflow-auto' : 'flex items-center justify-center'}`}
              onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
            >
              <m.div key={shot.id} className={zoomed ? 'w-max' : 'flex max-h-full min-h-0 max-w-full'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                <button
                  type="button"
                  aria-label={zoomed ? 'Fit to screen' : 'Show at full size'}
                  onClick={() => setZoomed((z) => !z)}
                  className={zoomed ? 'cursor-zoom-out' : 'flex min-h-0 max-w-full cursor-zoom-in'}
                >
                  <Img
                    id={shot.id}
                    alt={shot.alt}
                    eager
                    className={`rounded-md ${zoomed ? 'w-auto max-w-none' : 'max-h-[calc(100dvh-11rem)] w-auto short:max-h-[calc(100dvh-1rem)] max-w-full object-contain'}`}
                  />
                </button>
              </m.div>
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 short:pointer-events-none short:absolute short:inset-x-0 short:top-1/2 short:z-10 short:-translate-y-1/2 short:px-3 short:py-0">
              <button type="button" className={button} onClick={() => step(-1)} aria-label="Previous screenshot" disabled={shots.length < 2}>
                <ChevronLeft size={20} />
              </button>
              <p className="max-w-2xl text-center text-sm text-soft short:sr-only" aria-live="polite">
                {shot.caption}
              </p>
              <button type="button" className={button} onClick={() => step(1)} aria-label="Next screenshot" disabled={shots.length < 2}>
                <ChevronRight size={20} />
              </button>
            </div>
          </>
        )}
      </dialog>
    </LightboxContext>
  )
}

interface ShotProps {
  shots: Shot[]
  index: number
  sizes?: string
  eager?: boolean
  caption?: boolean
  /** Fixed shape such as 'aspect-[16/10]'. The image is then cropped from the top. */
  crop?: string
  className?: string
}

/** A screenshot that opens the viewer when pressed. */
export function ShotButton({ shots, index, sizes, eager, caption = true, crop, className = '' }: ShotProps) {
  const open = useLightbox()
  const shot = shots[index]
  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => open(shots, index)}
        aria-label={`Enlarge: ${shot.alt}`}
        className={`group block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-panel transition-colors duration-300 hover:border-line-strong ${crop ?? ''}`}
      >
        <Img
          id={shot.id}
          alt={shot.alt}
          sizes={sizes}
          eager={eager}
          className={`w-full transition-transform duration-500 ease-out group-hover:scale-[1.012] ${crop ? 'h-full object-cover object-top' : 'h-auto'}`}
        />
      </button>
      {caption && <figcaption className="mt-3 text-sm text-mute">{shot.caption}</figcaption>}
    </figure>
  )
}
