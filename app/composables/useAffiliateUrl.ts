import type { Destination, PromoConfig } from '~/types'

/**
 * Satu-satunya tempat membangun tautan afiliasi (PRD 8.4).
 * Bila mitra mendukung parameter kota, isi `promo.cityParam` di app.config.ts
 * dan tambahkan `cityId` pada destinasi terkait.
 */
export function useAffiliateUrl() {
  const appConfig = useAppConfig()
  const promo = appConfig.promo as PromoConfig & { cityParam?: string }
  const flightPromo = (appConfig.flightPromo ?? promo) as { code: string; baseUrl?: string }

  function buildAffiliateUrl(destination?: (Destination & { cityId?: string }) | null): string {
    try {
      const url = new URL(promo.baseUrl)
      if (destination?.cityId && promo.cityParam) {
        url.searchParams.set(promo.cityParam, destination.cityId)
      }
      return url.toString()
    } catch {
      // baseUrl belum berupa URL absolut: kembalikan apa adanya agar tidak mematahkan build
      return promo.baseUrl
    }
  }

  return { buildAffiliateUrl, promo, flightPromo }
}
