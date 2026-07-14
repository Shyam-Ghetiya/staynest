import type { Listing } from '../types'
import { uiIcon } from '../lib/assets'
import { Logo, IconGlobe, IconMenu, IconSearch } from './icons'

/**
 * Top navigation bar: brand mark on the left, a compact search pill in the
 * centre, and account controls on the right.
 */
export function SiteHeader({ listing }: { listing: Listing }) {
  return (
    <header className="border-b border-line-soft bg-white">
      <div className="relative mx-auto flex h-[88px] max-w-[1760px] items-center justify-between px-20">
        <a href="/" aria-label="Airbnb homepage" className="flex items-center text-rausch">
          <Logo className="h-8" />
        </a>

        <div role="search" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <button
            type="button"
            aria-label="Search: Anywhere, Anytime, Add guests"
            className="flex h-12 items-center rounded-[40px] border border-line bg-white px-2 text-[14px] font-medium shadow-[0_1px_4px_#00000014] transition-shadow duration-200 hover:shadow-[0_2px_8px_#0000001f]"
          >
            <img src={uiIcon(listing.assetBase, 'searchbar-house.png')} alt="" className="-ml-1.5 h-12 w-12 shrink-0 object-contain" />
            <span className="px-4">Anywhere</span>
            <span className="h-6 w-px bg-line" />
            <span className="px-4">Anytime</span>
            <span className="h-6 w-px bg-line" />
            <span className="px-4 font-normal text-muted2">Add guests</span>
            <span className="ml-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-rausch text-white">
              <IconSearch size={14} className="[stroke-width:3]" />
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <a href="/" className="rounded-[22px] px-3.5 py-3 text-[14px] font-medium transition-[background] duration-[180ms] hover:bg-grey100">
            Become a host
          </a>
          <button type="button" aria-label="Choose a language and currency" className="grid h-10 w-10 place-items-center rounded-full bg-grey200 text-ink transition-[background] duration-[180ms] hover:bg-grey300">
            <IconGlobe size={16} />
          </button>
          <button type="button" aria-label="Main navigation menu" className="grid h-10 w-10 place-items-center rounded-full bg-grey200 text-ink transition-[background] duration-[180ms] hover:bg-grey300">
            <IconMenu size={16} />
          </button>
        </div>
      </div>
    </header>
  )
}
