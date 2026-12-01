export interface ImageCredit {
  slot: string
  subject: string
  author: string
  license: string
  sourceUrl: string
  modification: string
}

/**
 * Foto dari Wikimedia Commons. Semua gambar diperkecil (hero 1800 px, kartu maks 800 px)
 * dan dikompresi ulang; tanpa perubahan warna.
 */
export const imageCredits: ImageCredit[] = [
  {
    slot: 'hero-keraton-solo',
    subject: 'Keraton Kasunanan Surakarta Hadiningrat.jpg (hero desktop + potret mobile)',
    author: 'Jo Chryst',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Keraton_Kasunanan_Surakarta_Hadiningrat.jpg',
    modification: 'Diperkecil, dipotong menjadi 4:5 untuk versi mobile, dan dikompresi ulang.',
  },
  {
    slot: 'hero',
    subject: 'Sunset, Kuta, Bali, Indonesia, 20220825 1755 0879.jpg',
    author: 'Jakub Hałun',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Sunset,_Kuta,_Bali,_Indonesia,_20220825_1755_0879.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'bali',
    subject: 'Pura Ulun Danu Beratan, Bali',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl:
      'https://image.jimcdn.com/app/cms/image/transf/dimension=682x2048:format=jpg/path/s9524a0afdc5b40b0/image/iabf483a62d2988e2/version/1739006929/image.jpg',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'landmark-pantai-seminyak',
    subject: 'Pantai Seminyak saat senja',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl: 'https://i.pinimg.com/1200x/58/20/02/58200208c7315bb4b6f0a84624ae2931.jpg',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'landmark-ubud',
    subject: 'Terasering sawah Tegallalang, Ubud',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl:
      'https://finnsbeachclub.com/wp-content/uploads/2024/07/aerial-drone-view-of-tegallalang-rice-fields-terra-2024-08-07-19-17-53-utc-1-scaled.jpg',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'landmark-tanah-lot',
    subject: 'Pura Tanah Lot, Bali',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl:
      'https://res.klook.com/image/upload/fl_lossy.progressive,w_1200,h_630,c_fill,q_85/Tanah_Lot_a8qyod.jpg',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'yogyakarta',
    subject: 'Yogyakarta Indonesia Tugu-Yogyakarta-01.jpg',
    author: 'CEphoto, Uwe Aranas',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Tugu-Yogyakarta-01.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'landmark-keraton-yogyakarta',
    subject: 'Keraton Ngayogyakarta Hadiningrat',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl: 'https://i.pinimg.com/1200x/fd/ad/08/fdad08871e046ede0c33bb1478f5b127.jpg',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'landmark-malioboro',
    subject: 'Jalan Malioboro, Yogyakarta',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl: 'https://www.yogyes.com/id/yogyakarta-tourism-object/other/malioboro/1.jpg',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'landmark-candi-prambanan',
    subject: 'Candi Prambanan, Yogyakarta',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl:
      'https://www.hotelmurah.com/ceritawisata/wp-content/uploads/2018/10/Keindahan-Candi-Prambanan-1024x559.png',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'solo',
    subject: 'Keraton Kasunanan Surakarta Hadiningrat.jpg',
    author: 'Jo Chryst',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Keraton_Kasunanan_Surakarta_Hadiningrat.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'landmark-pasar-gede',
    subject: 'Pasar Gede Hardjonagoro, Surakarta',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl: 'https://i.pinimg.com/1200x/34/fc/8a/34fc8a0d2cbb464bc3e0488afb1bc338.jpg',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'landmark-kampung-batik-solo',
    subject: 'Kampung Batik Kauman, Surakarta',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl: 'https://i.pinimg.com/1200x/8c/f3/a2/8cf3a2eeb491f68e233b2db83e4f5d41.jpg',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'jakarta',
    subject: 'Jakarta Panorama.jpg',
    author: 'Gunawan Kartapranata',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jakarta_Panorama.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'landmark-monas',
    subject: 'Monumen Nasional (Monas), Jakarta',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl: 'https://i.pinimg.com/1200x/a5/75/b3/a575b333ba3e1f67e7fff2b77cbe1c9f.jpg',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'landmark-scbd',
    subject: 'SCBD Jakarta',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPHx0JkHMGc5eiyDeDvCSkF_0EagMgQ4ZPXSB1ByTY6A&s=10',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'landmark-kota-tua-jakarta',
    subject: 'Kota Tua Jakarta',
    author: 'Pilihan pengguna',
    license: 'Tautan referensi pengguna (verifikasi hak cipta sebelum rilis publik)',
    sourceUrl: 'https://i.pinimg.com/1200x/35/b2/10/35b210f02052cd49492319f2496fed1e.jpg',
    modification: 'Ditautkan langsung ke URL sumber referensi pengguna.',
  },
  {
    slot: 'bandung',
    subject: 'Gedung Sate Oktober 2024 - Rahmatdenas.jpg',
    author: 'Rahmatdenas',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gedung_Sate_Oktober_2024_-_Rahmatdenas.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'semarang',
    subject: 'Lawang sewu semarang.jpg',
    author: 'Galuhranitiara',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lawang_sewu_semarang.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'banda-aceh',
    subject: 'Meuseujid Raya Baiturrahman .jpg',
    author: 'Si_Gam',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Meuseujid_Raya_Baiturrahman_.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'medan',
    subject: 'Great Mosque Medan Indonesia.JPG',
    author: 'Mimihitam',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Great_Mosque_Medan_Indonesia.JPG',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'bukittinggi',
    subject: 'Daily Bukittinggi.jpg',
    author: 'No machine-readable author provided. Hanafiannoy assumed (based on copyright claims).',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Daily_Bukittinggi.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'padang',
    subject: 'Kota Padang Indah.jpg',
    author: 'Zhilal Darma',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kota_Padang_Indah.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'pekanbaru',
    subject: 'Masjid Raya Pekanbaru (4).jpg',
    author: 'DinaMardiati',
    license: 'CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Masjid_Raya_Pekanbaru_(4).jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'palembang',
    subject: 'Ampera Bridge at Night, Palembang (cropped).jpg',
    author: 'Yogwi21',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Ampera_Bridge_at_Night,_Palembang_(cropped).jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'bandar-lampung',
    subject: 'Bundaran Tugu Adipura Bandar Lampung.JPG',
    author: 'Sakurai Midori',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bundaran_Tugu_Adipura_Bandar_Lampung.JPG',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'batam',
    subject: 'Jembatan Tengku Fisabilillah (jembatan I).jpg',
    author: 'toffeespin from Singapore, Singapore',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Jembatan_Tengku_Fisabilillah_(jembatan_I).jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'bogor',
    subject: 'Botanischer Garten in Bogor.jpg',
    author: 'Talaborn',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Botanischer_Garten_in_Bogor.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'surabaya',
    subject: 'Surabaya City Hall by Yamin Nathaniel.jpg',
    author: 'consigliere ivan from Bontang, Indonesia',
    license: 'CC BY-SA 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Surabaya_City_Hall_by_Yamin_Nathaniel.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'banjarmasin',
    subject: 'Sungai Martapura di Banjarmasin.jpg',
    author: 'Ilham Mufti Laksono',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sungai_Martapura_di_Banjarmasin.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'balikpapan',
    subject: 'Air Mancur Taman Bekapai Balikpapan.jpg',
    author: 'Taken by Ngakan Kebo Maesa (www.pbase.com/kebo)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Air_Mancur_Taman_Bekapai_Balikpapan.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'samarinda',
    subject: 'Samarinda Islamic Center Mosque (2).jpg',
    author: 'Sri Wahyuni Nur Indah Sari',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Samarinda_Islamic_Center_Mosque_(2).jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'makassar',
    subject: 'Makassar 2022 Bennylin 73.jpg',
    author: 'Bennylin',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Makassar_2022_Bennylin_73.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'manado',
    subject: 'Bunaken.jpg',
    author: 'User:Borgx',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bunaken.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'palu',
    subject: 'Teluk Palu, Sulawesi Tengah.jpg',
    author: 'a_rabin',
    license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Teluk_Palu,_Sulawesi_Tengah.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'kendari',
    subject: 'Kendari Bay Bridge.jpg',
    author: 'Government of Indonesia',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kendari_Bay_Bridge.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'ambon',
    subject: 'Ambon City of Music.jpg',
    author: 'Trifosa18',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ambon_City_of_Music.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'ternate',
    subject: 'Ternate, Maluku Islands, Indonesia 2.jpg',
    author: 'Eustaquio Santimano',
    license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ternate,_Maluku_Islands,_Indonesia_2.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'raja-ampat',
    subject: 'Piaynemo Island, Raja Ampat, West Papua, Indonesia.jpg',
    author: 'Irma Ade',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Piaynemo_Island,_Raja_Ampat,_West_Papua,_Indonesia.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'malang',
    subject: 'Malang - Kampung Warna-Warni Jodipan - Dec 2024.jpg',
    author: 'Dominic Nelson',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Malang_-_Kampung_Warna-Warni_Jodipan_-_Dec_2024.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'mataram',
    subject: 'Malibu Beach, Lombok (2).jpg',
    author: 'Ezagren (bicara / talk)',
    license: 'Attribution',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Malibu_Beach,_Lombok_(2).jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'labuan-bajo',
    subject: 'Padar Island, Komodo National Park, Indonesia, 20250822 0929 2659.jpg',
    author: 'Jakub Hałun',
    license: 'CC BY 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Padar_Island,_Komodo_National_Park,_Indonesia,_20250822_0929_2659.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'kupang',
    subject: 'Kupang lighthouse and anchorage.JPG',
    author: 'en:User:Chrisdev',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kupang_lighthouse_and_anchorage.JPG',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'pontianak',
    subject: 'Betang Pontianak.jpg',
    author: 'Antonsurya12',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Betang_Pontianak.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'jayapura',
    subject: 'Jayapura Bay - panoramio.jpg',
    author: 'patargogo',
    license: 'CC BY 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jayapura_Bay_-_panoramio.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'belitung',
    subject: 'Pantai Tanjung Tinggi Belitung 02.jpg',
    author: 'Raflinoer32',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pantai_Tanjung_Tinggi_Belitung_02.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'singapura',
    subject: 'ArtScience Museum, Marina Bay Sands, Singapore.jpg',
    author: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:ArtScience_Museum,_Marina_Bay_Sands,_Singapore.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'kuala-lumpur',
    subject: 'Petronas Panorama II.jpg',
    author: 'Someformofhuman',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Petronas_Panorama_II.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'bangkok',
    subject: 'Bangkok skytrain sunset.jpg',
    author: 'User:Diliff',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bangkok_skytrain_sunset.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'phuket',
    subject: 'Banana beach Phuket 2017 - 03.jpg',
    author:
      'This photo was taken by Anton Zelenov. Please credit this with : Photo : Anton Zelenov in the immediate vicinity of the image. If you use one of my photos, please email me (account needed) or leave me a short message on my discussion page. It would be greatly appreciated. Do not copy this image illegally by ignoring the terms of the license below, as it is not in the public domain. If you would like special permission to use, license, or purchase the image please contact me to negotiate terms.',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Banana_beach_Phuket_2017_-_03.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'ho-chi-minh',
    subject: 'Río Saigón, Ciudad Ho Chi Minh, Vietnam, 2013-08-14, DD 29.JPG',
    author: 'Diego Delso',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:R%C3%ADo_Saig%C3%B3n,_Ciudad_Ho_Chi_Minh,_Vietnam,_2013-08-14,_DD_29.JPG',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'tokyo',
    subject: 'Tokyo Tower 2023.jpg',
    author: 'Akonnchiroll',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tokyo_Tower_2023.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'kyoto',
    subject:
      "Founder's Hall gate of Higashi-Honganji Temple, with water reflection, Kyoto, Japan.jpg",
    author: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Founder%27s_Hall_gate_of_Higashi-Honganji_Temple,_with_water_reflection,_Kyoto,_Japan.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'osaka',
    subject: 'Osaka Umeda Sky Building Panoramablick 05.jpg',
    author: 'Zairon',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Osaka_Umeda_Sky_Building_Panoramablick_05.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'seoul',
    subject: '광화문 월대.jpg',
    author: '서울관광 아카이브',
    license: 'KOGL Type 1',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:광화문_월대.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'taipei',
    subject: 'Taipei Taiwan Taipei-101-Tower-01.jpg',
    author: 'CEphoto, Uwe Aranas',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Taipei_Taiwan_Taipei-101-Tower-01.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'hong-kong',
    subject: 'Hong Kong Skyline Restitch - Dec 2007.jpg',
    author: 'Diliff',
    license: 'CC BY 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hong_Kong_Skyline_Restitch_-_Dec_2007.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'dubai',
    subject: 'Skyline-Dubai-2010.jpg',
    author: 'Nepenthes',
    license: 'CC BY-SA 2.5',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Skyline-Dubai-2010.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'istanbul',
    subject: 'Istanbul (34223582516) (cropped).jpg',
    author: 'Pedro Szekely from Los Angeles, USA',
    license: 'CC BY-SA 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Istanbul_(34223582516)_(cropped).jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'london',
    subject: 'Big Ben at sunset - 2014-10-27 17-30.jpg',
    author: 'Colin',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Big_Ben_at_sunset_-_2014-10-27_17-30.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'paris',
    subject: 'Eiffel Tower and Pont Alexandre III at night.jpg',
    author: 'Getfunky Paris',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'roma',
    subject: 'Colosseum in Rome, Italy - April 2007.jpg',
    author: 'Diliff',
    license: 'CC BY-SA 2.5',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Colosseum_in_Rome,_Italy_-_April_2007.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'venesia',
    subject: 'Canal Grande Chiesa della Salute e Dogana dal ponte dell Accademia.jpg',
    author:
      'This Photo was taken by Wolfgang Moroder. Feel free to use my photos, but please mention me as the author and send me a message. This image is not in the public domain. Please respect the copyright protection. It may only be used according to the rules mentioned here. This specifically excludes use in social media, if applicable terms of the licenses listed here are not appropriate. Please do not upload an updated image here without consultation with the Author. The author would like to make corrections only at his own source. This ensures that the changes are preserved.Please if you think that any changes should be required, please inform the author.Otherwise you can upload a new image with a new name. Please use one of the templates derivative or extract.',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Canal_Grande_Chiesa_della_Salute_e_Dogana_dal_ponte_dell_Accademia.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'barcelona',
    subject: 'Sagrada Familia March 2015-10a.jpg',
    author: 'Alvesgaspar',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sagrada_Familia_March_2015-10a.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'amsterdam',
    subject: 'Prinsengracht Amsterdam.jpg',
    author: 'Aforaseem',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Prinsengracht_Amsterdam.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'berlin',
    subject: 'Brandenburger Tor abends.jpg',
    author: 'Thomas Wolf , www.foto-tw.de',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_abends.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'praha',
    subject: 'Prague 07-2016 view from Lesser Town Tower of Charles Bridge img3.jpg',
    author: 'A.Savin',
    license: 'FAL',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'athena',
    subject: 'Parthenon - facade ouest.jpg',
    author: 'Eusebius',
    license: 'CC BY 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Parthenon_-_facade_ouest.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'santorini',
    subject: 'Oia - Santorini - Greece - 16.jpg',
    author: 'Norbert Nagel',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Oia_-_Santorini_-_Greece_-_16.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'new-york',
    subject: 'Lower Manhattan, New York skyline from Liberty Island 2021.jpg',
    author: 'Percival Kestreltail',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Lower_Manhattan,_New_York_skyline_from_Liberty_Island_2021.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'san-francisco',
    subject: 'Golden Gate Bridge by night.jpg',
    author: 'Image taken by Daniel Schwen',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Golden_Gate_Bridge_by_night.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'rio-de-janeiro',
    subject: '1 Forte de Copacabana 2014.jpg',
    author: 'Chensiyuan',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:1_Forte_de_Copacabana_2014.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'mexico-city',
    subject:
      'Vista de la Plaza de la Constitución desde la extensión del paso peatonal de la CDMX.jpg',
    author: 'B.jars',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Vista_de_la_Plaza_de_la_Constituci%C3%B3n_desde_la_extensi%C3%B3n_del_paso_peatonal_de_la_CDMX.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'kairo',
    subject: 'All Gizah Pyramids.jpg',
    author: 'Ricardo Liberato',
    license: 'CC BY-SA 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'marrakesh',
    subject: 'Marrakesh medina (7).JPG',
    author: 'Scailyna',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Marrakesh_medina_(7).JPG',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'cape-town',
    subject: 'Table Mountain DanieVDM.jpg',
    author: 'Danie van der Merwe from Cape Town, South Africa',
    license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Table_Mountain_DanieVDM.jpg',
    modification:
      'Diperkecil ke lebar maksimal 800 px dan dikompresi ulang, tanpa perubahan warna.',
  },
  {
    slot: 'sydney',
    subject: 'Sydney opera house side view.jpg',
    author: 'Mfield, Matthew Field, http://www.photography.mattfield.com',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sydney_opera_house_side_view.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'melbourne',
    subject: 'Melbourne skyline 2008.jpg',
    author: 'Ari Bakker',
    license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Melbourne_skyline_2008.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'auckland',
    subject: 'Auckland Skyline as seen from Devonport 100128 2.jpg',
    author: 'DXR',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Auckland_Skyline_as_seen_from_Devonport_100128_2.jpg',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
  {
    slot: 'hanoi',
    subject: 'Hoan Kiem Lake - Hanoi, Vietnam - DSC03695.JPG',
    author: 'Daderot',
    license: 'CC0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Hoan_Kiem_Lake_-_Hanoi,_Vietnam_-_DSC03695.JPG',
    modification: 'Diperkecil dan dikompresi ulang, tanpa pangkas atau perubahan warna.',
  },
]
