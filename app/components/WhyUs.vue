<script setup lang="ts">
import type { Reason } from '~/types'

defineProps<{ reasons: Reason[] }>()
</script>

<template>
  <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <li
      v-for="reason in reasons"
      :key="reason.id"
      class="rounded-md border border-line bg-white p-4 shadow-card"
    >
      <span class="flex size-10 items-center justify-center rounded-full bg-sky text-navy">
        <AppIcon :name="reason.icon" :size="20" />
      </span>
      <h3 class="t-body mt-3 font-bold">{{ reason.title }}</h3>
      <p class="t-small mt-1 text-ink-muted">{{ reason.description }}</p>
    </li>
  </ul>
</template>
