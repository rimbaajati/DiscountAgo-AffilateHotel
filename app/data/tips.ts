import type { Tip } from '~/types'

export const tips: Tip[] = [
  {
    id: 'pesan-awal',
    title: 'Pesan lebih awal',
    description:
      'Pada musim liburan, memesan lebih awal umumnya memberi pilihan kamar dan harga lebih baik.',
    icon: 'calendar',
  },
  {
    id: 'fleksibel-tanggal',
    title: 'Fleksibel soal tanggal',
    description: 'Menggeser tanggal menginap beberapa hari bisa menghindari periode paling ramai.',
    icon: 'arrows',
  },
  {
    id: 'pembatalan-gratis',
    title: 'Cek pembatalan gratis',
    description: 'Pilih tarif dengan pembatalan gratis bila rencana Anda masih mungkin berubah.',
    icon: 'shield',
  },
  {
    id: 'ulasan-terbaru',
    title: 'Baca ulasan terbaru',
    description:
      'Ulasan beberapa bulan terakhir biasanya lebih menggambarkan kondisi hotel saat ini.',
    icon: 'star',
  },
]
