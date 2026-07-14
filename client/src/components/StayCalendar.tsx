import type { Listing } from '../types'
import { IconChevron } from './icons'

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

interface Range {
  start: number | null
  end: number | null
}

/** One month grid. `range` is applied only when it belongs to this month (else pass {null,null}). */
function Month({ year, month, range }: { year: number; month: number; range: Range }) {
  const firstDow = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDow }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  const { start, end } = range

  return (
    <div className="flex-1">
      <div className="mb-4 flex h-10 items-center justify-center text-[16px] font-medium text-ink font-sans">
        {MONTHS[month]} {year}
      </div>
      <div className="grid grid-cols-7 text-center text-[12px] font-medium text-ink-soft">
        {WEEKDAYS.map((d, i) => (
          <div key={i} className="pb-2">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((d, i) => {
          if (d === null) return <div key={i} />
          const isStart = start != null && d === start
          const isEnd = end != null && d === end
          const inBetween = start != null && end != null && d > start && d < end
          const isEndpoint = isStart || isEnd

          // grey range bar (half-fill on endpoints so the outer edge stays white)
          let bar = ''
          if (inBetween) bar = 'bg-grey200'
          else if (isStart && end != null) bar = 'bg-[linear-gradient(to_right,transparent_50%,var(--color-grey200)_50%)]'
          else if (isEnd) bar = 'bg-[linear-gradient(to_left,transparent_50%,var(--color-grey200)_50%)]'

          return (
            <div key={i} className={`relative aspect-square p-0.5 ${bar}`}>
              <button
                type="button"
                aria-label={`${MONTHS[month]} ${d}`}
                className={[
                  'grid h-full w-full place-items-center rounded-full text-[14px] transition-colors duration-150 text-ink font-sans',
                  isEndpoint ? 'bg-ink font-medium text-white' : 'hover:border hover:border-ink',
                ].join(' ')}
              >
                {d}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** "Select check-in date" — a two-month calendar with the booked range shaded. */
export function StayCalendar({ listing }: { listing: Listing }) {
  const b = listing.booking
  return (
    <div className="border-t border-line-soft py-8" id="calendar">
      <h2 className="text-[22px] font-medium leading-[26px] text-ink font-sans">
        {b.nights} nights in {b.location}
      </h2>
      <p className="mt-1 text-[15px] text-ink-soft">{b.dateRange}</p>

      <div className="relative mt-6">
        <button type="button" aria-label="Previous month" className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full transition-[background,scale] duration-150 ease-abnb hover:bg-grey200 active:scale-90 text-ink">
          <IconChevron size={12} />
        </button>
        <button type="button" aria-label="Next month" className="absolute right-0 top-0 grid h-10 w-10 place-items-center rounded-full transition-[background,scale] duration-150 ease-abnb hover:bg-grey200 active:scale-90 text-ink">
          <IconChevron size={12} className="rotate-180" />
        </button>
        <div className="flex gap-14">
          <Month year={2026} month={9} range={{ start: 18, end: 23 }} />
          <Month year={2026} month={10} range={{ start: null, end: null }} />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button type="button" className="text-[15px] font-medium underline text-ink">Clear dates</button>
      </div>
    </div>
  )
}
