import type { Listing } from '../types'
import { IconHeart, IconShare } from './icons'

/**
 * The listing title and the row beneath the header: property name on the left,
 * Share / Save actions on the right. Sits directly above the hero gallery.
 */
export function ListingTitleBar({ listing }: { listing: Listing }) {
  const actionCls =
    'flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium underline underline-offset-2 transition-colors duration-150 hover:bg-grey100'
  return (
    <div className="flex items-end justify-between pt-8">
      <h1 className="text-[26px] font-medium leading-[30px] text-ink">{listing.title}</h1>
      <div className="flex shrink-0 items-center gap-1">
        <button type="button" className={actionCls}>
          <IconShare size={16} />
          Share
        </button>
        <button type="button" className={actionCls}>
          <IconHeart size={16} />
          Save
        </button>
      </div>
    </div>
  )
}
