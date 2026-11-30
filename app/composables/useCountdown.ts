export function useCountdown() {
  const appConfig = useAppConfig()
  const target = new Date(appConfig.countdown.target).getTime()

  // `null` = belum dihitung (render server), agar tidak tampak "berakhir" sesaat
  const remaining = ref<number | null>(null)
  let timer: ReturnType<typeof setInterval> | undefined

  function tick() {
    remaining.value = Math.max(0, target - Date.now())
  }

  onMounted(() => {
    tick()
    timer = setInterval(tick, 1000)
  })

  onBeforeUnmount(() => clearInterval(timer))

  const total = computed(() => Math.floor((remaining.value ?? 0) / 1000))
  const ready = computed(() => remaining.value !== null)

  return {
    ready,
    days: computed(() => Math.floor(total.value / 86400)),
    hours: computed(() => Math.floor((total.value % 86400) / 3600)),
    minutes: computed(() => Math.floor((total.value % 3600) / 60)),
    seconds: computed(() => total.value % 60),
    finished: computed(() => ready.value && remaining.value === 0),
  }
}
