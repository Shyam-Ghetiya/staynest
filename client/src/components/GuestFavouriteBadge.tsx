import type { Listing } from '../types'
import { Icon, IC } from './Icon'
import { IconStar } from './icons'

/**
 * The bordered "Guest favourite" badge card: laurel wreaths + blurb on the
 * left, and the rating score / review count on the right.
 */
export function GuestFavouriteBadge({ listing }: { listing: Listing }) {
  if (!listing.isGuestFavourite) return null
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-line px-7 py-4">
      {/* laurels flanking the "Guest favourite" label */}
      <div className="flex shrink-0 items-center gap-1.5">
        <Icon id={IC.laurel} fit="auto" size={36} />
        <span className="text-center text-[15px] font-medium leading-[1.15] text-ink">
          Guest<br />favourite
        </span>
        <Icon id={IC.laurel} fit="auto" size={36} className="-scale-x-100" />
      </div>

      {/* blurb */}
      <p className="max-w-[250px] text-[14px] leading-[1.3] text-ink">{listing.guestFavouriteBlurb}</p>

      {/* rating + reviews */}
      <div className="flex shrink-0 items-center gap-5">
        <div className="text-center">
          <div className="text-[20px] font-bold leading-none text-ink">{listing.rating}</div>
          <div className="mt-1.5 flex gap-0.5 text-ink">
            {Array.from({ length: 5 }).map((_, i) => (
              <IconStar key={i} size={10} />
            ))}
          </div>
        </div>
        <div className="h-9 w-px bg-line" />
        <div className="text-center">
          <div className="text-[20px] font-bold leading-none text-ink">{listing.reviewsCount}</div>
          <div className="mt-1 text-[13px] font-medium underline text-ink">Reviews</div>
        </div>
      </div>
    </div>
  )
}
