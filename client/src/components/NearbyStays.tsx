import { useRef } from 'react'
import type { Listing } from '../types'
import { money } from '../lib/format'
import { PhotoImage } from './PhotoImage'
import { IconChevron, IconStar } from './icons'

/** A horizontally scrollable rail of nearby stays with prev/next controls. */
export function NearbyStays({ listing }: { listing: Listing }) {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current
    if (track) track.scrollBy({ left: dir * track.clientWidth * 0.9, behavior: 'smooth' })
  }

  const arrow = 'grid h-10 w-10 place-items-center rounded-full transition-[background,scale] duration-150 ease-abnb hover:bg-grey200 active:scale-90 text-ink'

  return (
    <section className="border-t border-line-soft py-12">
      <div className="flex items-center justify-between">
        <h2 className="text-[22px] font-medium leading-[26px] text-ink font-sans">More stays nearby</h2>
        <div className="flex items-center gap-3">
          <span className="text-[14px] text-ink-soft">1 / 2</span>
          <button type="button" aria-label="Previous" onClick={() => scrollBy(-1)} className={arrow}>
            <IconChevron size={12} />
          </button>
          <button type="button" aria-label="Next" onClick={() => scrollBy(1)} className={arrow}>
            <IconChevron size={12} className="rotate-180" />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="mt-6 flex gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {listing.nearby.map((n) => (
          <a key={n.title} href="/" className="group w-[220px] shrink-0">
            <PhotoImage
              src={n.photo ? `${listing.assetBase}${n.photo}` : ''}
              alt={n.title}
              zoom
              className="aspect-square w-full rounded-xl"
            />
            <div className="mt-2 line-clamp-2 text-[14px] font-medium leading-[20px] text-ink font-sans">{n.title}</div>
            <div className="mt-0.5 text-[14px] text-ink font-sans">{money(listing.booking.currency, n.price)}</div>
            <div className="mt-0.5 flex items-center gap-1 text-[14px] text-ink">
              <IconStar size={11} /> {n.rating}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
