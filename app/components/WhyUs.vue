<script setup lang="ts">
import type { Reason } from '~/types'

defineProps<{ reasons: Reason[] }>()
</script>

<template>
  <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <li
      v-for="reason in reasons"
      :key="reason.id"
      class="rounded-[18px] border border-white/25 bg-[#071f1d]/45 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#071f1d]/55"
    >
      <span
        class="flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-[#ecc064] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md"
      >
        <AppIcon :name="reason.icon" :size="20" />
      </span>
      <h3 class="t-body mt-3.5 font-bold text-white">{{ reason.title }}</h3>
      <p class="t-small mt-1.5 text-white/80">{{ reason.description }}</p>
    </li>
  </ul>
</template>
