/**
 * Kemunculan bertahap saat elemen masuk layar (DESIGN.md 15.4).
 * Kelas `js` baru dipasang di klien, sehingga tanpa JS konten tetap terlihat.
 */
export function useReveal() {
  onMounted(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'))
      return
    }

    document.documentElement.classList.add('js')

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15 },
    )

    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    onBeforeUnmount(() => io.disconnect())
  })
}

/**
 * Mengamati satu elemen hingga masuk ke viewport (sekali jalan) dengan dukungan
 * `prefers-reduced-motion` dan pengecekan posisi awal saat mount.
 */
export function useInViewReveal(
  target: Ref<HTMLElement | null>,
  options: { threshold?: number; rootMargin?: string; initialCutoffRatio?: number } = {},
) {
  const visible = ref(false)
  const { threshold = 0.18, rootMargin = '0px 0px -10% 0px', initialCutoffRatio = 0.85 } = options

  onMounted(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      visible.value = true
      return
    }

    const el = target.value
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          visible.value = true
          io.disconnect()
          break
        }
      },
      { threshold, rootMargin },
    )

    io.observe(el)

    // Jika pengguna langsung membuka anchor atau sudah melewati bagian ini saat mount
    requestAnimationFrame(() => {
      if (visible.value) return
      if (el.getBoundingClientRect().top < window.innerHeight * initialCutoffRatio) {
        visible.value = true
        io.disconnect()
      }
    })

    onBeforeUnmount(() => io.disconnect())
  })

  return visible
}
