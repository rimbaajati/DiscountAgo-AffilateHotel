<script setup lang="ts">
import type { Category, CategoryId } from '~/types'

defineProps<{ categories: Category[] }>()
const emit = defineEmits<{ select: [CategoryId] }>()
</script>

<template>
  <div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
    <button
      v-for="category in categories"
      :key="category.id"
      type="button"
      class="group relative min-h-32 overflow-hidden rounded-[20px] text-left"
      @click="emit('select', category.id)"
    >
      <img
        :src="category.image.src"
        :alt="category.image.alt"
        :width="category.image.width"
        :height="category.image.height"
        loading="lazy"
        decoding="async"
        referrerpolicy="no-referrer"
        class="absolute inset-0 size-full object-cover transition-transform duration-250 group-hover:scale-105"
      />
      <div
        class="absolute inset-0 bg-linear-to-t from-navy/85 via-navy/35 to-transparent"
        aria-hidden="true"
      />
      <div class="relative flex h-full flex-col justify-end p-4">
        <p class="t-h3 text-white">{{ category.label }}</p>
        <p class="t-caption mt-0.5 text-white/80">{{ category.blurb }}</p>
        <span class="mt-2 inline-flex items-center gap-1 text-caption font-bold text-highlight">
          Lihat kota
          <AppIcon name="arrow-up-right" :size="13" :stroke-width="2.25" />
        </span>
      </div>
    </button>
  </div>
</template>
