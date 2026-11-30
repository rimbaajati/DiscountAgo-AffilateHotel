<script setup lang="ts">
import type { Step } from '~/types'

defineProps<{ steps: Step[] }>()
</script>

<template>
  <div class="relative">
    <!-- Garis vertikal (mobile) -->
    <div
      class="absolute top-6 bottom-6 left-6 w-0.5 -translate-x-1/2 bg-line lg:hidden"
      aria-hidden="true"
    >
      <div class="step-line-v h-full w-full origin-top bg-sea-gradient" />
    </div>

    <!-- Garis horizontal (desktop) -->
    <div
      class="absolute top-6 right-[12.5%] left-[12.5%] hidden h-0.5 bg-line lg:block"
      aria-hidden="true"
    >
      <div class="step-line-h h-full w-full origin-left bg-sea-gradient" />
    </div>

    <ol class="relative grid gap-6 lg:grid-cols-4 lg:gap-6">
      <li
        v-for="(step, i) in steps"
        :key="step.order"
        data-reveal
        :style="{ '--reveal-delay': i * 70 + 'ms' }"
        class="flex items-start gap-4 lg:flex-col lg:items-center lg:text-center"
      >
        <span
          class="t-h3 flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-card ring-4 ring-sky"
          >{{ step.order }}</span
        >
        <div class="pt-1 lg:pt-0">
          <h3 class="t-h3">{{ step.title }}</h3>
          <p class="t-small mt-1 text-ink-muted">{{ step.description }}</p>
        </div>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.step-line-v,
.step-line-h {
  transform: scaleY(0);
  transform: scaleX(0);
}

/* Peningkatan bertahap: garis terisi mengikuti scroll seksi */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .step-line-v {
      animation: fill-y linear both;
      animation-timeline: view();
      animation-range: entry 10% cover 45%;
    }
    .step-line-h {
      animation: fill-x linear both;
      animation-timeline: view();
      animation-range: entry 10% cover 45%;
    }
  }
}

@supports not (animation-timeline: view()) {
  .step-line-v {
    transform: scaleY(1);
  }
  .step-line-h {
    transform: scaleX(1);
  }
}

@keyframes fill-y {
  from {
    transform: scaleY(0);
  }
  to {
    transform: scaleY(1);
  }
}

@keyframes fill-x {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}
</style>
