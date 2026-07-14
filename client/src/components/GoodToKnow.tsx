import type { Listing } from '../types'
import { Icon, IC } from './Icon'

function iconFor(title: string): string {
  const t = title.toLowerCase()
  if (t.includes('cancellation')) return IC.calendarX
  if (t.includes('safety')) return IC.shield
  return IC.key // House rules
}

/** "Things to know" — three columns: cancellation, house rules, safety. */
export function GoodToKnow({ listing }: { listing: Listing }) {
  return (
    <section className="border-t border-line-soft py-12">
      <h2 className="text-[22px] font-medium leading-[26px] text-ink font-sans">Things to know</h2>
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        {listing.thingsToKnow.map((group) => (
          <div key={group.title}>
            <Icon id={iconFor(group.title)} size={24} className="mb-3 text-ink" />
            <h3 className="text-[16px] font-medium text-ink font-sans">{group.title}</h3>
            <div className="mt-4 space-y-2 text-[15px] leading-normal text-ink-soft">
              {group.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <button type="button" className="mt-3 text-[15px] font-medium underline text-ink">
              Learn more
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
