import type { Listing } from '../types'
import { uiIcon } from '../lib/assets'

/** Promo banner above the booking card: a green discount tag, the offer text
 *  with an underlined "Terms apply", and a "Claim" button on the right. */
export function PromoBanner({ listing }: { listing: Listing }) {
  const p = listing.booking.promo
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line p-4">
      <img src={uiIcon(listing.assetBase, 'discount.svg')} alt="" className="h-8 w-8 shrink-0" />
      <div className="flex-1 text-[14px] leading-[1.3] text-ink font-sans">
        <div>{p.text}</div>
        <button type="button" className="font-medium underline underline-offset-2 text-ink">
          {p.terms}
        </button>
      </div>
      <button
        type="button"
        className="rounded-lg bg-grey100 px-3.5 py-2 text-[14px] font-medium transition-colors duration-150 hover:bg-grey200 text-ink"
      >
        Claim
      </button>
    </div>
  )
}
