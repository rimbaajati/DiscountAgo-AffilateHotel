<script setup lang="ts">
import { imageCredits } from '~/data/imageCredits'

useSeoMeta({
  title: 'Kredit Gambar: Afiliasi Hotel',
  description: 'Sumber, pemilik, dan lisensi setiap foto yang dipakai di situs ini.',
})
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-12 lg:px-6 lg:py-16">
    <h1 class="t-h2">Kredit Gambar</h1>

    <p class="t-body mt-4 text-ink-muted">
      Foto di situs ini berasal dari Wikimedia Commons dan dipakai sesuai lisensinya. Setiap gambar
      diperkecil dan dikompresi agar ringan; tidak dipangkas dan tidak diubah warnanya.
    </p>

    <ul class="mt-8 divide-y divide-line border-y border-line">
      <li v-for="credit in imageCredits" :key="credit.slot" class="py-5">
        <p class="t-small font-bold text-ink">{{ credit.subject }}</p>
        <p class="t-caption mt-1 text-ink-muted">
          {{ credit.author }} · {{ credit.license }} · {{ credit.modification }}
        </p>
        <a
          :href="credit.sourceUrl"
          target="_blank"
          rel="noopener nofollow"
          class="t-caption mt-2 inline-flex items-center gap-1 font-semibold text-accent-text underline underline-offset-4"
        >
          Lihat halaman asal di Wikimedia Commons
          <AppIcon name="arrow-up-right" :size="14" :stroke-width="2.25" />
        </a>
      </li>
    </ul>
  </div>
</template>
