import type { Step } from '~/types'

export const steps: Step[] = [
  {
    order: 1,
    title: 'Pilih kota dan hotel',
    description: 'Buka tautan pada halaman ini untuk melihat daftar hotel di kota pilihan Anda.',
  },
  {
    order: 2,
    title: 'Isi tanggal dan tamu',
    description:
      'Tentukan tanggal menginap serta jumlah tamu agar harga yang tampil sesuai kebutuhan.',
  },
  {
    order: 3,
    title: 'Masukkan kode promo',
    description:
      'Tempelkan kode pada kolom kode di halaman pembayaran, lalu pastikan potongannya muncul.',
  },
  {
    order: 4,
    title: 'Bayar di situs mitra',
    description:
      'Pembayaran dan konfirmasi booking dilakukan sepenuhnya di situs mitra, bukan di sini.',
  },
]
