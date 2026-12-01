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

/** Mengapit angka ke rentang 0..1. */
export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}

export interface ScrollProgressOptions {
  enterStartRatio?: number
  enterEndRatio?: number
  leaveStartRatio?: number
  leaveEndRatio?: number
}

/**
 * Menghitung progres scroll dua arah (0..1) untuk satu elemen:
 * 0→1 saat masuk dari bawah viewport, 1 saat di area baca, lalu 1→0 saat meninggalkan atas viewport.
 */
export function useScrollProgress(
  target: Ref<HTMLElement | null>,
  options: ScrollProgressOptions = {},
) {
  const progress = ref(1)
  const {
    enterStartRatio = 0.96,
    enterEndRatio = 0.46,
    leaveStartRatio = 0.48,
    leaveEndRatio = 0.04,
  } = options

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress.value = 1
      return
    }

    let raf = 0
    const enterSpan = Math.max(0.05, enterStartRatio - enterEndRatio)
    const leaveSpan = Math.max(0.05, leaveStartRatio - leaveEndRatio)

    function measure() {
      raf = 0
      const el = target.value
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const enter = clamp01((vh * enterStartRatio - rect.top) / (vh * enterSpan))
      const leave = clamp01((rect.bottom - vh * leaveEndRatio) / (vh * leaveSpan))
      progress.value = Math.min(enter, leave)
    }

    function onScroll() {
      if (!raf) raf = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    onBeforeUnmount(() => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    })
  })

  return progress
}
