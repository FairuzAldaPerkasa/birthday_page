import { mediaUrl } from '../utils/mediaUrl';

export interface PhotoItem {
  src: string;
  caption: string;
  alt: string;
}

export const DODGE_MESSAGES: string[] = [
  'Eits, nggak bisa pencet tombol ini wkwk!',
  'Yakin bukan Zalfa? Bohong dosa lho!',
  'Tombol tolaknya lagi ngambek, pencet yang pink aja!',
  'Nice try cantik, Fairuz cuma bikin web ini buat Zalfa!',
  'Udah ngaku aja kalau kamu kesayangannya Fairuz hehe',
];

export const CHARACTER_STATS = [
  { label: 'Cutie & Chubby Cheek', value: 'MAX', width: '100%', color: '#F48FB1' },
  { label: 'Attractive & Pesona', value: '999+', width: '100%', color: '#C5B3FF' },
  { label: 'Resilience & Semangat', value: '999', width: '98%', color: '#8EDCB5' },
  { label: 'Kesayangan Fairuz', value: 'UNLIMITED', width: '100%', color: '#FFD97D', shimmer: true },
];

export const SASA_PHOTOS: PhotoItem[] = [
  {
    src: mediaUrl('photos/sasa-1.jpg'),
    caption: 'Momen seru di Studio Kreasi Sasa bareng tim dengan apron merah',
    alt: 'Foto bersama tim magang PT Sasa Inti dengan apron merah',
  },
  {
    src: mediaUrl('photos/sasa-2.jpeg'),
    caption: 'Anak magang paling lucu pakai helm safety putih di lokasi kerja',
    alt: 'Zalfa selfie memakai helm safety putih saat magang di PT Sasa Inti',
  },
];

export const UI_PHOTOS: PhotoItem[] = [
  {
    src: mediaUrl('photos/ui-1.jpeg'),
    caption: 'Akhirnya sampai di Balairung UI dengan toga kebanggaan FTUI',
    alt: 'Zalfa memakai toga wisuda UI di Balairung',
  },
  {
    src: mediaUrl('photos/ui-2.jpeg'),
    caption: 'Hadiya Zalfa Amanda, S.T. resmi lulus dari Teknik Industri UI',
    alt: 'Zalfa memegang buket bunga di depan banner kelulusan',
  },
  {
    src: mediaUrl('photos/ui-3.jpeg'),
    caption: 'Senyum lega dan bangga di dinding bata merah Teknik Industri UI',
    alt: 'Zalfa memegang buket bunga pink di depan tulisan Teknik Industri UI',
  },
];

export const JAPAN_PHOTOS: PhotoItem[] = [
  {
    src: mediaUrl('photos/japan-1.jpg'),
    caption: 'Mode liburan terbuka di Kyoto dengan kimono bunga yang cantik banget',
    alt: 'Foto liburan Zalfa di Jepang memakai kimono bunga 1',
  },
  {
    src: mediaUrl('photos/japan-2.jpg'),
    caption: 'Main ke kuil merah Kyoto sambil menikmati suasana tenang',
    alt: 'Foto liburan Zalfa di Jepang memakai kimono bunga 2',
  },
  {
    src: mediaUrl('photos/japan-3.jpg'),
    caption: 'Cantik banget pakai hijab maroon dan hiasan bunga di rambut',
    alt: 'Foto liburan Zalfa di Jepang memakai kimono bunga 3',
  },
  {
    src: mediaUrl('photos/japan-4.jpg'),
    caption: 'Healing paling pantes setelah semua perjuangan skripsi selesai',
    alt: 'Foto liburan Zalfa di Jepang memakai kimono bunga 4',
  },
  {
    src: mediaUrl('photos/japan-5.jpg'),
    caption: 'Waktunya nyeruput matcha hangat di tengah perjalanan Kyoto',
    alt: 'Foto Zalfa menikmati matcha di Jepang',
  },
  {
    src: mediaUrl('photos/japan-6.jpg'),
    caption: 'Salah satu senyum paling bahagia yang kamu dapat tahun ini',
    alt: 'Foto liburan Zalfa di Jepang memakai kimono bunga 6',
  },
];

export const KAKEK_PHOTO: PhotoItem = {
  src: mediaUrl('photos/kakek.jpg'),
  caption: 'Peluk hangat dan doa terbaik untuk Kakek tersayang',
  alt: 'Foto hangat Zalfa tersenyum bersama almarhum Kakek',
};

export const BOOTCAMP_PHOTO: PhotoItem = {
  src: mediaUrl('photos/bootcamp.jpg'),
  caption: 'Tetap bangkit dan upgrade value diri lewat bootcamp',
  alt: 'Foto kebersamaan Zalfa saat mengikuti bootcamp',
};

export const MANDIRI_PHOTO: PhotoItem = {
  src: mediaUrl('photos/mandiri.jpeg'),
  caption: 'Semua doa dan usaha terbayar lunas di Maganghub Mandiri Batch 3B',
  alt: 'Zalfa tersenyum cerah memakai batik setelah diterima Maganghub Mandiri',
};

