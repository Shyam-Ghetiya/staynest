import { useEffect, useRef, useState } from 'react'
import type { Listing } from '../types'
import type { TourSection } from '../lib/tour'
import { buildMosaicRows } from '../lib/tour'
import { img, photoUrl } from '../lib/assets'
import { useFocusTrap } from '../lib/focusTrap'
import { PhotoImage } from './PhotoImage'
import { IconChevron, IconShare, IconHeart } from './icons'

interface Props {
  listing: Listing
  sections: TourSection[]
  /** Category to scroll to as the tour opens (e.g. from a hero-tile click). */
  initialSectionIndex?: number
  onOpenPhoto: (flatIndex: number) => void
  onClose: () => void
  /** False while the PhotoLightbox is on top, so only the topmost dialog traps Tab. */
  trapEnabled: boolean
  isSaved: boolean
  onToggleSave: () => void
}

/** A single photo tile that dims on hover and opens the PhotoLightbox. */
function Tile({ src, alt, onClick, className }: { src: string; alt: string; onClick: () => void; className: string }) {
  return (
    <button type="button" onClick={onClick} className={`group relative overflow-hidden rounded-xl active:scale-[.995] ${className}`}>
      <PhotoImage src={src} alt={alt} zoom className="h-full w-full" />
      <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/[0.08]" />
    </button>
  )
}

/** Photo Tour overlay (View 2). URL: ?modal=PHOTO_TOUR_SCROLLABLE. Fade + slide-up. */
export function PhotoTourView({ listing, sections, initialSectionIndex, onOpenPhoto, onClose, trapEnabled, isSaved, onToggleSave }: Props) {
  const [visible, setVisible] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])

  // Play the entrance transition on mount.
  useEffect(() => {
    const r = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(r)
  }, [])

  // Jump to the requested category before the user sees the top, then focus in.
  useEffect(() => {
    if (initialSectionIndex != null) {
      sectionRefs.current[initialSectionIndex]?.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
    backRef.current?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useFocusTrap(dialogRef, trapEnabled)

  const scrollToSection = (i: number) =>
    sectionRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo tour"
      className={`fixed inset-0 z-[120] flex flex-col bg-white transition-[opacity,translate] duration-300 ease-abnb ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
      }`}
    >
      <header className="relative flex h-[88px] shrink-0 items-center pl-6 pr-8">
        <button
          ref={backRef}
          type="button"
          onClick={onClose}
          aria-label="Back"
          className="grid h-10 w-10 place-items-center rounded-full transition-[background,scale] duration-150 ease-abnb hover:bg-grey200 active:scale-90 text-ink"
        >
          <IconChevron size={14} />
        </button>
        <h1 className="pointer-events-none absolute inset-x-0 text-center text-[16px] font-medium text-ink font-sans">Photo tour</h1>
        <div className="ml-auto flex gap-1">
          <button type="button" aria-label="Share" className="grid h-10 w-10 place-items-center rounded-full transition-[background,scale] duration-150 ease-abnb hover:bg-grey200 active:scale-90 text-ink">
            <IconShare size={18} className="[&_svg]:!stroke-[1.4]" />
          </button>
          <button 
            type="button" 
            onClick={onToggleSave}
            aria-label={isSaved ? 'Remove from saved' : 'Save to wishlist'} 
            aria-pressed={isSaved}
            className="grid h-10 w-10 place-items-center rounded-full transition-[background,scale] duration-150 ease-abnb hover:bg-grey200 active:scale-90 text-ink"
          >
            <IconHeart 
              size={18} 
              className={`transition-all duration-200 ${isSaved ? '[&_svg]:!fill-brand [&_svg]:!stroke-brand' : '[&_svg]:fill-none'}`}
            />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-6 pb-20">
          {/* Category thumbnail navigation */}
          <div className="grid grid-cols-8 gap-3 py-6">
            {sections.map((s, i) => (
              <button key={s.category} type="button" onClick={() => scrollToSection(i)} className="group text-left">
                <PhotoImage src={img(listing.assetBase, s.photos[0])} alt="" zoom className="aspect-[16/15] w-full rounded-lg" />
                <div className="mt-2 text-[13px] text-ink-soft font-sans">{s.category}</div>
              </button>
            ))}
          </div>

          {/* Sections: sticky left title, right photo mosaic */}
          {sections.map((s, si) => (
            <div
              key={s.category}
              ref={(el) => {
                sectionRefs.current[si] = el
              }}
              className="grid scroll-mt-[22px] grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2"
            >
              <div>
                <div className="sticky top-5 mt-4">
                  <h2 className="text-[30px] font-medium text-ink font-sans">{s.category}</h2>
                  {s.subtitle && <p className="mt-1.5 text-[16px] leading-[1.3] text-ink-soft font-sans">{s.subtitle}</p>}
                </div>
              </div>
              <div className="flex flex-col gap-4 pb-4">
                {(() => {
                  let idx = 0
                  return buildMosaicRows(s.photos).map((row) => {
                    if (row.kind === 'big') {
                      const p = row.photos[0]
                      const here = idx++
                      return (
                        <Tile
                          key={p}
                          src={photoUrl(listing, p)}
                          alt={`${s.category} ${here + 1}`}
                          onClick={() => onOpenPhoto(s.offset + here)}
                          className="aspect-[3/2] w-full"
                        />
                      )
                    }
                    return (
                      <div key={row.photos.join('|')} className="grid grid-cols-2 gap-4">
                        {row.photos.map((p) => {
                          const here = idx++
                          return (
                            <Tile
                              key={p}
                              src={photoUrl(listing, p)}
                              alt={`${s.category} ${here + 1}`}
                              onClick={() => onOpenPhoto(s.offset + here)}
                              className="aspect-[3/2] w-full"
                            />
                          )
                        })}
                      </div>
                    )
                  })
                })()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
