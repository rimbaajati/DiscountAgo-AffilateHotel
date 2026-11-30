import type { AnalyticsEventName, AnalyticsEvents, CtaPlacement } from '~/types'

type TrackPayload = Record<string, string | number | boolean>

/**
 * Pembungkus analitik (PRD 9 & FR-11).
 * Tidak melakukan apa pun di server dan tidak memuat skrip apa pun sendiri,
 * sehingga tetap aman saat analitik belum dikonfigurasi.
 */
export function useTrack() {
  function push(event: AnalyticsEventName, payload: TrackPayload) {
    if (import.meta.server) return

    const w = window as Window & {
      plausible?: (event: string, options?: { props?: TrackPayload }) => void
      umami?: { track?: (event: string, data?: TrackPayload) => void }
      dataLayer?: TrackPayload[]
    }

    if (typeof w.plausible === 'function') {
      w.plausible(event, { props: payload })
      return
    }

    if (typeof w.umami?.track === 'function') {
      w.umami.track(event, payload)
      return
    }

    // Fallback: Google Tag Manager / GA4
    w.dataLayer = w.dataLayer || []
    w.dataLayer.push({ event, ...payload })
  }

  function track<K extends AnalyticsEventName>(event: K, props: AnalyticsEvents[K]) {
    push(event, props as unknown as TrackPayload)
  }

  return {
    track,
    trackAffiliateClick: (placement: CtaPlacement, destination: string, label: string) =>
      track('cta_click_affiliate', { placement, destination, label }),
    trackPromoCopy: (code: string, placement: CtaPlacement | 'promo_box' = 'promo_box') =>
      track('promo_copy', { code, placement }),
  }
}
