import { useEffect, useState } from 'react'
import type { Listing } from '../types'
import { money } from '../lib/format'
import { IconStar } from './icons'

const TABS = [
  { id: 'photos', label: 'Photos' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'location', label: 'Location' },
]

/**
 * Fixed sub-nav that slides down once the hero scrolls away (matches the reference's
 * translateY(-100%)→0 + fade). Scroll-spy underlines the section currently in view;
 * clicking a tab smooth-scrolls to it.
 */
export function StickyNavBar({ listing, onReserve }: { listing: Listing; onReserve: () => void }) {
  const [shown, setShown] = useState(false)
  const [active, setActive] = useState('photos')

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = TABS.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-96px 0px -60% 0px', threshold: [0, 0.25, 0.5] },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div
      className={`fixed inset-x-0 top-0 z-40 border-b border-line-soft bg-white transition-[translate,opacity] duration-[250ms] ease-abnb ${
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <div className="mx-auto flex h-[66px] max-w-page items-center justify-between px-20">
        <nav className="flex gap-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => go(t.id)}
              tabIndex={shown ? 0 : -1}
              aria-current={active === t.id ? 'true' : undefined}
              className="relative px-2 py-[22px] text-[14px] font-medium text-ink transition-colors duration-150 hover:text-black"
            >
              {t.label}
              <span
                className={`absolute inset-x-2 bottom-3 h-0.5 bg-ink transition-opacity duration-150 ${
                  active === t.id ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="text-right leading-tight">
            <div className="text-[15px]">
              <span className="font-medium">{money(listing.booking.currency, listing.booking.totalPrice)}</span>{' '}
              <span className="text-[13px]">for {listing.booking.nights} nights</span>
            </div>
            <div className="flex items-center justify-end gap-1 text-[13px]">
              <IconStar size={11} /> {listing.rating} · {listing.reviewsCount} reviews
            </div>
          </div>
          <button
            type="button"
            tabIndex={shown ? 0 : -1}
            onClick={onReserve}
            className="inline-flex h-10 items-center rounded-pill px-5 text-[14px] font-medium text-white transition-[scale] duration-150 ease-abnb active:scale-[.97]"
            style={{ background: 'var(--reserve-gradient)' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--reserve-gradient-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--reserve-gradient)')}
          >
            Reserve
          </button>
        </div>
      </div>
    </div>
  )
}
