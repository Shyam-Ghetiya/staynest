import type { Listing } from '../types'
import { img } from '../lib/assets'
import { buildTourSections } from '../lib/tour'
import { PhotoImage } from './PhotoImage'
import { IconGrid } from './icons'

/**
 * 5-image hero grid: one large tile + a 2×2 cluster. Clicking a tile opens the Photo Tour scrolled to its category.
 */
export function HeroPhotoGrid({
  listing,
  onOpenTour,
}: {
  listing: Listing
  onOpenTour: (sectionIndex?: number) => void
}) {
  const sections = buildTourSections(listing)
  const tiles = HERO_CATEGORIES.map((category) => {
    const sectionIndex = sections.findIndex((s) => s.category === category)
    const section = sections[sectionIndex]
    return section?.photos[0] ? { photo: section.photos[0], sectionIndex } : null
  }).filter((tile): tile is { photo: string; sectionIndex: number } => tile !== null)

  return (
    <section id="photos" className="relative mt-6 scroll-mt-20">
      <div className="grid aspect-[1120/494] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-xl">
        {tiles.map((tile, i) => (
          <button
            key={tile.photo}
            type="button"
            onClick={() => onOpenTour(tile.sectionIndex)}
            aria-label={`${listing.title} image ${i + 1}`}
            className={`group relative transition-[scale] duration-100 ease-abnb active:scale-[.997] ${
              i === 0 ? 'col-span-2 row-span-2' : ''
            }`}
          >
            <PhotoImage src={img(listing.assetBase, tile.photo)} alt="" className="h-full w-full" />
            {/* hover dim overlay (reference: :after rgba(0,0,0,.06–.1)) */}
            <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/[0.06]" />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onOpenTour()}
        className="absolute bottom-6 right-6 flex items-center gap-2 rounded-lg border border-ink bg-white px-[15px] py-[7px] text-[12px] font-medium leading-4 shadow-[0_2px_8px_#00000026] transition-[background,scale] duration-150 ease-abnb hover:bg-grey100 active:scale-[.96]"
      >
        <IconGrid size={14} />
        Show all photos
      </button>
    </section>
  )
}

const HERO_CATEGORIES = ['Living room 1', 'Bedroom', 'Full kitchen', 'Pool', 'Exterior']
