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
proc.stderr.on('data', () => {})

let seq = 0
const pending = new Map()
function send(obj) {
  const id = ++seq
  pending.set(id, true)
  proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, ...obj }) + '\n')
  return id
}
async function waitFor(id, ms = 8000) {
  const start = Date.now()
  while (Date.now() - start < ms) {
    const hit = messages.find((m) => m.id === id)
    if (hit) return hit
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

await call('run_command', { command: 'edit.delete', params: { ids: [3, 5, 8] } }).catch(() => {})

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
  secondary: '#14B8A6',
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
    lineHeight: extra.lh ?? Math.round(size * 1.3),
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

/* ---------------- MOBILE ---------------- */
const MW = 390,
  M = 20,
  CW = MW - 2 * M

const hero = fr(
  '01 · Hero',
  0,
  0,
  MW,
  730,
  { type: 'linearGradient', stops: ['#FFF7ED', '#E6FAF7', '#E8F6FF'] },
  [
    el('blob-1', 250, -60, 210, 210, '#FFF9DB', { opacity: 0.7 }),
    el('blob-2', -40, 520, 180, 180, '#E6FAF7', { opacity: 0.9 }),
    r('logo-mark', M, 26, 32, 32, C.accent, 8),
    t('logo-text', 'AfiliasiHotel', 60, 32, 200, 16, 700, C.ink),
    r('menu-1', 348, 34, 22, 2, C.ink, 1),
    r('menu-2', 348, 40, 22, 2, C.ink, 1),
    r('menu-3', 348, 46, 22, 2, C.ink, 1),
    r('eyebrow', M, 96, 216, 30, C.white, 999),
    t('eyebrow-text', 'PROMO MUSIM LIBURAN', 36, 104, 190, 11, 700, C.accentText, { ls: 0.8 }),
    t('h1', 'Liburan Impian,\nHarga Lebih Hemat', M, 142, 340, 32, 700, C.ink, { lh: 37 }),
    t(
      'lead',
      'Pilih kota favorit, salin kode promo, lalu pesan hotel langsung di situs mitra.',
      M,
      246,
      330,
      15,
      400,
      C.muted,
      { lh: 24 },
    ),
    r('btn-primary', M, 320, 214, 48, C.accent, 12),
    t('btn-primary-label', 'Cari Hotel Sekarang', 40, 336, 180, 15, 700, C.ink),
    t('link-destinasi', 'Lihat destinasi', 254, 338, 116, 14, 700, C.accentText),
    r('disclosure-bg', M, 388, CW, 44, '#FFF9DB', 8),
    t(
      'disclosure',
      'Halaman ini berisi tautan afiliasi. Kami dapat menerima komisi tanpa biaya tambahan bagi Anda.',
      34,
      396,
      318,
      11,
      500,
      C.muted,
      { lh: 16 },
    ),
    fr(
      'PromoBox',
      M,
      450,
      CW,
      260,
      C.surface,
      [
        r('promo-border', 0, 0, CW, 260, C.surface, 16, { strokes: C.accent, strokeWeight: 2 }),
        t('promo-label', 'KODE PROMO', 16, 16, 200, 11, 700, C.accentText, { ls: 0.8 }),
        t('promo-code', 'AGODASALE', 16, 40, 230, 28, 700, C.ink, { ls: 2.4 }),
        r('promo-badge', 272, 40, 62, 22, C.highlight, 999),
        t('promo-badge-text', 'Promo', 282, 45, 46, 11, 700, C.ink),
        t(
          'promo-summary',
          'Potongan hingga 12% untuk pemesanan hotel pilihan.',
          16,
          86,
          310,
          12,
          400,
          C.muted,
          { lh: 18 },
        ),
        r('btn-copy', 16, 132, 150, 44, C.white, 12, { strokes: C.accent, strokeWeight: 1.5 }),
        t('btn-copy-label', 'Salin Kode', 44, 145, 100, 14, 700, C.accentText),
        r('btn-cari', 174, 132, 176, 44, C.accent, 12),
        t('btn-cari-label', 'Cari Hotel', 206, 145, 120, 14, 700, C.ink),
        r('terms-bg', 16, 188, 318, 32, C.warning, 8),
        t('terms', 'Syarat & ketentuan berlaku. Kuota terbatas.', 28, 196, 300, 11, 500, C.ink, {
          lh: 16,
        }),
      ],
      { clip: false },
    ),
  ],
)

const countdown = fr('02 · Countdown', 0, 730, MW, 150, C.lemon, [
  t('cd-title', 'PROMO BERAKHIR DALAM', M, 18, CW, 11, 700, C.ink, { ls: 0.8 }),
  ...[0, 1, 2, 3].flatMap((i) => {
    const x = 41 + i * 80
    return [
      r('cd-box-' + i, x, 44, 68, 62, C.white, 12),
      t('cd-num-' + i, ['12', '08', '45', '30'][i], x, 54, 68, 24, 700, C.ink, { align: 'CENTER' }),
      t('cd-lbl-' + i, ['Hari', 'Jam', 'Menit', 'Detik'][i], x, 84, 68, 11, 500, C.muted, {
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

const destinasi = fr('03 · Destinasi', 0, 880, MW, 2352, C.peach, [
  t('dest-title', 'Mau menginap di mana?', M, 32, CW, 24, 700, C.ink, { lh: 30 }),
  t(
    'dest-sub',
    'Enam kota pilihan dengan karakter berbeda. Saring sesuai suasana Anda.',
    M,
    68,
    330,
    14,
    400,
    C.muted,
    { lh: 22 },
  ),
  r('chip-1', M, 112, 74, 40, C.accent, 999),
  t('chip-1-label', 'Semua', 36, 123, 46, 13, 700, C.ink),
  r('chip-2', 106, 112, 132, 40, C.white, 999, { strokes: C.line, strokeWeight: 1 }),
  t('chip-2-label', 'Pantai & Alam', 122, 123, 108, 13, 700, C.ink),
  r('chip-3', 250, 112, 72, 40, C.white, 999, { strokes: C.line, strokeWeight: 1 }),
  t('chip-3-label', 'Kota', 262, 123, 50, 13, 700, C.ink),
  ...cities.flatMap((c, i) => {
    const y = 176 + i * 344
    return [
      fr(
        'card-' + c[0],
        M,
        y,
        CW,
        332,
        C.white,
        [
          r('img', 0, 0, CW, 150, c[2], 12),
          t('name', c[0], 16, 166, 240, 18, 700, C.ink),
          t('tagline', c[1], 16, 192, 318, 13, 400, C.muted, { lh: 19 }),
          t('spots', 'Pantai Seminyak · Ubud · Tanah Lot', 16, 232, 318, 11, 500, C.muted, {
            lh: 16,
          }),
          r('badge', 16, 258, 86, 24, C.mint, 999),
          t('badge-text', c[3], 28, 264, 70, 11, 700, C.ink),
          r('cta', 16, 292, 318, 40, C.white, 12, { strokes: C.accent, strokeWeight: 1.5 }),
          t('cta-label', 'Lihat Hotel di ' + c[0], 16, 304, 318, 13, 700, C.accentText, {
            align: 'CENTER',
          }),
        ],
        { strokes: C.line, strokeWeight: 1 },
      ),
    ]
  }),
])

const cara = fr('04 · Cara Pesan', 0, 3232, MW, 576, C.sky, [
  t('cara-title', 'Cara pesan dalam 4 langkah', M, 32, CW, 24, 700, C.ink, { lh: 30 }),
  t('cara-sub', 'Semua transaksi diselesaikan di situs mitra.', M, 68, 330, 14, 400, C.muted, {
    lh: 20,
  }),
  ...[
    ['Pilih kota dan hotel', 'Buka tautan untuk melihat daftar hotel di kota pilihan.'],
    ['Isi tanggal dan tamu', 'Tentukan tanggal menginap dan jumlah tamu.'],
    ['Masukkan kode promo', 'Tempelkan kode di halaman pembayaran mitra.'],
    ['Bayar di situs mitra', 'Pembayaran dan konfirmasi dilakukan mitra.'],
  ].flatMap((s, i) => {
    const y = 120 + i * 104
    return [
      r('step-line-' + i, 41, y + 44, 2, 60, C.line),
      el('step-circle-' + i, M, y + 4, 44, 44, C.accent),
      t('step-num-' + i, String(i + 1), M, y + 16, 44, 18, 700, C.ink, { align: 'CENTER' }),
      t('step-title-' + i, s[0], 76, y + 6, 274, 15, 700, C.ink),
      t('step-desc-' + i, s[1], 76, y + 30, 274, 12, 400, C.muted, { lh: 17 }),
    ]
  }),
])

const tips = fr('05 · Tips', 0, 3808, MW, 476, C.mint, [
  t('tips-title', 'Tips hemat saat memesan', M, 32, CW, 24, 700, C.ink, { lh: 30 }),
  t(
    'tips-sub',
    'Empat kebiasaan kecil yang sering menghemat lebih banyak.',
    M,
    68,
    330,
    14,
    400,
    C.muted,
    { lh: 20 },
  ),
  ...[
    ['Pesan lebih awal', 'Musim liburan cepat penuh.'],
    ['Fleksibel tanggal', 'Geser beberapa hari untuk harga lebih baik.'],
    ['Cek pembatalan gratis', 'Agar rencana tetap lentur.'],
    ['Baca ulasan terbaru', 'Ulasan 3 bulan terakhir paling relevan.'],
  ].flatMap((tip, i) => {
    const x = M + (i % 2) * 183
    const y = 112 + Math.floor(i / 2) * 176
    return [
      fr(
        'tip-' + i,
        x,
        y,
        167,
        160,
        C.white,
        [
          el('icon-bg', 14, 14, 38, 38, C.mint),
          t('tip-title', tip[0], 14, 56, 139, 14, 700, C.ink, { lh: 19 }),
          t('tip-desc', tip[1], 14, 98, 139, 11, 400, C.muted, { lh: 16 }),
        ],
        { strokes: C.line, strokeWeight: 1 },
      ),
    ]
  }),
])

const faq = fr('06 · FAQ', 0, 4284, MW, 522, C.white, [
  t('faq-title', 'Pertanyaan yang sering muncul', M, 32, CW, 24, 700, C.ink, { lh: 30 }),
  t('faq-sub', 'Hal-hal yang perlu Anda tahu sebelum memesan.', M, 100, 330, 14, 400, C.muted, {
    lh: 20,
  }),
  ...[
    'Bagaimana cara memakai kode promo?',
    'Apa syarat berlakunya promo?',
    'Kapan waktu terbaik memesan hotel?',
    'Bagaimana kebijakan pembatalan?',
    'Bisa pesan untuk rombongan?',
    'Apakah ini situs resmi mitra?',
  ].flatMap((q, i) => {
    const y = 140 + i * 62
    return [
      r('faq-sep-' + i, M, y, CW, 1, C.line),
      t('faq-q-' + i, q, M, y + 20, 300, 14, 700, C.ink),
      t('faq-plus-' + i, '+', 344, y + 16, 20, 18, 400, C.accentText, { align: 'CENTER' }),
    ]
  }),
])

const cta = fr('07 · CTA Penutup', 0, 4806, MW, 300, C.navy, [
  t('cta-title', 'Siap cari hotel untuk liburan Anda?', M, 30, CW, 24, 700, C.white, {
    lh: 30,
    align: 'CENTER',
  }),
  t(
    'cta-sub',
    'Salin kode AGODASALE lalu lanjut ke situs mitra.',
    40,
    100,
    310,
    13,
    400,
    '#C7D2E0',
    { lh: 20, align: 'CENTER' },
  ),
  r('cta-code-bg', 95, 160, 200, 56, '#1B3150', 12),
  t('cta-code', 'AGODASALE', 95, 176, 200, 24, 700, C.highlight, { align: 'CENTER', ls: 1.6 }),
  r('cta-btn', M, 240, CW, 48, C.accent, 12),
  t('cta-btn-label', 'Cari Hotel di Situs Mitra', M, 256, CW, 15, 700, C.ink, { align: 'CENTER' }),
])

const footer = fr('08 · Footer', 0, 5106, MW, 460, C.navy, [
  r('f-logo-mark', M, 36, 32, 32, C.accent, 8),
  t('f-logo', 'AfiliasiHotel', 60, 42, 220, 16, 700, C.white),
  t(
    'f-desc',
    'Rekomendasi kota dan hotel untuk liburan Anda. Transaksi sepenuhnya di situs mitra.',
    M,
    84,
    320,
    12,
    400,
    '#B8C2D0',
    { lh: 18 },
  ),
  t('f-tautan-label', 'TAUTAN', M, 140, 150, 11, 700, C.white, { ls: 0.8 }),
  t(
    'f-tautan',
    'Destinasi\nCara Pesan\nTips Hemat\nFAQ\nKebijakan Privasi',
    M,
    164,
    150,
    12,
    500,
    '#B8C2D0',
    { lh: 24 },
  ),
  t('f-bantuan-label', 'BANTUAN', 200, 140, 170, 11, 700, C.white, { ls: 0.8 }),
  t(
    'f-bantuan',
    'Pesanan & pembatalan ditangani mitra.\nhalo@contoh-domain.com',
    200,
    164,
    170,
    12,
    500,
    '#B8C2D0',
    { lh: 20 },
  ),
  r('f-line', M, 352, CW, 1, '#22374F'),
  t('f-copy', '© 2026 AfiliasiHotel', M, 368, 200, 11, 500, '#8FA0B8'),
])

const rootId = (
  await call('create_node', {
    type: 'frame',
    name: 'Mobile – Beranda',
    x: 120,
    y: 120,
    width: MW,
    height: 5566,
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
