import { spawn } from 'node:child_process'
import { readFile } from 'node:fs/promises'

const CONTROL_DIR = 'C:\\Users\\HP\\AppData\\Roaming\\FigCraft\\control'
const CLI = 'C:\\Program Files\\ArtCraft\\FigCraft\\figcraft-cli.exe'
const token = (await readFile(CONTROL_DIR + '\\7979.token', 'utf8')).trim()
const proc = spawn(CLI, ['mcp', '--attach', '7979'], {
  stdio: ['pipe', 'pipe', 'pipe'],
  env: { ...process.env, FIGCRAFT_CONTROL_TOKEN: token },
})
let buffer = ''
const messages = []
proc.stdout.on('data', (chunk) => {
  buffer += chunk.toString()
  let idx
  while ((idx = buffer.indexOf('\n')) >= 0) {
    const line = buffer.slice(0, idx).trim()
    buffer = buffer.slice(idx + 1)
    if (!line) continue
    try {
      messages.push(JSON.parse(line))
    } catch {}
  }
})
let seq = 0
function send(obj) {
  const id = ++seq
  proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, ...obj }) + '\n')
  return id
}
async function waitFor(id, ms = 10000) {
  const s = Date.now()
  while (Date.now() - s < ms) {
    const h = messages.find((m) => m.id === id)
    if (h) return h
    await new Promise((r) => setTimeout(r, 120))
  }
  return { timeout: true }
}
async function call(name, args) {
  const id = send({ method: 'tools/call', params: { name, arguments: args } })
  const res = await waitFor(id)
  const text = res?.result?.content?.[0]?.text
  return text ? JSON.parse(text) : res
}
send({
  method: 'initialize',
  params: {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'dsh-build', version: '1' },
  },
})
await new Promise((r) => setTimeout(r, 2000))
proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n')

const C = {
  white: '#FFFFFF',
  ink: '#1F2937',
  muted: '#4B5563',
  accent: '#FF7A1A',
  accentText: '#C2410C',
  peach: '#FFF1E0',
  surface: '#FFF7ED',
  sky: '#E8F6FF',
  mint: '#E6FAF7',
  lemon: '#FFF9DB',
  navy: '#0B1F3A',
  line: '#E2E8F0',
  highlight: '#FFC93C',
  warning: '#FEF3C7',
}
const F = 'Plus Jakarta Sans'
const t = (name, text, x, y, w, size, weight, color, extra = {}) => ({
  type: 'text',
  name,
  text,
  x,
  y,
  width: w,
  props: {
    fontFamily: F,
    fontSize: size,
    fontWeight: weight,
    fills: color,
    lineHeight: extra.lh ?? Math.round(size * 1.35),
    ...(extra.ls ? { letterSpacing: extra.ls } : {}),
    ...(extra.align ? { textAlign: extra.align } : {}),
  },
})
const r = (name, x, y, w, h, fill, radius = 0, extra = {}) => ({
  type: 'rectangle',
  name,
  x,
  y,
  width: w,
  height: h,
  props: { fills: fill, cornerRadius: radius, ...extra },
})
const el = (name, x, y, w, h, fill, extra = {}) => ({
  type: 'ellipse',
  name,
  x,
  y,
  width: w,
  height: h,
  props: { fills: fill, ...extra },
})
const fr = (name, x, y, w, h, fill, children = [], extra = {}) => ({
  type: 'frame',
  name,
  x,
  y,
  width: w,
  height: h,
  props: { fills: fill, ...extra },
  children,
})

/* ---------------- DESKTOP ---------------- */
const DW = 1440,
  P = 96,
  CW = DW - 2 * P

