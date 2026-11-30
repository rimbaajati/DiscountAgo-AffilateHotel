<script setup lang="ts">
const appConfig = useAppConfig()
const { buildAffiliateUrl } = useAffiliateUrl()
const href = buildAffiliateUrl()

const visible = ref(false)
const nearFooter = ref(false)

onMounted(() => {
  const hero = document.getElementById('hero')
  const footer = document.querySelector('footer')

  const heroObserver = new IntersectionObserver(
    ([entry]) => {
      // Tampil setelah hero keluar layar
      visible.value = !entry!.isIntersecting
    },
    { threshold: 0 },
  )
  if (hero) heroObserver.observe(hero)

  const footerObserver = new IntersectionObserver(
    ([entry]) => {
      nearFooter.value = !!entry?.isIntersecting
    },
    { threshold: 0.1 },
  )
  if (footer) footerObserver.observe(footer)

  onBeforeUnmount(() => {
    heroObserver.disconnect()
    footerObserver.disconnect()
  })
})

const show = computed(() => visible.value && !nearFooter.value)
</script>

<template>
  <Transition
    enter-active-class="transition-transform duration-250 ease-out"
    enter-from-class="translate-y-full"
    leave-active-class="transition-transform duration-200 ease-out"
    leave-to-class="translate-y-full"
  >
    <div
      v-if="show"
      class="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 shadow-raised backdrop-blur lg:hidden"
      style="padding-bottom: env(safe-area-inset-bottom)"
    >
      <div class="flex items-center justify-between gap-3 px-4 py-2.5">
        <div class="min-w-0">
          <p class="t-caption text-ink-muted">Kode promo</p>
          <p class="t-body font-bold tracking-wider">{{ appConfig.promo.code }}</p>
        </div>
        <AffiliateLink :href="href" label="Cari Hotel" placement="sticky" size="sm" />
      </div>
    </div>
  </Transition>
</template>
