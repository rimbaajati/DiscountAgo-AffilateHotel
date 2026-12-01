<script setup lang="ts">
const appConfig = useAppConfig()
const { buildAffiliateUrl } = useAffiliateUrl()
const { track } = useTrack()

const nav = appConfig.nav
const href = buildAffiliateUrl()

const scrolled = ref(false)
const menuOpen = ref(false)
const active = ref<string>(nav[0]?.id ?? '')

const menuButton = ref<HTMLButtonElement | null>(null)

function onScroll() {
  scrolled.value = window.scrollY > 24
}

let io: IntersectionObserver | undefined

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  const sections = nav
    .map((n) => document.getElementById(n.id.replace('#', '')))
    .filter((el): el is HTMLElement => !!el)

  io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) active.value = entry.target.id
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  sections.forEach((s) => io?.observe(s))

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    io?.disconnect()
  })
})

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})

function closeMenu() {
  menuOpen.value = false
  menuButton.value?.focus()
}

function go(target: string) {
  track('nav_click', { target })
  menuOpen.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) closeMenu()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header
    class="sticky top-0 z-50 transition-[background-color,box-shadow,height] duration-200"
    :class="scrolled || menuOpen ? 'bg-white shadow-card' : 'bg-transparent'"
  >
    <div
      class="mx-auto flex max-w-[1320px] items-center justify-between gap-3 px-4 transition-[height] duration-200 lg:px-6"
      :class="scrolled ? 'h-14' : 'h-16'"
    >
      <a
        href="#hero"
        class="flex min-w-0 items-center gap-2"
        :aria-label="appConfig.site.wordmark + ', ke atas halaman'"
      >
        <span
          class="flex size-8 shrink-0 items-center justify-center rounded-md"
          :class="scrolled || menuOpen ? 'bg-accent text-white' : 'bg-white text-navy'"
        >
          <AppIcon name="hotel" :size="19" />
        </span>
        <span
          class="t-body truncate font-bold tracking-[0.14em] uppercase"
          :class="scrolled || menuOpen ? 'text-ink' : 'text-white'"
        >
          {{ appConfig.site.wordmark }}
        </span>
      </a>

      <nav class="hidden items-center gap-7 md:flex" aria-label="Navigasi utama">
        <a
          v-for="item in nav"
          :key="item.id"
          :href="item.href"
          class="t-small relative py-2 font-semibold transition-colors duration-150"
          :class="[
            scrolled ? 'text-ink hover:text-accent-text' : 'text-white/90 hover:text-white',
            active === item.id ? 'text-accent' : '',
            active === item.id && !scrolled ? 'text-white' : '',
          ]"
          @click="go(item.id)"
        >
          {{ item.label }}
          <span
            class="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left transition-transform duration-150"
            :class="[
              scrolled ? 'bg-accent' : 'bg-white',
              active === item.id ? 'scale-x-100' : 'scale-x-0',
            ]"
          />
        </a>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <div class="hidden md:inline-flex">
          <AffiliateLink
            :href="href"
            label="Pesan di Agoda"
            placement="hero"
            size="sm"
            pill
            :variant="scrolled ? 'primary' : 'light'"
            :external-icon="false"
          />
        </div>
        <button
          ref="menuButton"
          type="button"
          class="flex size-11 items-center justify-center rounded-md md:hidden"
          :class="scrolled || menuOpen ? 'text-ink' : 'text-white'"
          :aria-expanded="menuOpen"
          aria-controls="menu-mobile"
          :aria-label="menuOpen ? 'Tutup menu' : 'Buka menu'"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="24" />
        </button>
      </div>
    </div>
  </header>

  <Transition
    enter-active-class="transition-opacity duration-200"
    enter-from-class="opacity-0"
    leave-active-class="transition-opacity duration-150"
    leave-to-class="opacity-0"
  >
    <div
      v-if="menuOpen"
      id="menu-mobile"
      class="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-white pt-16 md:hidden"
    >
      <nav class="flex flex-col px-4 py-2" aria-label="Navigasi mobile">
        <a
          v-for="item in nav"
          :key="item.id"
          :href="item.href"
          class="t-h3 flex min-h-14 items-center border-b border-line"
          :class="active === item.id ? 'text-accent-text' : 'text-ink'"
          @click="go(item.id)"
        >
          {{ item.label }}
        </a>
      </nav>
      <div class="mt-4 px-4">
        <AffiliateLink :href="href" label="Pesan di Agoda" placement="hero" pill block />
      </div>
      <div class="mt-auto p-4">
        <AffiliateDisclosure />
      </div>
    </div>
  </Transition>
</template>
