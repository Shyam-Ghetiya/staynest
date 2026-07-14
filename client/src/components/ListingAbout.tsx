import { useState } from 'react'
import type { Listing } from '../types'
import { IconChevron } from './icons'

/** The property description with the "Show more" expander Airbnb uses. The
 *  collapsed state clamps to a few lines; expanding reveals the full text. */
export function ListingAbout({ listing }: { listing: Listing }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border-t border-line-soft py-8">
      <div className="flex items-center justify-between rounded-lg bg-grey100 px-4 py-3 text-[14px]">
        <span className="text-ink-soft">
          {listing.translatedNotice}{' '}
          <button type="button" className="font-medium text-ink underline">
            Show original
          </button>
        </span>
      </div>

      {/* Collapsed: clip to 6.2em and fade out with a gradient mask (matches the reference). */}
      <p
        className={`mt-6 whitespace-pre-line text-[16px] leading-[1.5] text-ink ${
          expanded
            ? ''
            : 'max-h-[6.2em] overflow-hidden [-webkit-mask-image:linear-gradient(#000_62%,transparent)] [mask-image:linear-gradient(#000_62%,transparent)]'
        }`}
      >
        {listing.description}
      </p>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="mt-3.5 flex items-center gap-1.5 text-[16px] font-medium underline underline-offset-[3px] text-ink"
      >
        {expanded ? 'Show less' : 'Show more'}
        <IconChevron size={14} className="rotate-180" />
      </button>
    </div>
  )
}
