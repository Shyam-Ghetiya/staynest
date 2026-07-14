// The shape of the listing document served by the API. One flat document that
// carries everything the page renders — no relational modelling needed here.

export interface Spec {
  guests: number
  bedrooms: number
  beds: number
  bathrooms: number
}

export interface Highlight {
  icon: string
  title: string
  text: string
}

export interface SleepingSpot {
  name: string
  detail: string
  photo: string
}

export interface Amenity {
  label: string
  available: boolean
}

export interface AmenityGroup {
  category: string
  items: Amenity[]
}

export interface Booking {
  currency: string
  totalPrice: number
  nights: number
  location: string
  dateRange: string
  checkIn: string
  checkOut: string
  guests: number
  freeCancellationBefore: string
  promo: { text: string; terms: string }
}

export interface RatingBreakdown {
  distribution: { stars: number; value: number }[]
  categories: { label: string; score: number; icon: string }[]
}

export interface ReviewChip {
  label: string
  count: number
  icon: string
}

export interface Review {
  name: string
  avatar: string | null
  tenure: string
  date: string
  rating: number
  text: string
}

export interface HostInfo {
  name: string
  avatar: string
  isVerified: boolean
  reviews: number
  rating: number
  yearsHosting: number
  facts: string[]
  responseRate: string
  responseTime: string
  coHosts: { name: string; avatar: string | null }[]
}

export interface ThingToKnow {
  title: string
  lines: string[]
}

export interface NearbyStay {
  title: string
  price: number
  rating: number
  photo: string | null
}

export interface TourSection {
  category: string
  subtitle: string
  count: number
}

export interface Listing {
  id: string
  title: string
  subtitle: string
  specs: Spec
  rating: number
  reviewsCount: number
  isGuestFavourite: boolean
  guestFavouriteBlurb: string
  assetBase: string
  hostSummary: { name: string; yearsHosting: number; avatar: string }
  highlights: Highlight[]
  translatedNotice: string
  description: string
  sleeping: SleepingSpot[]
  amenitiesPreview: Amenity[]
  amenitiesTotal: number
  amenitiesFull: AmenityGroup[]
  booking: Booking
  ratingBreakdown: RatingBreakdown
  reviewChips: ReviewChip[]
  reviews: Review[]
  location: {
    area: string
    exactNote: string
    neighbourhoodTitle: string
    neighbourhood: string
  }
  host: HostInfo
  thingsToKnow: ThingToKnow[]
  nearby: NearbyStay[]
  photoCategories: string[]
  photoTour: TourSection[]
  photos: string[]
}
