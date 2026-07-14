import type { Listing } from '../types'
import { money } from '../lib/format'
import { IconChevronDown } from './icons'

/** The sticky reservation card: price, date/guest selector, a free-cancellation
 *  note, and the gradient Reserve button. Reserve fires a transient toast. */
export function ReservePanel({ listing, onReserve }: { listing: Listing; onReserve: () => void }) {
  const b = listing.booking

  return (
    <div className="rounded-xl border border-line p-6 shadow-card bg-white">
      <div className="flex items-baseline gap-1.5">
        <span className="text-[22px] font-medium underline text-ink font-sans">
          {money(b.currency, b.totalPrice)}
        </span>
        <span className="text-[15px] text-ink font-sans">for {b.nights} nights</span>
      </div>

      {/* Date + guest selector */}
      <div className="mt-6 rounded-xl border border-ink/20">
        <div className="grid grid-cols-2">
          <label className="border-r border-ink/20 px-3 py-2.5 block">
            <div className="text-[10px] font-bold tracking-[0.04em] text-ink font-sans">CHECK-IN</div>
            <div className="text-[14px] text-ink">{b.checkIn}</div>
          </label>
          <label className="px-3 py-2.5 block">
            <div className="text-[10px] font-bold tracking-[0.04em] text-ink font-sans">CHECKOUT</div>
            <div className="text-[14px] text-ink">{b.checkOut}</div>
          </label>
        </div>
        <button type="button" className="flex w-full items-center justify-between border-t border-ink/20 px-3 py-2.5 text-left">
          <span>
            <span className="block text-[10px] font-bold tracking-[0.04em] text-ink font-sans">GUESTS</span>
            <span className="text-[14px] text-ink">{b.guests} guests</span>
          </span>
          <IconChevronDown size={16} className="text-ink" />
        </button>
      </div>

      {/* Free-cancellation note */}
      <div className="mt-4 rounded-lg bg-grey100 py-2 text-center text-[13px] text-ink">
        Free cancellation before <span className="font-medium">{b.freeCancellationBefore}</span>
      </div>

      <button
        type="button"
        onClick={onReserve}
        className="mt-4 w-full rounded-pill py-3.5 text-[16px] font-medium text-white transition-[scale] duration-150 ease-abnb active:scale-[.985]"
        style={{ background: 'var(--reserve-gradient)' }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--reserve-gradient-hover)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--reserve-gradient)')}
      >
        Reserve
      </button>

      <p className="mt-3 text-center text-[14px] text-ink-soft">You won't be charged yet</p>
    </div>
  )
}
