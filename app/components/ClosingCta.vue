<script setup lang="ts">
const appConfig = useAppConfig()
const { buildAffiliateUrl } = useAffiliateUrl()
const { trackAffiliateClick } = useTrack()

const href = buildAffiliateUrl()
</script>

<template>
  <section class="mx-auto max-w-[1200px] px-4 lg:px-6" aria-labelledby="cta-title">
    <div class="overflow-hidden rounded-[24px] bg-navy px-6 py-12 text-center lg:px-12 lg:py-16">
      <h2 id="cta-title" class="t-h2 mx-auto max-w-2xl text-white">
        Siap cari hotel untuk liburan Anda?
      </h2>
      <p class="t-body mx-auto mt-3 max-w-xl text-white/80">
        Salin kode <strong class="tracking-[0.1em]">{{ appConfig.promo.code }}</strong>, lalu lanjut
        ke situs mitra. {{ appConfig.promo.termsNote }}
      </p>

      <div class="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <span class="t-h3 rounded-pill bg-white/10 px-5 py-2.5 tracking-[0.12em] text-highlight">
          {{ appConfig.promo.code }}
        </span>
        <AffiliateLink
          :href="href"
          label="Cari Hotel di Situs Mitra"
          placement="closing"
          @click="trackAffiliateClick('closing', 'semua', 'Cari Hotel di Situs Mitra')"
        />
      </div>
    </div>
  </section>
</template>
