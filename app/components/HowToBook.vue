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
</script>

<template>
  <div
    class="relative overflow-hidden rounded-[24px] border border-sky/80 bg-linear-to-br from-[#8ec5e8]/65 via-[#e8f6ff]/85 to-[#f5d39f]/65 p-3.5 shadow-raised sm:rounded-[28px] sm:p-6 lg:p-8 xl:p-10"
  >
    <!-- Lengkung geometris tipis bergaya banner perjalanan -->
    <div
      class="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full border border-white/45 bg-white/20"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -right-16 -bottom-28 size-96 rounded-full border border-white/50 bg-white/15"
      aria-hidden="true"
    />

    <div
      class="relative grid items-center gap-6 lg:grid-cols-[245px_minmax(0,1fr)] lg:gap-9 xl:grid-cols-[260px_minmax(0,1fr)]"
    >
      <!-- Mockup HP beranimasi menampilkan Hero versi mobile -->
      <div class="mx-auto w-[190px] sm:w-[235px] lg:w-full">
        <div class="phone-float">
          <img
            :src="previewSrc"
            :alt="previewAlt"
            :width="previewWidth"
            :height="previewHeight"
            loading="lazy"
            decoding="async"
            class="h-auto w-full drop-shadow-[0_24px_38px_rgba(11,31,58,0.28)] transition-transform duration-300 hover:scale-[1.02]"
          />
        </div>
      </div>

      <!-- Kotak glassmorphism menampung judul & 4 langkah -->
      <div
        class="rounded-[20px] border border-white/85 bg-white/65 p-4 shadow-[0_12px_36px_rgba(11,31,58,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl sm:rounded-[22px] sm:p-6 lg:p-7"
      >
        <slot name="header" />

        <ol class="mt-5 grid gap-3.5 sm:grid-cols-2 lg:gap-4">
          <li
            v-for="(step, i) in steps"
            :key="step.order"
            data-reveal
            :style="{ '--reveal-delay': i * 70 + 'ms' }"
            class="rounded-[16px] border border-white/85 bg-white/75 p-4 shadow-[0_4px_16px_rgba(11,31,58,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90"
          >
            <div class="flex items-center gap-3">
              <span
                class="t-body flex size-10 shrink-0 items-center justify-center rounded-full bg-accent font-extrabold text-white shadow-card ring-4 ring-white/85"
              >
                {{ step.order }}
              </span>
              <h3 class="t-body font-bold text-navy">{{ step.title }}</h3>
            </div>
            <p class="t-small mt-2.5 text-ink-muted">{{ step.description }}</p>
          </li>
        </ol>
      </div>
    </div>
  </div>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .phone-float {
    animation: phone-float 5.2s ease-in-out infinite;
  }

  .phone-float:hover {
    animation-play-state: paused;
  }
}

@keyframes phone-float {
  0%,
  100% {
    transform: translateY(0) rotate(-1deg);
  }
  50% {
    transform: translateY(-8px) rotate(0.6deg);
  }
}
</style>
