<script setup lang="ts">
import type { Tip } from '~/types'

defineProps<{ tips: Tip[] }>()
</script>

<template>
  <ScrollCarousel :items="tips" label="Tips hemat" item-width="tip">
    <template #default="{ item }">
      <article class="h-full rounded-md border border-line bg-white p-4 shadow-card">
        <span class="flex size-10 items-center justify-center rounded-full bg-mint text-secondary">
          <AppIcon :name="item.icon ?? 'sparkles'" :size="20" />
        </span>
        <h3 class="t-body mt-3 font-bold">{{ item.title }}</h3>
        <p class="t-small mt-1 text-ink-muted">{{ item.description }}</p>
      </article>
    </template>
  </ScrollCarousel>
</template>
