import type { Listing } from '../types'
import { img } from '../lib/assets'
import { plural } from '../lib/format'

/** "Hosted by …" row with the host avatar and years hosting, below the badge. */
export function HostByline({ listing }: { listing: Listing }) {
  const h = listing.hostSummary
  return (
    <div className="flex items-center gap-4 py-6">
      <img src={img(listing.assetBase, h.avatar)} alt="" className="h-[46px] w-[46px] rounded-full object-cover" />
      <div>
        <div className="text-[16px] font-medium text-ink font-sans">Hosted by {h.name}</div>
        <div className="text-[14px] text-ink-soft">{plural(h.yearsHosting, 'year')} hosting</div>
      </div>
    </div>
  )
}