const hero = fr(
  '01 · Hero',
  0,
  0,
  DW,
  620,
  { type: 'linearGradient', stops: ['#FFF7ED', '#E6FAF7', '#E8F6FF'] },
  [
    el('blob-1', 1050, -120, 420, 420, '#FFF9DB', { opacity: 0.75 }),
    el('blob-2', 760, 380, 260, 260, '#E6FAF7', { opacity: 0.9 }),
    r('logo-mark', P, 28, 34, 34, C.accent, 8),
    t('logo', 'AfiliasiHotel', 140, 34, 220, 18, 700, C.ink),
    t('nav-1', 'Destinasi', 560, 38, 96, 15, 600, C.ink),
    t('nav-2', 'Cara Pesan', 672, 38, 110, 15, 600, C.ink),
    t('nav-3', 'Tips', 798, 38, 50, 15, 600, C.ink),
    t('nav-4', 'FAQ', 866, 38, 44, 15, 600, C.ink),
    r('nav-cta', 1168, 24, 176, 44, C.accent, 12),
    t('nav-cta-label', 'Cari Hotel', 1188, 38, 136, 15, 700, C.ink, { align: 'CENTER' }),
    r('eyebrow', P, 120, 232, 32, C.white, 999),
    t('eyebrow-text', 'PROMO MUSIM LIBURAN', 116, 128, 200, 12, 700, C.accentText, { ls: 0.8 }),
    t('h1', 'Liburan Impian,\nHarga Lebih Hemat', P, 172, 560, 52, 700, C.ink, { lh: 58 }),
    t(
      'lead',
      'Pilih kota favorit, salin kode promo, lalu pesan hotel langsung di situs mitra. Rekomendasi kami disusun untuk memudahkan, bukan memaksa.',
      P,
      308,
      500,
      17,
      400,
      C.muted,
      { lh: 28 },
    ),
    r('btn-primary', P, 396, 250, 52, C.accent, 12),
    t('btn-primary-label', 'Cari Hotel Sekarang', 120, 412, 200, 16, 700, C.ink),
    t('link-destinasi', 'Lihat destinasi', 378, 412, 140, 15, 700, C.accentText),
    r('disclosure-bg', P, 476, 520, 44, '#FFF9DB', 8),
    t(
      'disclosure',
      'Halaman ini berisi tautan afiliasi. Kami dapat menerima komisi tanpa biaya tambahan bagi Anda.',
      114,
      484,
      486,
      12,
      500,
      C.muted,
      { lh: 16 },
    ),
    fr(
      'PromoBox',
      864,
      120,
      480,
      320,
      C.surface,
      [
        r('promo-border', 0, 0, 480, 320, C.surface, 16, { strokes: C.accent, strokeWeight: 2 }),
        t('promo-label', 'KODE PROMO', 24, 24, 220, 12, 700, C.accentText, { ls: 0.8 }),
        t('promo-code', 'AGODASALE', 24, 54, 300, 36, 700, C.ink, { ls: 3 }),
        r('promo-badge', 372, 54, 74, 26, C.highlight, 999),
        t('promo-badge-text', 'Promo', 386, 60, 52, 12, 700, C.ink),
        t(
          'promo-summary',
          'Potongan hingga 12% untuk pemesanan hotel pilihan.',
          24,
          108,
          420,
          14,
          400,
          C.muted,
          { lh: 20 },
        ),
        r('btn-copy', 24, 156, 200, 48, C.white, 12, { strokes: C.accent, strokeWeight: 1.5 }),
        t('btn-copy-label', 'Salin Kode', 62, 171, 130, 15, 700, C.accentText),
        r('btn-cari', 236, 156, 220, 48, C.accent, 12),
        t('btn-cari-label', 'Cari Hotel', 268, 171, 160, 15, 700, C.ink),
        r('terms-bg', 24, 224, 432, 34, C.warning, 8),
        t('terms', 'Syarat & ketentuan berlaku. Kuota terbatas.', 38, 233, 404, 12, 500, C.ink, {
          lh: 16,
        }),
      ],
      { clip: false },
    ),
  ],
)

