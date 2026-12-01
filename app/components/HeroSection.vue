<script setup lang="ts">
const appConfig = useAppConfig()

const heroImage = appConfig.hero.image
const shortcuts = appConfig.shortcuts
const activeShortcut = ref(shortcuts[0]?.id ?? '')

const { track } = useTrack()

function go(event: MouseEvent, id: string, hash: string) {
  const target = document.querySelector<HTMLElement>(hash)
  if (!target) return
  event.preventDefault()
  activeShortcut.value = id
  track('nav_click', { target: hash })
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(null, '', hash)
}
</script>

<template>
  <section id="hero" class="relative isolate -mt-16 overflow-hidden">
    <!-- Foto latar: elemen LCP, dimuat eager, tanpa animasi masuk -->
    <picture>
      <source media="(max-width: 639px)" :srcset="heroImage.mobile.src" />
      <img
        :src="heroImage.desktop.src"
        :alt="heroImage.alt"
        :width="heroImage.desktop.width"
        :height="heroImage.desktop.height"
        fetchpriority="high"
        decoding="async"
        class="hero-photo absolute inset-0 -z-20 size-full object-cover"
      />
    </picture>

    <!-- Overlay: navy pekat di atas, memudar, lalu kabut krem-putih di bawah -->
    <div class="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />

    <div
      class="relative z-10 mx-auto flex min-h-[580px] max-w-[1320px] flex-col items-center px-4 pt-20 pb-12 text-center lg:min-h-[680px] lg:px-6 lg:pt-28"
    >
      <h1 class="t-hero-jawa max-w-4xl text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)]">
        <span class="block">{{ appConfig.hero.title }}</span>
        <span v-if="appConfig.hero.titleHighlight" class="mt-1 block text-highlight">
          {{ appConfig.hero.titleHighlight }}
        </span>
      </h1>

      <p class="t-body mt-4 max-w-xl text-white/90">
        {{ appConfig.hero.subtitle }}
      </p>

      <!-- Baris pintasan bulat -->
      <nav class="mt-8 w-full" aria-label="Pintasan seksi">
        <ul class="flex flex-wrap items-start justify-center gap-4 sm:gap-8">
          <li v-for="item in shortcuts" :key="item.id" class="flex flex-col items-center">
            <a
              :href="item.href"
              class="shortcut group flex flex-col items-center gap-2"
              :aria-current="activeShortcut === item.id ? 'true' : undefined"
              @click="go($event, item.id, item.href)"
            >
              <span
                class="flex size-[60px] items-center justify-center rounded-full ring-4 ring-white/35 transition-[transform,background-color] duration-250 lg:size-[72px]"
                :class="
                  activeShortcut === item.id
                    ? 'bg-accent text-white shadow-raised'
                    : 'bg-white text-navy group-hover:-translate-y-0.5'
                "
              >
                <AppIcon :name="item.icon" :size="26" :stroke-width="2" />
              </span>
              <span class="t-small font-medium text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                {{ item.label }}
              </span>
            </a>
          </li>
        </ul>
      </nav>

      <div class="mt-8 w-full max-w-[1040px]">
        <PromoBox />
      </div>

      <div
        class="mt-5 rounded-pill border border-white/35 bg-navy/68 px-5 py-2 shadow-[0_8px_24px_rgba(11,31,58,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl"
      >
        <p class="t-caption font-medium text-white">{{ appConfig.promo.termsNote }}</p>
      </div>
      <div class="mt-2.5 max-w-2xl">
        <AffiliateDisclosure tone="on-dark" />
      </div>
    </div>

    <!-- Kabut: menyatu dengan seksi putih berikutnya (berada di belakang konten hero) -->
    <div
      class="hero-fog pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 lg:h-48"
      aria-hidden="true"
    />
  </section>
</template>

<style scoped>
.hero-overlay {
  /* Overlay diperkuat agar teks putih tetap >= 4,5:1 di atas foto mana pun,
     lalu memudar ke krem/putih di kaki hero (DESIGN-bookcabin 6.3). */
  background: linear-gradient(
    180deg,
    rgba(11, 31, 58, 0.94) 0%,
    rgba(11, 31, 58, 0.88) 18%,
    rgba(11, 31, 58, 0.78) 38%,
    rgba(11, 31, 58, 0.7) 55%,
    rgba(11, 31, 58, 0.6) 70%,
    rgba(255, 247, 237, 0.55) 84%,
    rgba(255, 255, 255, 0.94) 100%
  );
}

.hero-fog {
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 247, 237, 0.65) 55%,
    #fff 100%
  );
}

/* Parallax sangat halus, desktop saja, mati saat reduced-motion */
@media (min-width: 1024px) {
  .hero-photo {
    will-change: transform;
  }
}

@media (min-width: 1024px) and (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: scroll()) {
    .hero-photo {
      animation: hero-drift linear both;
      animation-timeline: scroll(root block);
      animation-range: 0 700px;
    }
  }
}

@keyframes hero-drift {
  from {
    transform: translate3d(0, 0, 0) scale(1.02);
  }
  to {
    transform: translate3d(0, -32px, 0) scale(1.02);
  }
}
</style>
