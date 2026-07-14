import type { Listing } from '../types'
import { img } from '../lib/assets'
import { money } from '../lib/format'
import { Icon, IC } from './Icon'

function VerifiedBadge() {
  return (
    <span className="absolute -bottom-0.5 -right-0.5 grid h-7 w-7 place-items-center rounded-full bg-rausch text-white ring-2 ring-white">
      <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12l4 4 10-10" />
      </svg>
    </span>
  )
}

function CoHostAvatar({ listing, coHost }: { listing: Listing; coHost: { name: string; avatar: string | null } }) {
  return (
    <div className="flex items-center gap-2.5">
      {coHost.avatar ? (
        <img src={img(listing.assetBase, coHost.avatar)} alt="" className="h-[34px] w-[34px] rounded-full object-cover" />
      ) : (
        <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-grey300 text-[13px] font-medium text-ink">
          {coHost.name.charAt(0)}
        </span>
      )}
      <span className="text-[14px] text-ink font-sans">{coHost.name}</span>
    </div>
  )
}

/** "Meet your host" — host card with avatar, stats, facts, and co-hosts. */
export function HostPanel({ listing }: { listing: Listing }) {
  const h = listing.host
  const stats = [
    { value: money('', h.reviews), label: 'Reviews' },
    { value: `${h.rating}★`, label: 'Rating' },
    { value: String(h.yearsHosting), label: 'Years hosting' },
  ]

  return (
    <section id="host" className="border-t border-line-soft py-12">
      <h2 className="text-[22px] font-medium leading-[26px] text-ink font-sans">Meet your host</h2>
      <div className="mt-6 grid gap-14 lg:grid-cols-[340px_1fr]">
        {/* Host card + facts */}
        <div>
          <div className="grid grid-cols-[1fr_100px] items-center rounded-[20px] border border-line-soft bg-white px-6 py-[30px] shadow-card">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <img src={img(listing.assetBase, h.avatar)} alt="" className="h-[88px] w-[88px] rounded-full object-cover" />
                {h.isVerified && <VerifiedBadge />}
              </div>
              <div className="mt-3 text-[26px] font-medium leading-tight text-ink font-sans">{h.name}</div>
              <div className="text-[13px] font-medium text-ink font-sans">Host</div>
            </div>
            <div className="flex flex-col gap-3 border-l border-line-soft pl-5">
              {stats.map((s, i) => (
                <div key={s.label}>
                  <div className="text-[20px] font-medium leading-tight text-ink font-sans">{s.value}</div>
                  <div className="text-[13px] text-ink-soft font-sans">{s.label}</div>
                  {i < stats.length - 1 && <div className="mt-3 h-px bg-line-soft" />}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 space-y-3 text-[15px] text-ink font-sans">
            {h.facts.map((f) => (
              <div key={f} className="flex items-center gap-3">
                <Icon id={/school/i.test(f) ? IC.gradCap : IC.balloon} size={22} className="text-ink" />
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* Co-hosts + details */}
        <div>
          <h3 className="text-[18px] font-medium text-ink font-sans">Co-Hosts</h3>
          <div className="mt-4 grid grid-cols-2 gap-y-4 lg:grid-cols-3">
            {h.coHosts.map((c) => (
              <CoHostAvatar key={c.name} listing={listing} coHost={c} />
            ))}
          </div>

          <h3 className="mt-8 text-[18px] font-medium text-ink font-sans">Host details</h3>
          <p className="mt-3 text-[15px] text-ink font-sans">Response rate: {h.responseRate}</p>
          <p className="text-[15px] text-ink font-sans">{h.responseTime}</p>
          <button
            type="button"
            className="mt-5 rounded-lg bg-grey200 px-6 py-3 text-[15px] font-medium transition-colors duration-150 hover:bg-grey300 text-ink"
          >
            Message host
          </button>

          <div className="mt-6 flex items-start gap-3 text-[13px] text-ink-soft font-sans">
            <Icon id={IC.shield} size={22} className="shrink-0 text-ink" />
            To help protect your payment, always use Airbnb to send money and communicate with hosts.
          </div>
        </div>
      </div>
    </section>
  )
}