const countdown = fr('02 · Countdown', 0, 620, DW, 140, C.lemon, [
  t('cd-title', 'PROMO BERAKHIR DALAM', 0, 22, DW, 12, 700, C.ink, { ls: 1, align: 'CENTER' }),
  ...[0, 1, 2, 3].flatMap((i) => {
    const x = 522 + i * 112
    return [
      r('cd-box-' + i, x, 46, 96, 76, C.white, 12),
      t('cd-num-' + i, ['12', '08', '45', '30'][i], x, 56, 96, 26, 700, C.ink, { align: 'CENTER' }),
      t('cd-lbl-' + i, ['Hari', 'Jam', 'Menit', 'Detik'][i], x, 96, 96, 12, 500, C.muted, {
        align: 'CENTER',
      }),
    ]
  }),
])

const cities = [
  ['Bali', 'Pantai, pura, dan matahari terbenam', '#38BDF8', 'Pasangan'],
  ['Yogyakarta', 'Budaya, kuliner malam, suasana santai', '#F59E0B', 'Keluarga'],
  ['Solo', 'Kota batik dengan kuliner legendaris', '#B45309', 'Rombongan'],
  ['Jakarta', 'Staycation kota dengan akses ke segalanya', '#1E3A5F', 'Staycation'],
  ['Bandung', 'Udara sejuk, kafe, dan perbukitan hijau', '#15803D', 'Pasangan'],
  ['Semarang', 'Kota pelabuhan dengan wisata lama', '#0B1F3A', 'Keluarga'],
]

const chips = [
  ['Semua', 112],
  ['Pantai & Alam', 172],
  ['Kota', 92],
  ['Budaya & Sejarah', 196],
  ['Sejuk & Kuliner', 188],
]
const chipsWidth = chips.reduce((a, c) => a + c[1], 0) + 12 * (chips.length - 1)
let chipsX = (DW - chipsWidth) / 2

const destinasi = fr('03 · Destinasi', 0, 760, DW, 1112, C.peach, [
  t('dest-title', 'Mau menginap di mana?', P, 48, 700, 36, 700, C.ink, { lh: 44 }),
  t(
    'dest-sub',
    'Enam kota pilihan dengan karakter berbeda. Saring sesuai suasana yang Anda cari.',
    P,
    100,
    620,
    17,
    400,
    C.muted,
    { lh: 26 },
  ),
  ...chips.flatMap((chip, i) => {
    const x = chipsX
    chipsX += chip[1] + 12
    return [
      r(
        'chip-' + i,
        x,
        150,
        chip[1],
        44,
        i === 0 ? C.accent : C.white,
        999,
        i === 0 ? {} : { strokes: C.line, strokeWeight: 1 },
      ),
      t('chip-label-' + i, chip[0], x, 162, chip[1], 14, 700, C.ink, { align: 'CENTER' }),
    ]
  }),
  ...cities.flatMap((c, i) => {
    const x = P + (i % 3) * 424,
      y = 220 + Math.floor(i / 3) * 420
    return [
      fr(
        'card-' + c[0],
        x,
        y,
        400,
        400,
        C.white,
        [
          r('img', 0, 0, 400, 190, c[2], 12),
          t('name', c[0], 20, 206, 300, 22, 700, C.ink),
          t('tagline', c[1], 20, 238, 360, 15, 400, C.muted, { lh: 22 }),
          t('spots', 'Pantai Seminyak · Ubud · Tanah Lot', 20, 288, 360, 13, 500, C.muted, {
            lh: 18,
          }),
          r('badge', 20, 316, 96, 28, C.mint, 999),
          t('badge-text', c[3], 34, 323, 78, 12, 700, C.ink),
          r('cta', 20, 340, 360, 44, C.white, 12, { strokes: C.accent, strokeWeight: 1.5 }),
          t('cta-label', 'Lihat Hotel di ' + c[0], 20, 352, 360, 14, 700, C.accentText, {
            align: 'CENTER',
          }),
        ],
        { strokes: C.line, strokeWeight: 1 },
      ),
    ]
  }),
])

