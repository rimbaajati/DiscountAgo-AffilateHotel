export type Region = 'indonesia' | 'asia' | 'eropa' | 'amerika' | 'afrika' | 'oseania'

export type CategoryId = 'pantai-alam' | 'kota' | 'budaya-sejarah' | 'sejuk-kuliner'

export interface Category {
  id: CategoryId
  label: string
  blurb: string
  image: { src: string; alt: string; width: number; height: number }
}

export interface DestinationImage {
  src: string
  alt: string
  width: number
  height: number
  objectPosition?: string
  scale?: number
}

export interface Destination {
  slug: string
  name: string
  country: string
  region: Region
  categories: CategoryId[]
  tagline: string
  spots: string[]
  image: DestinationImage
  cityId?: string
}

export interface FlightRoute {
  id: string
  slug: string
  country: string
  origin: string
  destination: string
  subtitle: string
  image: DestinationImage
}

export interface PromoConfig {
  code: string
  summary: string
  validFrom?: string
  validUntil?: string
  termsNote: string
  baseUrl: string
  cityParam?: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface Step {
  order: number
  title: string
  description: string
}

export interface Tip {
  id: string
  title: string
  description: string
  icon?: string
}

export interface Reason {
  id: string
  title: string
  description: string
  icon: string
}

export interface NavItem {
  id: string
  label: string
  href: string
}

export interface HeroShortcut {
  id: string
  label: string
  href: string
  icon: string
}

export type CtaPlacement = 'hero' | 'kartu' | 'sticky' | 'footer' | 'closing' | 'promobar'

export interface AnalyticsEvents {
  promo_copy: { code: string; placement: CtaPlacement | 'promo_box' }
  cta_click_affiliate: { placement: CtaPlacement; destination: string; label: string }
  filter_change: { category: CategoryId | 'semua' | 'region' }
  search_destination: { query_length: number; results: number }
  faq_open: { faq_id: string }
  nav_click: { target: string }
}

export type AnalyticsEventName = keyof AnalyticsEvents
