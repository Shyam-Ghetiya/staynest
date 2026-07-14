import { useState } from 'react'
import type { Listing } from '../types'
import { FeatureIcon } from './featureIcons'
import { AllAmenitiesDialog } from './AllAmenitiesDialog'
import { pushTrigger, popTrigger } from '../lib/focusTrap'

/** "What this place offers" preview grid + a button that opens the full modal. */
export function AmenitiesSection({ listing }: { listing: Listing }) {
  const [open, setOpen] = useState(false)

  const openModal = () => {
    pushTrigger()
    setOpen(true)
  }
  const closeModal = () => {
    setOpen(false)
    popTrigger()
  }

  return (
    <div id="amenities" className="scroll-mt-20 border-t border-line-soft py-8">
      <h2 className="text-[22px] font-medium leading-[26px] text-ink font-sans">What this place offers</h2>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
        {listing.amenitiesPreview.map((a) => (
          <div key={a.label} className={`flex items-center gap-4 ${a.available ? 'text-ink' : 'text-ink-soft'}`}>
            <FeatureIcon name={a.label} size={24} className="shrink-0" />
            <span className={`text-[16px] ${a.available ? '' : 'line-through text-ink-soft'}`}>{a.label}</span>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={openModal}
        className="mt-8 rounded-lg border border-ink px-6 py-3 text-[16px] font-medium transition-[background,scale] duration-150 ease-abnb hover:bg-grey100 active:scale-[.98]"
      >
        Show all {listing.amenitiesTotal} amenities
      </button>

      {open && <AllAmenitiesDialog listing={listing} onClose={closeModal} />}
    </div>
  )
}
