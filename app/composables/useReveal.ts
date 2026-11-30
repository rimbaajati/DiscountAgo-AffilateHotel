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
