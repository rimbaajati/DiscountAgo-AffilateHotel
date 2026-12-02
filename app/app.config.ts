import type { HeroShortcut, NavItem, Reason } from '~/types'

export default defineAppConfig({
  site: {
    wordmark: 'DISCOUNTAGO',
    tagline: 'Rekomendasi hotel untuk liburan Anda',
  },

  promo: {
    code: 'DISCOUNTAGO',
    summary: 'Potongan hingga 12% untuk pemesanan hotel pilihan di Indonesia dan mancanegara.',
    validFrom: '2026-11-01',
    validUntil: '2027-01-05',
    termsNote: 'Syarat & ketentuan berlaku di situs mitra.',
    baseUrl: 'https://ago-da.co/DISCOUNTAGO',
    cityParam: '',
  },

  flightPromo: {
    code: 'TOURSWITHAGO',
    baseUrl: 'https://www.agoda.com/id-id/?ds=XlTJhp3rLyriinow#flights',
  },

  promoBar: {
    enabled: true,
    prefix: 'Kode promo',
    copyLabel: 'Salin',
    copiedLabel: 'Tersalin',
  },

  countdown: {
    enabled: true,
    label: 'Hitung Mundur Hari Natal',
    target: '2026-12-25T00:00:00+07:00',
  },

  hero: {
    title: 'Libur Akhir Tahun Nyaman,',
    titleHighlight: 'Hotelnya Amankan Duluan',
    subtitle: 'Salin kode promo, pilih kota tujuan, lalu lanjutkan pemesanan di situs mitra.',
    image: {
      desktop: { src: '/img/hero-keraton-solo.jpg', width: 1600, height: 1200 },
      mobile: { src: '/img/hero-keraton-solo-mobile.jpg', width: 1080, height: 1350 },
      alt: 'Keraton Surakarta (Keraton Solo) di Solo, Jawa Tengah',
    },
  },

  nav: [
    { id: 'destinasi', label: 'Destinasi', href: '#destinasi' },
    { id: 'cara-pesan', label: 'Cara Pesan', href: '#cara-pesan' },
    { id: 'tips', label: 'Tips', href: '#tips' },
  ] as NavItem[],

  shortcuts: [
    { id: 'hotel', label: 'Hotel', href: '#destinasi', icon: 'hotel' },
    { id: 'pesawat', label: 'Pesawat', href: '#tiket-pesawat', icon: 'plane' },
    { id: 'cara-pesan', label: 'Cara Pesan', href: '#cara-pesan', icon: 'list-checks' },
    { id: 'tips', label: 'Tips Hemat', href: '#tips', icon: 'piggy-bank' },
  ] as HeroShortcut[],

  reasons: [
    {
      id: 'kode',
      title: 'Kode promo di satu tempat',
      description: 'Kode dan tanggal berlakunya ditampilkan jelas, bisa disalin sekali ketuk.',
      icon: 'ticket',
    },
    {
      id: 'panduan',
      title: 'Panduan langkah demi langkah',
      description: 'Urutan memesan dijelaskan singkat, tanpa istilah yang membingungkan.',
      icon: 'list-checks',
    },
    {
      id: 'tautan',
      title: 'Tautan resmi ke situs mitra',
      description: 'Pembayaran dan konfirmasi dilakukan di situs mitra, bukan di halaman ini.',
      icon: 'shield',
    },
    {
      id: 'kota',
      title: 'Pilihan kota untuk banyak gaya',
      description: 'Dari pantai sampai kota sejuk, dengan penyaring sederhana.',
      icon: 'compass',
    },
  ] as Reason[],

  disclosure: {
    short:
      'Halaman ini berisi tautan afiliasi. Kami dapat menerima komisi tanpa biaya tambahan bagi Anda.',
    notOfficial:
      'Situs ini bukan situs resmi mitra. Harga, ketersediaan, dan konfirmasi ditentukan oleh mitra.',
  },

  footer: {
    about:
      'Halaman rekomendasi independen untuk mencari hotel saat liburan. Semua transaksi selesai di situs mitra.',
    email: 'halo@contoh-domain.com',
  },
})