const steps = [
  ['Pilih kota dan hotel', 'Buka tautan untuk melihat daftar hotel di kota pilihan Anda.'],
  ['Isi tanggal dan tamu', 'Tentukan tanggal menginap serta jumlah tamu.'],
  ['Masukkan kode promo', 'Tempelkan kode pada kolom kode di halaman pembayaran.'],
  ['Bayar di situs mitra', 'Pembayaran dan konfirmasi dilakukan sepenuhnya oleh mitra.'],
]

const cara = fr('04 · Cara Pesan', 0, 1872, DW, 500, C.sky, [
  t('cara-title', 'Cara pesan dalam 4 langkah', P, 48, 700, 36, 700, C.ink, { lh: 44 }),
  t(
    'cara-sub',
    'Semua transaksi diselesaikan di situs mitra. Kami hanya membantu menemukan pilihan.',
    P,
    100,
    640,
    17,
    400,
    C.muted,
    { lh: 26 },
  ),
  r('step-line', 216, 214, 1008, 2, C.line),
  ...steps.flatMap((s, i) => {
    const x = P + i * 320
    return [
      el('step-circle-' + i, x + 128, 190, 48, 48, C.accent),
      t('step-num-' + i, String(i + 1), x + 128, 203, 48, 20, 700, C.ink, { align: 'CENTER' }),
      t('step-title-' + i, s[0], x, 264, 288, 20, 700, C.ink, { align: 'CENTER', lh: 26 }),
      t('step-desc-' + i, s[1], x, 296, 288, 15, 400, C.muted, { align: 'CENTER', lh: 22 }),
    ]
  }),
])

const tipsData = [
  ['Pesan lebih awal', 'Musim liburan cepat penuh, kamar terbaik lebih dulu diambil.'],
  ['Fleksibel tanggal', 'Geser beberapa hari untuk menghindari periode paling ramai.'],
  ['Cek pembatalan gratis', 'Agar rencana tetap lentur bila ada perubahan.'],
  ['Baca ulasan terbaru', 'Ulasan tiga bulan terakhir paling relevan.'],
]

const tips = fr('05 · Tips', 0, 2372, DW, 420, C.mint, [
  t('tips-title', 'Tips hemat saat memesan', P, 48, 700, 36, 700, C.ink, { lh: 44 }),
  t(
    'tips-sub',
    'Empat kebiasaan kecil yang sering menghemat lebih banyak.',
    P,
    100,
    620,
    17,
    400,
    C.muted,
    { lh: 26 },
  ),
  ...tipsData.map((tip, i) =>
    fr(
      'tip-' + i,
      P + i * 320,
      160,
      288,
      200,
      C.white,
      [
        el('icon-bg', 20, 20, 44, 44, C.mint),
        t('tip-title', tip[0], 20, 84, 248, 18, 700, C.ink, { lh: 24 }),
        t('tip-desc', tip[1], 20, 114, 248, 14, 400, C.muted, { lh: 20 }),
      ],
      { strokes: C.line, strokeWeight: 1 },
    ),
  ),
])

const faqData = [
  'Bagaimana cara memakai kode promo?',
  'Apa syarat berlakunya promo?',
  'Kapan waktu terbaik memesan hotel?',
  'Bagaimana kebijakan pembatalan dan refund?',
  'Bisa pesan untuk rombongan?',
  'Apakah situs ini situs resmi mitra?',
]

const faq = fr('06 · FAQ', 0, 2792, DW, 660, C.white, [
  t('faq-title', 'Pertanyaan yang sering muncul', 360, 48, 720, 36, 700, C.ink, { lh: 44 }),
  t('faq-sub', 'Hal-hal yang perlu Anda tahu sebelum memesan.', 360, 100, 720, 17, 400, C.muted, {
    lh: 26,
  }),
  ...faqData.flatMap((q, i) => {
    const y = 160 + i * 76
    return [
      r('faq-sep-' + i, 360, y, 720, 1, C.line),
      t('faq-q-' + i, q, 360, y + 26, 620, 17, 700, C.ink),
      t('faq-plus-' + i, '+', 1040, y + 20, 24, 22, 400, C.accentText, { align: 'CENTER' }),
    ]
  }),
])

