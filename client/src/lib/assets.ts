import type { Listing } from '../types'

/** Resolves a listing-relative photo path to a full public URL. */
export function photoUrl(listing: Listing, path: string): string {
  return `${listing.assetBase}${path}`
}

export const img = (assetBase: string, path: string) => `${assetBase}${path}`

export const chipIcon = (assetBase: string, icon: string) => `${assetBase}/chips/${icon}.png`

export const uiIcon = (assetBase: string, file: string) => `${assetBase}/ui/${file}`
