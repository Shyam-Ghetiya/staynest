import { useEffect, useRef, useState } from 'react'
import type { TourPhoto } from '../lib/tour'
import { useFocusTrap } from '../lib/focusTrap'
import { IconChevron, IconGrid, IconClose } from './icons'

interface Props {
  photos: TourPhoto[]
  index: number
  onGoto: (index: number) => void
  onBackToTour: () => void
  onClose: () => void
}

/** PhotoLightbox overlay (View 3). URL: &modalItem. Prev/next arrows + keyboard ← / →;
 *  Esc is handled by the parent. Arrows disable (not hide) at the ends. */
export function PhotoLightbox({ photos, index, onGoto, onBackToTour, onClose }: Props) {
  const total = photos.length
  const item = photos[index]
  const hasPrev = index > 0
  const hasNext = index < total - 1
  const [visible, setVisible] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const r = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(r)
  }, [])

  useEffect(() => {
    dialogRef.current?.focus()
  }, [])

  useFocusTrap(dialogRef, true)

  // ← / → paging.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && hasPrev) onGoto(index - 1)
      else if (e.key === 'ArrowRight' && hasNext) onGoto(index + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, hasPrev, hasNext, onGoto])

  const arrow =
    'absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ink bg-white transition-[background,scale] duration-150 ease-abnb hover:bg-grey100 active:scale-90 disabled:cursor-default disabled:border-[#ccc] disabled:opacity-[.28] disabled:hover:bg-white'

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.category}, photo ${index + 1} of ${total}`}
      className={`fixed inset-0 z-[130] flex flex-col bg-white outline-none transition-opacity duration-200 ease-abnb ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <header className="relative flex h-[72px] shrink-0 items-center px-4">
        <button
          type="button"
          onClick={onBackToTour}
          aria-label="Back to photo tour"
          className="grid h-10 w-10 place-items-center rounded-full transition-[background,scale] duration-150 ease-abnb hover:bg-grey200 active:scale-90 text-ink"
        >
          <IconGrid size={18} />
        </button>
        <h1 className="pointer-events-none absolute inset-x-0 text-center text-[16px] font-medium text-ink font-sans">{item.category}</h1>
        <div className="ml-auto flex items-center gap-4">
          <span className="text-[14px] tabular-nums text-ink font-sans" aria-live="polite">
            {index + 1} of {total}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 place-items-center rounded-full transition-[background,scale] duration-150 ease-abnb hover:bg-grey200 active:scale-90 text-ink"
          >
            <IconClose size={18} />
          </button>
        </div>
      </header>

      <button
        type="button"
        onClick={() => onGoto(index - 1)}
        disabled={!hasPrev}
        aria-label="Previous photo"
        className={`${arrow} left-5 text-ink`}
      >
        <IconChevron size={16} />
      </button>

      <div className="relative flex min-h-0 flex-1 items-start justify-center px-24 pb-[88px] pt-4">
        <img
          key={item.src}
          src={item.src}
          alt={item.category}
          draggable={false}
          className="max-h-full max-w-full rounded-lg object-contain"
        />
      </div>

      <button
        type="button"
        onClick={() => onGoto(index + 1)}
        disabled={!hasNext}
        aria-label="Next photo"
        className={`${arrow} right-5 text-ink`}
      >
        <IconChevron size={16} className="rotate-180" />
      </button>
    </div>
  )
}
