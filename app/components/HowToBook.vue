<script setup lang="ts">
import type { Step } from '~/types'

withDefaults(
  defineProps<{
    steps: Step[]
    previewSrc?: string
    previewAlt?: string
    previewWidth?: number
    previewHeight?: number
  }>(),
  {
    previewSrc: '/img/hero-mobile-mockup.png',
    previewAlt: 'Pratinjau Hero section DISCOUNTAGO di tampilan mobile',
    previewWidth: 503,
    previewHeight: 1024,
  },
)

const bannerRef = ref<HTMLElement | null>(null)
const progress = ref(1)

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v))
}

const cardP = computed(() => clamp01(progress.value / 0.72))
const phoneP = computed(() => clamp01((progress.value - 0.06) / 0.88))

function stepP(idx: number): number {
  return clamp01((progress.value - idx * 0.08) / 0.68)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    progress.value = 1
    return
  }

  let raf = 0

  function measure() {
    raf = 0
    const el = bannerRef.value
    if (!el) return
    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight || 1
    // Masuk saat mendekati viewport -> penuh di area baca -> turun & menghilang saat ditinggalkan ke atas
    const enter = clamp01((vh * 0.96 - rect.top) / (vh * 0.5))
    const leave = clamp01((rect.bottom - vh * 0.04) / (vh * 0.44))
    progress.value = Math.min(enter, leave)
  }

  function onScroll() {
    if (!raf) raf = requestAnimationFrame(measure)
  }

  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })

  onBeforeUnmount(() => {
    if (raf) cancelAnimationFrame(raf)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })
})
</script>

<template>
  <div
    ref="bannerRef"
    class="relative overflow-hidden rounded-[24px] border border-sky/80 bg-linear-to-br from-[#8ec5e8]/65 via-[#e8f6ff]/85 to-[#f5d39f]/65 px-3.5 pt-4 pb-0 shadow-raised sm:rounded-[28px] sm:px-6 sm:pt-5 lg:px-8 lg:pt-5 xl:px-10"
  >
    <!-- Lengkung geometris tipis bergaya banner perjalanan -->
    <div
      class="pointer-events-none absolute -top-28 -left-28 size-64 rounded-full border border-white/40 bg-white/15"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -right-16 -bottom-28 size-88 rounded-full border border-white/45 bg-white/15"
      aria-hidden="true"
    />

    <div
      class="relative grid items-end gap-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-stretch lg:gap-7 xl:grid-cols-[235px_minmax(0,1fr)]"
    >
      <!-- Mockup HP naik mengikuti scroll saat masuk, lalu turun lagi saat section mulai ditinggalkan -->
      <div
        class="order-2 mx-auto flex h-[205px] w-[185px] items-start overflow-hidden pt-1 sm:h-[225px] sm:w-[205px] lg:relative lg:order-1 lg:h-auto lg:w-full lg:pt-0"
      >
        <div
          class="howto-phone w-full overflow-hidden rounded-t-[32px] shadow-[0_16px_34px_rgba(11,31,58,0.22)] will-change-[transform,opacity] lg:absolute lg:inset-x-0 lg:top-0 lg:bottom-0 lg:rounded-t-[36px]"
          :style="{
            opacity: phoneP,
            '--phone-inv': (1 - phoneP).toFixed(4),
          }"
        >
          <img
            :src="previewSrc"
            :alt="previewAlt"
            :width="previewWidth"
            :height="previewHeight"
            loading="lazy"
            decoding="async"
            class="block h-auto w-full"
          />
        </div>
      </div>

      <!-- Kotak glassmorphism ringkas menampung judul & 4 langkah -->
      <div
        class="order-1 rounded-[18px] border border-white/85 bg-white/65 p-4 shadow-[0_10px_28px_rgba(11,31,58,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl will-change-[transform,opacity] sm:p-5 lg:order-2 lg:mb-5"
        :style="{
          opacity: cardP,
          transform: `translate3d(0, ${((1 - cardP) * 24).toFixed(1)}px, 0)`,
        }"
      >
        <slot name="header" />

        <ol class="mt-3 grid gap-2 sm:grid-cols-2 lg:gap-2.5">
          <li
            v-for="(step, idx) in steps"
            :key="step.order"
            class="rounded-[14px] border border-white/85 bg-white/75 px-3.5 py-2.5 shadow-[0_4px_14px_rgba(11,31,58,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md will-change-[transform,opacity]"
            :style="{
              opacity: stepP(idx),
              transform: `translate3d(0, ${((1 - stepP(idx)) * 18).toFixed(1)}px, 0)`,
            }"
          >
            <div class="flex items-center gap-2.5">
              <span
                class="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-extrabold text-white shadow-card ring-2 ring-white/85"
              >
                {{ step.order }}
              </span>
              <h3 class="text-[14px] leading-tight font-bold text-navy lg:text-[15px]">
                {{ step.title }}
              </h3>
            </div>
            <p class="mt-1 text-[12.5px] leading-snug text-ink-muted">{{ step.description }}</p>
          </li>
        </ol>
      </div>
    </div>
  </div>
</template>

<style scoped>
.howto-phone {
  transform: translate3d(0, calc(var(--phone-inv, 0) * 44px), 0);
}

@media (min-width: 1024px) {
  .howto-phone {
    transform: translate3d(0, calc(var(--phone-inv, 0) * 84px), 0);
  }
}
</style>
