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

const cardRef = ref<HTMLElement | null>(null)
const phoneRef = ref<HTMLElement | null>(null)
const stepsVisible = ref(false)
const phoneVisible = ref(false)

let observer: IntersectionObserver | undefined

function revealImmediately() {
  stepsVisible.value = true
  phoneVisible.value = true
}

onMounted(() => {
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    typeof IntersectionObserver === 'undefined'
  ) {
    revealImmediately()
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        if (entry.target === cardRef.value) stepsVisible.value = true
        if (entry.target === phoneRef.value) phoneVisible.value = true
        observer?.unobserve(entry.target)
      }
      if (stepsVisible.value && phoneVisible.value) observer?.disconnect()
    },
    { threshold: 0.25, rootMargin: '0px 0px -12% 0px' },
  )

  if (cardRef.value) observer.observe(cardRef.value)
  if (phoneRef.value) observer.observe(phoneRef.value)

  // Jika pengguna langsung membuka anchor di bawah atau sudah melewati bagian ini saat mount
  requestAnimationFrame(() => {
    const viewBottom = window.innerHeight
    if (cardRef.value && cardRef.value.getBoundingClientRect().top < viewBottom * 0.85) {
      stepsVisible.value = true
      observer?.unobserve(cardRef.value)
    }
    if (phoneRef.value && phoneRef.value.getBoundingClientRect().top < viewBottom * 0.85) {
      phoneVisible.value = true
      observer?.unobserve(phoneRef.value)
    }
  })

  onBeforeUnmount(() => observer?.disconnect())
})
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
      <!-- Mockup HP muncul naik halus dari tepi bawah saat mulai terlihat, lalu berhenti sejajar ujung atas kartu -->
      <div
        ref="phoneRef"
        class="order-2 mx-auto flex h-[205px] w-[185px] items-start overflow-hidden pt-1 sm:h-[225px] sm:w-[205px] lg:relative lg:order-1 lg:h-auto lg:w-full lg:pt-0"
      >
        <div
          class="w-full overflow-hidden rounded-t-[32px] shadow-[0_16px_34px_rgba(11,31,58,0.22)] transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform lg:absolute lg:inset-x-0 lg:top-0 lg:bottom-0 lg:rounded-t-[36px]"
          :class="
            phoneVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-12 opacity-0 lg:translate-y-20'
          "
          :style="{ transitionDelay: phoneVisible ? '120ms' : '0ms' }"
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
        ref="cardRef"
        class="order-1 rounded-[18px] border border-white/85 bg-white/65 p-4 shadow-[0_10px_28px_rgba(11,31,58,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl transition-[transform,opacity] duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-5 lg:order-2 lg:mb-5"
        :class="
          stepsVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0 lg:translate-y-6'
        "
      >
        <slot name="header" />

        <ol class="mt-3 grid gap-2 sm:grid-cols-2 lg:gap-2.5">
          <li
            v-for="(step, idx) in steps"
            :key="step.order"
            class="rounded-[14px] border border-white/85 bg-white/75 px-3.5 py-2.5 shadow-[0_4px_14px_rgba(11,31,58,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            :class="stepsVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
            :style="{ transitionDelay: stepsVisible ? `${220 + idx * 140}ms` : '0ms' }"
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
