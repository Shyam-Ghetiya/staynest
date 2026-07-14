import { useState } from 'react'
import type { Listing } from '../types'
import { img, chipIcon, uiIcon } from '../lib/assets'
import { FeatureIcon } from './featureIcons'
import { Star } from './StarRating'

function RatingSummary({ listing }: { listing: Listing }) {
  return (
    <div className="flex flex-col items-center py-4 text-center">
      <div className="flex items-end justify-center gap-2">
        <img src={uiIcon(listing.assetBase, 'laurel-left.png')} alt="" className="h-24 w-auto" />
        <span className="text-[100px] font-medium leading-[0.9] text-ink font-sans">{listing.rating}</span>
        <img src={uiIcon(listing.assetBase, 'laurel-right.png')} alt="" className="h-24 w-auto" />
      </div>
      <h3 className="mt-4 text-[22px] font-medium text-ink font-sans">Guest favourite</h3>
      <p className="mt-2 max-w-md text-[16px] text-ink-soft">
        This home is a guest favourite based on ratings, reviews and reliability
      </p>
      <button type="button" className="mt-3 text-[14px] font-medium underline text-ink">
        How reviews work
      </button>
    </div>
  )
}

function CategoryBreakdown({ listing }: { listing: Listing }) {
  const { distribution, categories } = listing.ratingBreakdown
  return (
    <div className="mt-10 hidden divide-x divide-line pb-4 pt-2 lg:grid lg:grid-cols-[1.4fr_repeat(6,1fr)]">
      <div className="px-6">
        <div className="text-[14px] font-medium text-ink">Overall rating</div>
        <div className="mt-3 space-y-1">
          {distribution.map((row) => (
            <div key={row.stars} className="flex items-center gap-2 text-[12px] text-ink-soft">
              <span className="w-2 text-right">{row.stars}</span>
              <span className="h-1 flex-1 overflow-hidden rounded-full bg-line">
                <span className="block h-full rounded-full bg-ink" style={{ width: `${row.value * 100}%` }} />
              </span>
            </div>
          ))}
        </div>
      </div>
      {categories.map((c) => (
        <div key={c.label} className="flex min-h-[130px] flex-col px-6">
          <div className="mb-3 text-[14px] font-medium text-ink">{c.label}</div>
          <div className="text-[18px] font-medium text-ink">{c.score.toFixed(1)}</div>
          <FeatureIcon name={c.icon} size={32} className="mt-2 text-ink" />
        </div>
      ))}
    </div>
  )
}

function ChipRow({ listing }: { listing: Listing }) {
  return (
    <div className="mt-4 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {listing.reviewChips.map((chip) => (
        <div
          key={chip.label}
          className="flex shrink-0 items-center gap-2 rounded-2xl border border-line py-[13px] pl-[14px] pr-[18px] text-[14px]"
        >
          <img src={chipIcon(listing.assetBase, chip.icon)} alt="" className="h-5 w-5 shrink-0 object-contain" />
          <span className="whitespace-nowrap font-medium text-ink">
            {chip.label} <span className="ml-0.5 font-normal text-ink-soft">{chip.count}</span>
          </span>
        </div>
      ))}
    </div>
  )
}

function Avatar({ listing, review }: { listing: Listing; review: Listing['reviews'][number] }) {
  if (review.avatar) {
    return <img src={img(listing.assetBase, review.avatar)} alt="" className="h-[42px] w-[42px] rounded-full object-cover" />
  }
  return (
    <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-grey300 text-[18px] font-medium text-ink">
      {review.name.charAt(0)}
    </span>
  )
}

function ReviewCard({ listing, review }: { listing: Listing; review: Listing['reviews'][number] }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = review.text.length > 180
  return (
    <div>
      <div className="flex items-center gap-3">
        <Avatar listing={listing} review={review} />
        <div>
          <div className="text-[15px] font-medium text-ink">{review.name}</div>
          <div className="text-[13px] text-ink-soft">{review.tenure}</div>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-[13px] text-ink">
        <span className="flex gap-0.5">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} size={10} />
          ))}
        </span>
        <span aria-hidden>·</span>
        <span>{review.date}</span>
      </div>
      <p className={`mt-2 text-[15px] leading-[1.4] text-ink ${expanded || !isLong ? '' : 'line-clamp-4'}`}>
        {review.text}
      </p>
      {isLong && (
        <button type="button" onClick={() => setExpanded((v) => !v)} className="mt-1 text-[15px] font-medium underline text-ink">
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  )
}

/** ReviewsSection block — laurel "4.95" header, category-score row, review chips, and
 *  a grid of review cards, mirroring the reference. */
export function ReviewsSection({ listing }: { listing: Listing }) {
  return (
    <section id="reviews" className="scroll-mt-20 border-t border-line-soft py-12">
      <RatingSummary listing={listing} />
      <CategoryBreakdown listing={listing} />
      <ChipRow listing={listing} />

      <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-2">
        {listing.reviews.map((r) => (
          <ReviewCard key={r.name} listing={listing} review={r} />
        ))}
      </div>

      <button
        type="button"
        className="mt-10 rounded-lg border border-ink px-6 py-3 text-[16px] font-medium transition-[background,scale] duration-150 ease-abnb hover:bg-grey100 active:scale-[.98] text-ink"
      >
        Show all {listing.reviewsCount} reviews
      </button>
    </section>
  )
}
