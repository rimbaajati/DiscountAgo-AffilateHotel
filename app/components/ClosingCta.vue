<script setup lang="ts">
const { promo, buildAffiliateUrl } = useAffiliateUrl()
const { trackAffiliateClick, trackPromoCopy } = useTrack()

const copied = ref(false)
let copyTimeout: ReturnType<typeof setTimeout> | undefined

onBeforeUnmount(() => {
  clearTimeout(copyTimeout)
})

const href = computed(() => buildAffiliateUrl())

async function copyCode() {
  try {
    await navigator.clipboard.writeText(promo.code)
  } catch {
    const el = document.createElement('textarea')
    el.value = promo.code
    el.setAttribute('readonly', '')
    el.style.position = 'absolute'
    el.style.left = '-9999px'
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
  }
  copied.value = true
  trackPromoCopy(promo.code, 'closing')
  clearTimeout(copyTimeout)
  copyTimeout = setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <div class="relative isolate overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-44 lg:pb-24">
    <img
      src="/img/nusapenida.jpg"
      alt="Pemandangan tebing dan pantai berair biru di Nusa Penida, Bali"
      width="6000"
      height="4000"
      loading="lazy"
      decoding="async"
      class="absolute inset-0 -z-20 size-full object-cover object-center"
    />

    <!-- Overlay gelap melandai perlahan dari atas agar tidak membentuk garis abu-abu -->
    <div class="cta-scrim pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

    <!-- Bleed atas panjang & landai menyatu mulus ke bg-white section di atas -->
    <div
      class="cta-fog-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 sm:h-36 lg:h-52"
      aria-hidden="true"
    />

    <!-- Slot section di atas CTA yang berbagi latar belakang foto yang sama -->
    <slot name="top" />

    <section
      class="mx-auto mt-12 max-w-[1320px] px-4 text-center sm:mt-14 lg:mt-20 lg:px-6"
      aria-labelledby="cta-title"
    >
      <h2
        id="cta-title"
        class="mx-auto max-w-3xl text-[25px] leading-tight font-bold text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-[34px] lg:text-[40px]"
      >
        Siap Berangkat?
        <span class="font-['Jawa_Palsu',sans-serif] font-normal tracking-wide text-[#ecc064]">
          Jangan Lupa Kodenya.
        </span>
      </h2>

      <p class="t-body mx-auto mt-3.5 max-w-xl text-white/85">
        Salin kode promo ini, buka situs mitra, dan amankan hotel liburan Natal &amp; Tahun Baru
        Anda hari ini juga. {{ promo.termsNote }}
      </p>

      <!-- Kotak kode promo dengan border garis putus-putus emas seperti referensi -->
      <div class="mt-7 flex justify-center">
        <div
          class="inline-flex flex-wrap items-center justify-center gap-4 rounded-[16px] border border-dashed border-[#ecc064]/55 bg-[#071f1d]/55 px-5 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-md sm:gap-6 sm:px-7 sm:py-4"
        >
          <span
            class="text-[22px] font-extrabold tracking-[0.14em] text-white tabular-nums uppercase sm:text-[26px]"
          >
            {{ promo.code }}
          </span>

          <button
            type="button"
            class="t-small inline-flex min-h-11 items-center gap-2 rounded-pill px-5 font-bold shadow-card transition-colors duration-150"
            :class="
              copied ? 'bg-mint text-accent-text' : 'bg-[#e5b04b] text-navy hover:bg-[#f0be5b]'
            "
            :aria-label="copied ? 'Kode promo tersalin' : 'Salin kode promo ' + promo.code"
            @click="copyCode"
          >
            <AppIcon :name="copied ? 'check' : 'copy'" :size="16" :stroke-width="2.25" />
            {{ copied ? 'Tersalin' : 'Salin Kode' }}
          </button>
        </div>
      </div>

      <!-- Dua tombol aksi di bawah kotak kode -->
      <div
        class="mx-auto mt-6 flex max-w-xs flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-3.5"
      >
        <a
          :href="href"
          target="_blank"
          rel="sponsored noopener noreferrer"
          class="t-small inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-pill bg-[#e5b04b] px-6 font-bold text-navy shadow-card transition-colors duration-150 hover:bg-[#f0be5b] sm:w-auto"
          @click="trackAffiliateClick('closing', 'semua', 'Pesan Hotel di Situs Mitra')"
        >
          Pesan Hotel di Situs Mitra
        </a>

        <a
          href="#destinasi"
          class="t-small inline-flex min-h-11 w-full items-center justify-center rounded-pill border border-white/35 bg-white/5 px-6 font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-white/70 hover:bg-white/15 sm:w-auto"
        >
          Lihat Destinasi Lagi
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cta-scrim {
  background: linear-gradient(
    180deg,
    rgba(4, 27, 26, 0.08) 0%,
    rgba(4, 27, 26, 0.42) 14%,
    rgba(7, 35, 34, 0.68) 28%,
    rgba(7, 35, 34, 0.72) 65%,
    rgba(6, 28, 44, 0.82) 100%
  );
}

.cta-fog-top {
  background: linear-gradient(
    180deg,
    #fff 0%,
    rgba(255, 255, 255, 0.96) 14%,
    rgba(255, 255, 255, 0.82) 32%,
    rgba(255, 255, 255, 0.54) 52%,
    rgba(255, 255, 255, 0.24) 74%,
    rgba(255, 255, 255, 0.06) 90%,
    rgba(255, 255, 255, 0) 100%
  );
}
</style>