const cta = fr('07 · CTA Penutup', 0, 3452, DW, 300, C.navy, [
  t('cta-title', 'Siap cari hotel untuk liburan Anda?', 0, 56, DW, 36, 700, C.white, {
    lh: 44,
    align: 'CENTER',
  }),
  t('cta-sub', 'Salin kode AGODASALE lalu lanjut ke situs mitra.', 0, 116, DW, 17, 400, '#C7D2E0', {
    lh: 26,
    align: 'CENTER',
  }),
  r('cta-code-bg', 590, 166, 260, 64, '#1B3150', 12),
  t('cta-code', 'AGODASALE', 590, 182, 260, 28, 700, C.highlight, { align: 'CENTER', ls: 2 }),
  r('cta-btn', 880, 172, 300, 52, C.accent, 12),
  t('cta-btn-label', 'Cari Hotel di Situs Mitra', 880, 187, 300, 16, 700, C.ink, {
    align: 'CENTER',
  }),
])

const footer = fr('08 · Footer', 0, 3752, DW, 340, C.navy, [
  r('f-logo-mark', P, 48, 34, 34, C.accent, 8),
  t('f-logo', 'AfiliasiHotel', 140, 54, 240, 18, 700, C.white),
  t(
    'f-desc',
    'Rekomendasi kota dan hotel untuk liburan Anda. Transaksi sepenuhnya dilakukan di situs mitra.',
    P,
    100,
    360,
    14,
    400,
    '#B8C2D0',
    { lh: 22 },
  ),
  t(
    'f-disclosure',
    'Halaman ini berisi tautan afiliasi. Kami dapat menerima komisi tanpa biaya tambahan bagi Anda.',
    P,
    156,
    360,
    12,
    500,
    '#8FA0B8',
    { lh: 18 },
  ),
  t('f-tautan-label', 'TAUTAN', 560, 48, 200, 12, 700, C.white, { ls: 1 }),
  t(
    'f-tautan',
    'Destinasi\nCara Pesan\nTips Hemat\nFAQ\nKebijakan Privasi',
    560,
    76,
    200,
    14,
    500,
    '#B8C2D0',
    { lh: 28 },
  ),
  t('f-bantuan-label', 'BANTUAN', 1020, 48, 240, 12, 700, C.white, { ls: 1 }),
  t(
    'f-bantuan',
    'Pesanan, pembayaran, dan pembatalan ditangani langsung oleh layanan pelanggan mitra.',
    1020,
    76,
    324,
    14,
    500,
    '#B8C2D0',
    { lh: 22 },
  ),
  t('f-email', 'halo@contoh-domain.com', 1020, 150, 240, 14, 500, '#B8C2D0', { lh: 22 }),
  r('f-line', P, 268, CW, 1, '#22374F'),
  t(
    'f-copy',
    '© 2026 AfiliasiHotel. Semua merek milik pemiliknya.',
    P,
    284,
    500,
    12,
    500,
    '#8FA0B8',
  ),
  t(
    'f-note',
    'Harga dan ketersediaan dapat berubah sewaktu-waktu.',
    900,
    284,
    420,
    12,
    500,
    '#8FA0B8',
    { align: 'RIGHT' },
  ),
])

const rootId = (
  await call('create_node', {
    type: 'frame',
    name: 'Web – Beranda',
    x: 720,
    y: 120,
    width: DW,
    height: 4092,
    props: { fills: C.white },
  })
).id

for (const section of [hero, countdown, destinasi, cara, tips, faq, cta, footer]) {
  const res = await call('create_node', {
    type: 'frame',
    name: section.name,
    parent: rootId,
    x: 0,
    y: section.y,
    width: section.width,
    height: section.height,
    props: section.props,
    children: section.children,
  })
  console.log(section.name, res?.id ? 'ok ' + res.id : JSON.stringify(res).slice(0, 250))
}
console.log('ROOT', rootId)
proc.kill()
