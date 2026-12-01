import { curatedLandmarks } from '~/data/landmarks'
import type { Destination } from '~/types'

export interface LandmarkSlide {
  spot: string
  src: string
  fallbackSrc: string
  alt: string
  credit: string
  license: string
  isLandmarkPhoto: boolean
}

export function buildCuratedSlides(destination: Destination): LandmarkSlide[] {
  const spots = destination.spots.length > 0 ? destination.spots : [destination.name]
  return spots.map((spot) => {
    const entry = curatedLandmarks[`${destination.slug}:${spot}`]
    if (entry) {
      return {
        spot,
        src: entry.src,
        fallbackSrc: destination.image.src,
        alt: entry.alt,
        credit: entry.credit,
        license: entry.license,
        isLandmarkPhoto: true,
      }
    }
    return {
      spot,
      src: destination.image.src,
      fallbackSrc: destination.image.src,
      alt: `${spot} di ${destination.name}, ${destination.country}`,
      credit: `${destination.name}, ${destination.country}`,
      license: 'Wikimedia Commons',
      isLandmarkPhoto: false,
    }
  })
}

export function useLandmarkSlides() {
  const slides = ref<LandmarkSlide[]>([])
  const loading = ref(false)

  function load(destination: Destination | null) {
    if (!destination) {
      slides.value = []
      loading.value = false
      return
    }
    slides.value = buildCuratedSlides(destination)
    loading.value = false
  }

  function markImageError(index: number) {
    const current = slides.value[index]
    if (!current || current.src === current.fallbackSrc) return
    slides.value = slides.value.map((s, i) =>
      i === index ? { ...s, src: s.fallbackSrc, isLandmarkPhoto: false } : s,
    )
  }

  return { slides, loading, load, markImageError }
}
