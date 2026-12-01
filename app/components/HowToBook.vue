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
      <!-- Mockup HP statis rapi, sejajar dengan ujung atas kotak glassmorphism -->
      <div
        class="order-2 mx-auto flex h-[205px] w-[185px] items-start overflow-hidden pt-1 sm:h-[225px] sm:w-[205px] lg:relative lg:order-1 lg:h-auto lg:w-full lg:pt-0"
      >
        <div
          class="w-full overflow-hidden rounded-t-[32px] shadow-[0_16px_34px_rgba(11,31,58,0.22)] lg:absolute lg:inset-x-0 lg:top-0 lg:bottom-0 lg:rounded-t-[36px]"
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
        class="order-1 rounded-[18px] border border-white/85 bg-white/65 p-4 shadow-[0_10px_28px_rgba(11,31,58,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl sm:p-5 lg:order-2 lg:mb-5"
      >
        <slot name="header" />

        <ol class="mt-3 grid gap-2 sm:grid-cols-2 lg:gap-2.5">
          <li
            v-for="step in steps"
            :key="step.order"
            class="rounded-[14px] border border-white/85 bg-white/75 px-3.5 py-2.5 shadow-[0_4px_14px_rgba(11,31,58,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md"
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
