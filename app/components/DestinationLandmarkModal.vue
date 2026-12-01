<script setup lang="ts">
import type { Destination } from '~/types'

const props = defineProps<{
  destination: Destination | null
}>()

const emit = defineEmits<{
  close: []
}>()

const { buildAffiliateUrl, promo } = useAffiliateUrl()
const { trackAffiliateClick, trackPromoCopy } = useTrack()
const { slides, loading, load, markImageError } = useLandmarkSlides()

const activeSlideIndex = ref(0)
const copied = ref(false)
const dialogEl = ref<HTMLElement | null>(null)
let lastFocused: HTMLElement | null = null
let copyTimer: ReturnType<typeof setTimeout> | undefined

const currentSlide = computed(() => slides.value[activeSlideIndex.value] ?? null)
const affiliateHref = computed(() =>
  props.destination ? buildAffiliateUrl(props.destination) : promo.baseUrl,
)

function prevSlide() {
  if (slides.value.length <= 1) return
  activeSlideIndex.value = (activeSlideIndex.value - 1 + slides.value.length) % slides.value.length
}

function nextSlide() {
  if (slides.value.length <= 1) return
  activeSlideIndex.value = (activeSlideIndex.value + 1) % slides.value.length
}

function close() {
  emit('close')
}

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
  trackPromoCopy(promo.code, 'promo_box')
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => (copied.value = false), 2000)
}

function onAgodaClick() {
  if (!props.destination) return
  trackAffiliateClick('kartu', props.destination.slug, 'Lihat Hotel di ' + props.destination.name)
}

function onKeydown(event: KeyboardEvent) {
  if (!props.destination) return
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    prevSlide()
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    nextSlide()
  }
}

watch(
  () => props.destination,
  (dest, prev) => {
    activeSlideIndex.value = 0
    copied.value = false
    void load(dest)

    if (dest && !prev) {
      lastFocused = document.activeElement as HTMLElement | null
      document.body.style.overflow = 'hidden'
      nextTick(() => dialogEl.value?.focus({ preventScroll: true }))
    } else if (!dest && prev) {
      document.body.style.overflow = ''
      nextTick(() => lastFocused?.focus())
    }
  },
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
  clearTimeout(copyTimer)
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <div
        v-if="destination"
        class="fixed inset-0 z-100 flex items-center justify-center bg-navy/65 p-3 sm:p-6"
        @click.self="close"
      >
        <div
          ref="dialogEl"
          tabindex="-1"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="'landmark-modal-title-' + destination.slug"
          class="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-lg bg-white shadow-raised outline-none"
        >
          <!-- Header ringkas -->
          <div class="flex items-start justify-between gap-4 border-b border-line px-5 py-3.5">
            <div class="min-w-0">
              <h2
                :id="'landmark-modal-title-' + destination.slug"
                class="t-h3 text-navy sm:text-[20px]"
              >
                {{ destination.name }},
                <span class="font-normal text-ink-muted">{{ destination.country }}</span>
              </h2>
              <p class="t-small mt-0.5 text-ink-muted">{{ destination.tagline }}</p>
            </div>

            <button
              type="button"
              class="flex size-11 shrink-0 items-center justify-center rounded-md border border-line bg-white text-ink transition-colors duration-150 hover:bg-surface hover:text-navy"
              aria-label="Tutup jendela landmark"
              @click="close"
            >
              <AppIcon name="close" :size="20" />
            </button>
          </div>

          <!-- Area slide landmark -->
          <div class="overflow-y-auto">
            <div class="relative aspect-16/10 w-full bg-navy">
              <img
                v-if="currentSlide"
                :key="currentSlide.src + '-' + activeSlideIndex"
                :src="currentSlide.src"
                :alt="currentSlide.alt"
                width="900"
                height="562"
                referrerpolicy="no-referrer"
                class="size-full object-cover"
                @error="markImageError(activeSlideIndex)"
              />

              <div
                class="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/15 to-transparent"
                aria-hidden="true"
              />

              <button
                v-if="slides.length > 1"
                type="button"
                class="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 items-center justify-center rounded-md bg-white/90 text-navy shadow-card transition-colors duration-150 hover:bg-white"
                aria-label="Landmark sebelumnya"
                @click="prevSlide"
              >
                <AppIcon name="chevron-left" :size="20" />
              </button>

              <button
                v-if="slides.length > 1"
                type="button"
                class="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 items-center justify-center rounded-md bg-white/90 text-navy shadow-card transition-colors duration-150 hover:bg-white"
                aria-label="Landmark berikutnya"
                @click="nextSlide"
              >
                <AppIcon name="chevron-right" :size="20" />
              </button>

              <div
                v-if="currentSlide"
                class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 py-4 text-white"
              >
                <div class="min-w-0">
                  <p class="text-[19px] font-bold leading-snug sm:text-[21px]">
                    {{ currentSlide.spot }}
                  </p>
                  <p class="mt-0.5 truncate text-[12px] text-white/85">
                    {{ currentSlide.credit }} · {{ currentSlide.license }}
                  </p>
                </div>

                <span
                  class="shrink-0 text-[13px] font-semibold tabular-nums text-white/95"
                  aria-live="polite"
                >
                  <template v-if="loading">Memuat...</template>
                  <template v-else>{{ activeSlideIndex + 1 }} / {{ slides.length }}</template>
                </span>
              </div>
            </div>

            <!-- Navigasi tab garis bawah antar-landmark -->
            <div
              v-if="slides.length > 1"
              class="flex overflow-x-auto border-b border-line bg-white px-5"
              role="tablist"
              :aria-label="'Daftar landmark di ' + destination.name"
            >
              <button
                v-for="(slide, idx) in slides"
                :key="slide.spot"
                type="button"
                role="tab"
                class="t-small min-h-11 shrink-0 border-b-2 px-3 py-2.5 font-semibold transition-colors duration-150 first:pl-0"
                :class="
                  activeSlideIndex === idx
                    ? 'border-accent text-navy'
                    : 'border-transparent text-ink-muted hover:text-ink'
                "
                :aria-selected="activeSlideIndex === idx"
                @click="activeSlideIndex = idx"
              >
                {{ idx + 1 }}. {{ slide.spot }}
              </button>
            </div>
          </div>

          <!-- Aksi kode promo + tombol ke Agoda -->
          <div class="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex items-center justify-between gap-3 sm:justify-start">
              <div class="flex items-baseline gap-2">
                <span class="t-caption text-ink-muted">Kode promo</span>
                <strong class="t-small tracking-wider text-navy tabular-nums">{{
                  promo.code
                }}</strong>
              </div>
              <button
                type="button"
                class="t-caption inline-flex min-h-11 items-center gap-1.5 rounded-sm border border-line bg-surface px-3 font-bold text-ink transition-colors duration-150 hover:border-accent"
                :class="copied ? 'border-success text-success' : ''"
                :aria-label="copied ? 'Kode promo tersalin' : 'Salin kode promo ' + promo.code"
                @click="copyCode"
              >
                <AppIcon :name="copied ? 'check' : 'copy'" :size="14" />
                {{ copied ? 'Tersalin' : 'Salin' }}
              </button>
            </div>

            <a
              :href="affiliateHref"
              target="_blank"
              rel="sponsored noopener noreferrer"
              class="t-body inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 font-bold text-white shadow-card transition-colors duration-150 hover:bg-accent-hover active:bg-accent-pressed"
              @click="onAgodaClick"
            >
              <span>Lihat Hotel di {{ destination.name }} </span>
              <AppIcon name="arrow-up-right" :size="18" :stroke-width="2.25" />
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
