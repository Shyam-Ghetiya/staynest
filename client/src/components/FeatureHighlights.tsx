import type { Listing } from '../types'
import { FeatureIcon } from './featureIcons'

/** Three "why you'll love it" highlights with a line icon, title and blurb. */
export function FeatureHighlights({ listing }: { listing: Listing }) {
  return (
    <div className="flex flex-col gap-6 border-t border-line-soft py-8">
      {listing.highlights.map((h) => (
        <div key={h.title} className="flex items-start gap-4">
          <FeatureIcon name={h.icon} size={24} className="mt-0.5 shrink-0" />
          <div>
            <div className="text-[14px] font-medium leading-[20px] text-ink font-sans">{h.title}</div>
            <div className="text-[14px] text-ink-soft">{h.text}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
