<script setup lang="ts">
import { destinations } from '~/data/destinations'
import type { Destination } from '~/types'

const { promo, buildAffiliateUrl } = useAffiliateUrl()
const { trackAffiliateClick, trackPromoCopy } = useTrack()

const copied = ref(false)
const citySlug = ref('semua')
let timeout: ReturnType<typeof setTimeout> | undefined
let blinkTimeout: ReturnType<typeof setTimeout> | undefined
let blinkResetTimeout: ReturnType<typeof setTimeout> | undefined
const blink = ref(false)

const isExpired = computed(
  () => !!promo.validUntil && new Date(promo.validUntil).getTime() < Date.now(),
)

const validUntilLabel = computed(() =>
  promo.validUntil
    ? new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(
        new Date(promo.validUntil),
      )
    : '',
)

const selectedCity = computed<Destination | null>(
  () => destinations.find((d) => d.slug === citySlug.value) ?? null,
)

const href = computed(() => buildAffiliateUrl(selectedCity.value))

onMounted(() => {
  blinkTimeout = setTimeout(() => {
    blink.value = true
    blinkResetTimeout = setTimeout(() => (blink.value = false), 700)
  }, 1500)
})

onBeforeUnmount(() => {
  clearTimeout(timeout)
  clearTimeout(blinkTimeout)
  clearTimeout(blinkResetTimeout)
})

async function copy() {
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
  trackPromoCopy(promo.code, 'promo_box')
  clearTimeout(timeout)
  timeout = setTimeout(() => (copied.value = false), 2000)
}

function onGo() {
  trackAffiliateClick('hero', citySlug.value, 'Cari Hotel')
}
</script>

<template>
  <div
    class="mx-auto w-full rounded-[24px] border-[4.5px] border-white/45 bg-white bg-clip-padding p-3.5 shadow-raised lg:rounded-pill lg:p-2 lg:pl-6"
    role="group"
    aria-labelledby="promo-title"
  >
    <h2 id="promo-title" class="sr-only">Kode promo dan pencarian hotel</h2>

    <div class="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-0">
      <!-- 1. Kode promo -->
      <div
        class="flex items-center justify-between gap-4 rounded-md border border-line/60 bg-surface px-4 py-2.5 lg:shrink-0 lg:rounded-none lg:border-0 lg:border-r lg:border-line lg:bg-transparent lg:py-1.5 lg:pl-0 lg:pr-5"
      >
        <div class="text-left">
          <p id="kode-label" class="text-[12px] font-medium text-ink-muted">Kode Promo</p>
          <p
            class="mt-0.5 text-[19px] font-bold leading-tight tracking-[0.08em] tabular-nums lg:text-[20px]"
            :class="isExpired ? 'text-ink-muted line-through' : 'text-navy'"
            aria-describedby="kode-label"
          >
            {{ promo.code }}
          </p>
        </div>

        <button
          type="button"
          class="t-small inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md border px-3.5 font-bold transition-colors duration-150"
          :class="[
            copied
              ? 'border-success bg-mint text-success'
              : 'border-accent/40 bg-mint/45 text-accent-text hover:border-accent hover:bg-mint',
            blink ? 'animate-[tap-blink_0.6s_var(--ease-out)_1]' : '',
          ]"
          :disabled="isExpired"
          :aria-label="copied ? 'Kode tersalin' : 'Salin kode promo ' + promo.code"
          @click="copy"
        >
          <AppIcon :name="copied ? 'check' : 'copy'" :size="15" />
          <span>{{ copied ? 'Tersalin' : 'Salin' }}</span>
        </button>
      </div>

      <!-- 2. Kota tujuan -->
      <div
        class="relative flex items-center rounded-md border border-line/60 bg-surface px-4 py-2.5 lg:min-w-0 lg:flex-1 lg:rounded-none lg:border-0 lg:border-r lg:border-line lg:bg-transparent lg:px-5 lg:py-1.5"
      >
        <div class="w-full text-left">
          <label for="kota-promo" class="block text-[12px] font-medium text-ink-muted">
            Kota Tujuan
          </label>
          <div class="relative mt-0.5 flex items-center">
            <select
              id="kota-promo"
              v-model="citySlug"
              class="w-full appearance-none rounded-sm bg-transparent pr-6 text-[15px] font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <option value="semua">Semua kota</option>
              <option v-for="d in destinations" :key="d.slug" :value="d.slug">
                {{ d.name }}, {{ d.country }}
              </option>
            </select>
            <AppIcon
              name="chevron-up"
              :size="16"
              class="pointer-events-none absolute right-0 rotate-180 text-ink-muted"
            />
          </div>
        </div>
      </div>

      <!-- 3. Berlaku sampai -->
      <div
        v-if="validUntilLabel"
        class="rounded-md border border-line/60 bg-surface px-4 py-2.5 text-left lg:shrink-0 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-5 lg:py-1.5"
      >
        <p class="text-[12px] font-medium text-ink-muted">Berlaku sampai</p>
        <p class="mt-0.5 whitespace-nowrap text-[15px] font-semibold text-navy">
          {{ validUntilLabel }}
        </p>
      </div>

      <!-- Tombol utama -->
      <a
        :href="href"
        target="_blank"
        rel="sponsored noopener noreferrer"
        class="t-body inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-md bg-accent px-6 font-bold text-white shadow-card transition-colors duration-150 hover:bg-accent-hover active:bg-accent-pressed lg:ml-1 lg:min-h-[54px] lg:w-auto lg:rounded-pill lg:px-7"
        :class="isExpired ? 'pointer-events-none opacity-50' : ''"
        @click="onGo"
      >
        <AppIcon name="search" :size="18" :stroke-width="2.25" />
        <span>Cari Hotel</span>
      </a>
    </div>

    <p v-if="isExpired" class="t-caption mt-2.5 rounded-sm bg-warning px-3 py-2 text-ink">
      Promo periode ini sudah berakhir.
    </p>
    <p class="sr-only" aria-live="polite">{{ copied ? 'Kode promo tersalin ke clipboard' : '' }}</p>
  </div>
</template>

<style>
@keyframes tap-blink {
  50% {
    transform: scale(1.04);
  }
}
</style>
