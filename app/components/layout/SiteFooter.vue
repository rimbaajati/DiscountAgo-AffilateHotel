<script setup lang="ts">
const appConfig = useAppConfig()
const year = new Date().getFullYear()
const nav = appConfig.nav
</script>

<template>
  <footer class="relative mt-16 bg-navy text-white/90">
    <!-- Tepi lengkung (DESIGN-bookcabin 6.11) -->
    <div class="pointer-events-none -mt-8 w-full overflow-hidden leading-none" aria-hidden="true">
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" class="h-8 w-full text-navy sm:h-10">
        <path d="M0 40V18C240 4 480 0 720 0s480 4 720 18v22Z" fill="currentColor" />
      </svg>
    </div>

    <div class="mx-auto max-w-[1200px] px-4 pt-6 pb-10 lg:px-6 lg:pt-10 lg:pb-14">
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div class="flex items-center gap-2">
            <span class="flex size-8 items-center justify-center rounded-md bg-accent text-white">
              <AppIcon name="hotel" :size="19" />
            </span>
            <span class="t-body font-bold tracking-[0.14em] uppercase text-white">
              {{ appConfig.site.wordmark }}
            </span>
          </div>
          <p class="t-small mt-3 max-w-xs text-white/70">{{ appConfig.footer.about }}</p>
        </div>

        <nav aria-label="Tautan halaman">
          <h2 class="t-caption font-bold tracking-wider text-white uppercase">Jelajahi</h2>
          <ul class="mt-3 space-y-2">
            <li v-for="item in nav" :key="item.id">
              <a :href="item.href" class="t-small text-white/80 hover:text-white">{{
                item.label
              }}</a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 class="t-caption font-bold tracking-wider text-white uppercase">Informasi</h2>
          <ul class="mt-3 space-y-2">
            <li>
              <a href="/kebijakan-privasi" class="t-small text-white/80 hover:text-white">
                Kebijakan Privasi
              </a>
            </li>
            <li>
              <a href="/kredit-gambar" class="t-small text-white/80 hover:text-white">
                Kredit Gambar
              </a>
            </li>
            <li>
              <a href="#faq" class="t-small text-white/80 hover:text-white">Pertanyaan umum</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 class="t-caption font-bold tracking-wider text-white uppercase">Bantuan</h2>
          <p class="t-small mt-3 text-white/70">
            Pesanan, pembayaran, dan pembatalan ditangani layanan pelanggan mitra.
          </p>
          <a
            :href="'mailto:' + appConfig.footer.email"
            class="t-small mt-2 inline-block text-white/80 underline underline-offset-4 hover:text-white"
          >
            {{ appConfig.footer.email }}
          </a>
        </div>
      </div>

      <p class="t-caption mt-8 rounded-sm bg-white/10 px-3 py-2 text-white/80">
        {{ appConfig.disclosure.notOfficial }}
      </p>

      <div
        class="mt-5 flex flex-col gap-2 border-t border-white/15 pt-5 lg:flex-row lg:justify-between"
      >
        <p class="t-caption text-white/60">© {{ year }} {{ appConfig.site.wordmark }}.</p>
        <p class="t-caption text-white/60">Harga dan ketersediaan dapat berubah sewaktu-waktu.</p>
      </div>
    </div>
  </footer>
</template>
