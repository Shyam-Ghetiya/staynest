import type { Listing } from '../types'
import { plural } from '../lib/format'

/** The block directly under the hero: property type and the sleeping specs. */
export function ListingOverview({ listing }: { listing: Listing }) {
  const s = listing.specs
  const specs = [
    plural(s.guests, 'guest'),
    plural(s.bedrooms, 'bedroom'),
    plural(s.beds, 'bed'),
    plural(s.bathrooms, 'bathroom'),
  ].join(' · ')

  return (
    <div className="py-6">
      <h2 className="text-[22px] font-medium leading-[26px] text-ink">{listing.subtitle}</h2>
      <p className="mt-1 text-[16px] text-ink">{specs}</p>
    </div>
  )
}
