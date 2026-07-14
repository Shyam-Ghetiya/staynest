import type { Listing } from '../types'
import { img } from '../lib/assets'
import { PhotoImage } from './PhotoImage'

/** "Where you'll sleep" — one card per sleeping area with a photo and bed detail. */
export function SleepingArrangement({ listing }: { listing: Listing }) {
  return (
    <div className="border-t border-line-soft py-8">
      <h2 className="text-[22px] font-medium leading-[26px] text-ink font-sans">Where you'll sleep</h2>
      <div className="mt-6 grid grid-cols-2 gap-5">
        {listing.sleeping.map((room) => (
          <div key={room.name}>
            <PhotoImage
              src={img(listing.assetBase, room.photo)}
              alt={room.name}
              className="aspect-[3/2] w-full rounded-lg border border-line-soft"
            />
            <div className="mt-3 text-[16px] font-medium text-ink font-sans">{room.name}</div>
            <div className="text-[15px] text-ink-soft">{room.detail}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
