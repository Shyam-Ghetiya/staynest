import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Listing } from '../types'
import { buildTourSections, buildFlatPhotos } from '../lib/tour'
import { pushTrigger, popTrigger, clearTriggers } from '../lib/focusTrap'
import { PhotoTourView } from './PhotoTourView'
import { PhotoLightbox } from './PhotoLightbox'

const TOUR = 'PHOTO_TOUR_SCROLLABLE'
const ITEM_BASE = 1000 // offsets the flat photo index so the URL param reads nicely

/**
 * URL-driven overlays. `?modal=PHOTO_TOUR_SCROLLABLE` opens the Photo Tour
 * (optionally scrolled to `&tourAt=<sectionIndex>`); adding `&modalItem=<id>`
 * layers the PhotoLightbox on top. Driving both from the URL keeps Back/Forward and
 * shareable deep links working, as on the reference.
 */
export function OverlayManager({ 
  listing, 
  isSaved, 
  onToggleSave 
}: { 
  listing: Listing
  isSaved: boolean
  onToggleSave: () => void
}) {
  const [params, setParams] = useSearchParams()
  const sections = buildTourSections(listing)
  const flat = buildFlatPhotos(listing)

  const tourOpen = params.get('modal') === TOUR
  const tourAtParam = params.get('tourAt')
  const initialSectionIndex = tourAtParam != null ? Number(tourAtParam) : undefined
  const itemParam = params.get('modalItem')
  const index = itemParam != null ? Number(itemParam) - ITEM_BASE : -1
  const lightboxOpen = index >= 0 && index < flat.length

  const update = (mutate: (n: URLSearchParams) => void) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      mutate(next)
      return next
    })

  // Opening a photo from inside the tour pushes a nested focus trigger so that
  // "back to tour" restores focus to the tile and "close all" to the page.
  const openPhoto = (i: number) => {
    pushTrigger()
    update((n) => {
      n.set('modal', TOUR)
      n.set('modalItem', String(ITEM_BASE + i))
    })
  }
  const gotoPhoto = (i: number) => update((n) => n.set('modalItem', String(ITEM_BASE + i)))
  const backToTour = () => {
    update((n) => n.delete('modalItem'))
    popTrigger()
  }
  const closeAll = () => {
    update((n) => {
      n.delete('modal')
      n.delete('modalItem')
      n.delete('tourAt')
    })
    clearTriggers()
  }

  // Lock background scroll whenever an overlay is open.
  useEffect(() => {
    if (!tourOpen && !lightboxOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [tourOpen, lightboxOpen])

  // One Escape handler: PhotoLightbox → back to tour; tour → close.
  useEffect(() => {
    if (!tourOpen && !lightboxOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (lightboxOpen) backToTour()
      else closeAll()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourOpen, lightboxOpen])

  return (
    <>
      {tourOpen && (
        <PhotoTourView
          listing={listing}
          sections={sections}
          initialSectionIndex={initialSectionIndex}
          onOpenPhoto={openPhoto}
          onClose={closeAll}
          trapEnabled={!lightboxOpen}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
        />
      )}
      {lightboxOpen && (
        <PhotoLightbox
          photos={flat}
          index={index}
          onGoto={gotoPhoto}
          onBackToTour={backToTour}
          onClose={closeAll}
        />
      )}
    </>
  )
}