export const COUPLE_PHOTOS: PhotoItem[] = [
  {
    src: mediaUrl('photos/couple-1.jpg'),
    caption: 'Mirror selfie sore sore yang hangat',
    alt: 'Foto mirror selfie Fairuz dan Zalfa',
  },
  {
    src: mediaUrl('photos/couple-2.jpg'),
    caption: 'Gaya lucu kita di photobooth rak buku',
    alt: 'Foto berdua Fairuz dan Zalfa di photobooth rak buku 1',
  },
  {
    src: mediaUrl('photos/couple-3.jpg'),
    caption: 'Dua orang paling betah ketawa bareng',
    alt: 'Foto berdua Fairuz dan Zalfa di photobooth rak buku 2',
  },
  {
    src: mediaUrl('photos/couple-4.jpg'),
    caption: 'Simpan semua momen sederhana kayak gini',
    alt: 'Foto berdua Fairuz dan Zalfa di photobooth rak buku 3',
  },
  {
    src: mediaUrl('photos/couple-5.jpg'),
    caption: 'Strip photobooth favorit kita berdua',
    alt: 'Photobooth strip ATEDOZ Fairuz dan Zalfa',
  },
  {
    src: mediaUrl('photos/couple-6.jpg'),
    caption: 'Edisi pose jahil di studio abu abu',
    alt: 'Foto berdua Fairuz dan Zalfa di studio abu abu 1',
  },
  {
    src: mediaUrl('photos/couple-7.jpg'),
    caption: 'Pipi chubby kesayangan Fairuz',
    alt: 'Foto berdua Fairuz dan Zalfa di studio abu abu 2',
  },
  {
    src: mediaUrl('photos/couple-8.jpg'),
    caption: 'Tempat paling nyaman buat pulang',
    alt: 'Foto berdua Fairuz dan Zalfa di studio abu abu 3',
  },
  {
    src: mediaUrl('photos/couple-9.jpg'),
    caption: 'Heart sign buat Zalfa yang ulang tahun ke 23',
    alt: 'Foto berdua Fairuz dan Zalfa pose heart di pipi',
  },
];

export const BIRTHDAY_LETTER_PARAGRAPHS: string[] = [
  'Selamat ulang tahun yang ke 23, Hadiya Zalfa Amanda, pacarku sayang. 🤍',
  'Hai, aku pacar kamu! Kalau diingat lagi, our first meeting kinda awkward I think hahaha. Siapa yang expect kalau kita bakalan sedekat ini sehabis magang, walaupun jujur aja aku tahu sebenernya kamu yang naksir aku duluan kan wkwkwkwk.',
  'Aku juga nggak nyangka perjalanan kita bisa sejauh ini sampai hari ini. Apalagi waktu kita baru mulai dekat, aku malah harus lanjut pendidikan di Jogja dan kita harus ngejalanin LDR huhuhu. Tapi kamu hebat banget, kamu tetap sabar nemenin aku dari zaman kuliah, dari mulai lulus, sampai sekarang akhirnya aku udah di Tangerang dan lebih dekat sama kamu. Ya walaupun sampai sekarang kita belum bisa tiap minggu ketemu juga hikss sedih... tapi terima kasih banyak ya udah selalu ada dan nemenin aku dari dulu sampai detik ini.',
  'Tahun ini juga jadi tahun yang luar biasa buat kamu, dan aku nggak berhenti bangga lihat semua proses kamu. Dari kamu nyelesain magang di PT Sasa Inti, resmi lulus menyandang gelar Hadiya Zalfa Amanda, S.T. dari Teknik Industri UI, sampai senyum bahagia kamu waktu liburan ke Jepang.',
  'Tapi yang bikin aku paling kagum sama kamu justru waktu kamu ngelewatin masa berat tahun ini. Aku tahu gimana sedihnya kamu waktu kehilangan Kakek sepulang dari Jepang, tapi aku yakin banget di atas sana Kakek pasti tenang, tersenyum, dan bangga luar biasa lihat cucunya tumbuh sehebat sekarang. Aku juga jadi saksi gimana sedihnya kamu waktu sempat ketolak Maganghub Batch 2 dan 3A. Tapi bukannya nyerah, waktu lagi sedih pun kamu malah milih bangkit ikut bootcamp buat upgrade value diri kamu sendiri, sampai akhirnya kebayar lunas dan keterima di Maganghub Mandiri Batch 3B. Kamu keren banget, sayang.',
  'Di umur 23 ini, semoga langkah kamu selalu dimudahkan, hati kamu selalu bahagia, dan semua hal baik datang ke hidup kamu. Kalau nanti ada hari yang capek, istirahat ya, karena ada aku yang bakal selalu dukung dan bangga sama kamu. I hope kita bersama terus, saling jaga, dan selalu barengan upgrading diri sampai kita siap melangkah ke jenjang berikutnya ya, sayang.',
  'Happy Level 23, Zalfaku! 🎂✨',
];
