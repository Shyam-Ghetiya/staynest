import type { Listing } from '../types'
import { IconSearch, IconChevron } from './icons'
import { Icon, IC } from './Icon'

/** "Where you'll be" — a faux map: a blue-water / green-land split with a grid
 *  overlay, a search control, zoom buttons, and a centred house pin. */
export function LocationPanel({ listing }: { listing: Listing }) {
  const loc = listing.location
  return (
    <section id="location" className="scroll-mt-20 border-t border-line-soft py-12">
      <h2 className="text-[22px] font-medium leading-[26px] text-ink font-sans">Where you'll be</h2>
      <p className="mt-4 text-[16px] text-ink">{loc.area}</p>

      <div className="relative mt-6 h-[480px] overflow-hidden rounded-xl bg-[#eaf1e6]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(#0000000a 1px,transparent 1px),linear-gradient(90deg,#0000000a 1px,transparent 1px)',
            backgroundSize: '84px 84px',
          }}
        />
        {/* water */}
        <div
          className="absolute inset-y-0 left-0 w-3/5 bg-[#abd4e6]"
          style={{ clipPath: 'polygon(0 0, 55% 0, 33% 100%, 0 100%)' }}
        />
        {/* land blobs */}
        <div className="absolute left-[30%] top-[24%] h-28 w-28 rounded-full bg-[#c9e2b4]/70" />
        <div className="absolute left-[60%] top-[42%] h-44 w-44 rounded-full bg-[#c3dfad]/70" />
        {/* home pin */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-[0_4px_12px_#0000004d]">
            <Icon id={IC.home} size={24} />
          </span>
        </div>
        {/* search control */}
        <button type="button" aria-label="Search this area" className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white text-ink shadow-[0_2px_6px_#0003]">
          <IconSearch size={13} className="[stroke-width:3]" />
        </button>
        {/* zoom controls */}
        <div className="absolute right-4 top-4 flex flex-col overflow-hidden rounded-lg bg-white shadow-[0_2px_6px_#0003]">
          <button type="button" aria-label="Zoom in" className="grid h-9 w-9 place-items-center text-xl leading-none transition-colors hover:bg-grey100 text-ink">+</button>
          <span className="h-px bg-line" />
          <button type="button" aria-label="Zoom out" className="grid h-9 w-9 place-items-center text-xl leading-none transition-colors hover:bg-grey100 text-ink">−</button>
        </div>
      </div>

      <p className="mt-4 text-[14px] text-ink-soft">{loc.exactNote}</p>

      <div className="mt-8">
        <h3 className="text-[18px] font-medium text-ink font-sans">{loc.neighbourhoodTitle}</h3>
        <p className="mt-2 text-[16px] leading-relaxed text-ink">{loc.neighbourhood}</p>
        <button type="button" className="mt-3 flex items-center gap-1.5 text-[16px] font-medium underline text-ink">
          Show more
          <IconChevron size={14} className="rotate-180" />
        </button>
      </div>
    </section>
  )
}
