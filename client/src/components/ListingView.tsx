import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Listing } from '../types'
import { pushTrigger } from '../lib/focusTrap'
import { SiteHeader } from './SiteHeader'
import { StickyNavBar } from './StickyNavBar'
import { ListingTitleBar } from './ListingTitleBar'
import { HeroPhotoGrid } from './HeroPhotoGrid'
import { ListingOverview } from './ListingOverview'
import { GuestFavouriteBadge } from './GuestFavouriteBadge'
import { HostByline } from './HostByline'
import { FeatureHighlights } from './FeatureHighlights'
import { ListingAbout } from './ListingAbout'
import { SleepingArrangement } from './SleepingArrangement'
import { AmenitiesSection } from './AmenitiesSection'
import { StayCalendar } from './StayCalendar'
import { PromoBanner } from './PromoBanner'
import { ReservePanel } from './ReservePanel'
import { ReviewsSection } from './ReviewsSection'
import { LocationPanel } from './LocationPanel'
import { HostPanel } from './HostPanel'
import { GoodToKnow } from './GoodToKnow'
import { NearbyStays } from './NearbyStays'
import { OverlayManager } from './OverlayManager'
import { ReserveNotice } from './ReserveNotice'

/**
 * Composes the full listing page. The Photo Tour / PhotoLightbox are URL-driven
 * (see OverlayManager); "Show all photos" just writes the modal search param.
 */
export function ListingView({ listing }: { listing: Listing }) {
  const [, setParams] = useSearchParams()
  const [toast, setToast] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showToast = () => {
    setToast(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(false), 2400)
  }

  const openTour = (sectionIndex?: number) => {
    pushTrigger()
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set('modal', 'PHOTO_TOUR_SCROLLABLE')
      if (sectionIndex != null) next.set('tourAt', String(sectionIndex))
      else next.delete('tourAt')
      return next
    })
  }

  return (
    <>
      <SiteHeader listing={listing} />
      <StickyNavBar listing={listing} onReserve={showToast} />

      <main className="mx-auto max-w-page px-20 pb-24">
        <ListingTitleBar listing={listing} />
        <HeroPhotoGrid listing={listing} onOpenTour={openTour} />

        <div className="grid grid-cols-1 gap-x-24 lg:grid-cols-[1fr_372px]">
          {/* Left content column */}
          <div className="min-w-0">
            <ListingOverview listing={listing} />
            <GuestFavouriteBadge listing={listing} />
            <HostByline listing={listing} />
            <FeatureHighlights listing={listing} />
            <ListingAbout listing={listing} />
            <SleepingArrangement listing={listing} />
            <AmenitiesSection listing={listing} />
            <StayCalendar listing={listing} />
          </div>

          {/* Sticky booking rail */}
          <aside className="hidden lg:block">
            <div className="sticky top-[66px] space-y-4 pt-8">
              <PromoBanner listing={listing} />
              <ReservePanel listing={listing} onReserve={showToast} />
              <button
                type="button"
                className="mx-auto flex items-center gap-2 py-2 text-[14px] text-ink-soft underline"
              >
                <span aria-hidden>⚑</span> Report this listing
              </button>
            </div>
          </aside>
        </div>

        {/* Full-width sections */}
        <ReviewsSection listing={listing} />
        <LocationPanel listing={listing} />
        <HostPanel listing={listing} />
        <GoodToKnow listing={listing} />
        <NearbyStays listing={listing} />
      </main>

      <OverlayManager listing={listing} />
      <ReserveNotice visible={toast} />
    </>
  )
}
