import type { Listing } from '../types'

export interface TourPhoto {
  src: string
  category: string
}

export interface TourSection {
  category: string
  subtitle: string
  photos: string[]
  /** Index of this section's first photo within the flat list (for the PhotoLightbox). */
  offset: number
}

/**
 * Splits the flat photo list into the Photo Tour's titled sections using each
 * tour entry's `count`, tracking each section's starting offset in the flat list.
 */
export function buildTourSections(listing: Listing): TourSection[] {
  const sections: TourSection[] = []
  let offset = 0
  for (const entry of listing.photoTour) {
    const photos = listing.photos.slice(offset, offset + entry.count)
    sections.push({ category: entry.category, subtitle: entry.subtitle, photos, offset })
    offset += entry.count
  }
  return sections
}

/** The flat, ordered list of every photo with its category — paged by the PhotoLightbox. */
export function buildFlatPhotos(listing: Listing): TourPhoto[] {
  return buildTourSections(listing).flatMap((s) =>
    s.photos.map((p) => ({ src: `${listing.assetBase}${p}`, category: s.category })),
  )
}

export type MosaicRow = { kind: 'big'; photos: [string] } | { kind: 'pair'; photos: [string, string] }

/**
 * Lays a section's photos out as repeating rows of (1 big + 2 small). A trailing
 * remainder of two becomes a small pair and a remainder of one becomes a lone big
 * tile — so the final row never leaves an empty cell, whatever the photo count.
 */
export function buildMosaicRows(photos: string[]): MosaicRow[] {
  const rows: MosaicRow[] = []
  let i = 0
  while (i < photos.length) {
    const left = photos.length - i
    if (left === 1) {
      rows.push({ kind: 'big', photos: [photos[i]] })
      i += 1
    } else if (left === 2) {
      rows.push({ kind: 'pair', photos: [photos[i], photos[i + 1]] })
      i += 2
    } else {
      rows.push({ kind: 'big', photos: [photos[i]] })
      rows.push({ kind: 'pair', photos: [photos[i + 1], photos[i + 2]] })
      i += 3
    }
  }
  return rows
}
