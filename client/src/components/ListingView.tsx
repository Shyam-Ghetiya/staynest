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
import { SaveNotice } from './SaveNotice'

/**
 * Composes the full listing page. The Photo Tour / PhotoLightbox are URL-driven
 * (see OverlayManager); "Show all photos" just writes the modal search param.
 */
export function ListingView({ listing }: { listing: Listing }) {
  const [, setParams] = useSearchParams()
  const [reserveToast, setReserveToast] = useState(false)
  const [saveToast, setSaveToast] = useState<{ visible: boolean; message: string }>({ 
    visible: false, 
    message: '' 
  })
  const [isSaved, setIsSaved] = useState(false)
  const reserveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showReserveToast = () => {
    setReserveToast(true)
    if (reserveTimer.current) clearTimeout(reserveTimer.current)
    reserveTimer.current = setTimeout(() => setReserveToast(false), 2400)
  }

  const showSaveToast = (message: string) => {
    setSaveToast({ visible: true, message })
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => setSaveToast({ visible: false, message: '' }), 2400)
  }

  const toggleSave = () => {
    const newSavedState = !isSaved
    setIsSaved(newSavedState)
    showSaveToast(newSavedState ? 'Added to wishlist' : 'Removed from wishlist')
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
      <StickyNavBar listing={listing} onReserve={showReserveToast} />

      <main className="mx-auto max-w-page px-20 pb-24">
        <ListingTitleBar listing={listing} isSaved={isSaved} onToggleSave={toggleSave} />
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
              <ReservePanel listing={listing} onReserve={showReserveToast} />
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

      <OverlayManager listing={listing} isSaved={isSaved} onToggleSave={toggleSave} />
      <ReserveNotice visible={reserveToast} />
      <SaveNotice visible={saveToast.visible} message={saveToast.message} />
    </>
  )
}
