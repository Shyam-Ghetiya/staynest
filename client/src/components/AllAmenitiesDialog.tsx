import { useEffect, useRef, useState } from 'react'
import type { Listing } from '../types'
import { useFocusTrap } from '../lib/focusTrap'
import { FeatureIcon } from './featureIcons'
import { IconClose } from './icons'

/** Full-screen-ish centered dialog listing every amenity, grouped by category.
 *  Unavailable amenities are shown struck through, matching the reference. */
export function AllAmenitiesDialog({ listing, onClose }: { listing: Listing; onClose: () => void }) {
  const [visible, setVisible] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const r = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(r)
  }, [])

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  useFocusTrap(dialogRef, true)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ease-abnb ${visible ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="What this place offers"
        className={`relative flex max-h-[85vh] w-full max-w-[780px] flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-[opacity,translate] duration-300 ease-abnb ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute left-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full transition-[background,scale] duration-150 ease-abnb hover:bg-grey200 active:scale-90"
        >
          <IconClose size={18} />
        </button>

        <div className="flex-1 overflow-y-auto px-14 pb-14 pt-16">
          <h2 className="mt-4 text-[22px] font-medium leading-[26px] text-ink font-sans">What this place offers</h2>

          {listing.amenitiesFull.map((group) => (
            <div key={group.category}>
              <h3 className="mb-3 mt-8 text-[18px] font-medium text-ink font-sans">{group.category}</h3>
              {group.items.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-5 border-b border-line-soft py-4 ${item.available ? 'text-ink' : 'text-ink-soft'}`}
                >
                  <FeatureIcon name={item.label} size={24} className="shrink-0 text-ink" />
                  <span className={`text-[16px] ${item.available ? '' : 'line-through text-ink-soft'}`}>{item.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
