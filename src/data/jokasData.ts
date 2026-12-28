export const WHATSAPP_NUMBER = '6285137270793';
export const DEFAULT_WA_MESSAGE =
  'Halo Admin JOKAS.BDG., saya ingin konsultasi mengenai layanan pengerjaan tugas/project.';

export const BRAND_LOGO_URL =
  'https://ik.imagekit.io/ciev6dpgs/jokas/WhatsApp%20Image%202026-05-19%20at%2014.27.52.jpeg?updatedAt=1779175694274';

export const INSTAGRAM_HANDLE = '@jokas.bdg';
export const INSTAGRAM_URL = 'https://www.instagram.com/jokas.bdg/';
export const INSTAGRAM_QR_URL = '/assets/aistudio/jokas.bdg_qr_cf43e22e.png';

export interface HeroMediaItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  index: string;
}

export const HERO_MEDIA: HeroMediaItem[] = [
  {
    id: 'hero-1',
    index: '01',
    src: 'https://ik.imagekit.io/ciev6dpgs/jokas/1.jpg?updatedAt=1779173520921',
    alt: 'Dokumentasi layanan dan hasil pengerjaan JOKAS.BDG. 01',
    caption: 'Pendampingan Akademik & Digital',
  },
  {
    id: 'hero-2',
    index: '02',
    src: 'https://ik.imagekit.io/ciev6dpgs/jokas/2.jpg?updatedAt=1779173520993',
    alt: 'Dokumentasi layanan dan hasil pengerjaan JOKAS.BDG. 02',
    caption: 'Rapi, Terukur & Tepat Waktu',
  },
];

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Bukti Nyata', href: '#bukti' },
  { label: 'FAQ', href: '#faq' },
];

export interface HighlightItem {
  index: string;
  badge: string;
  title: string;
  description: string;
}

export const HERO_HIGHLIGHTS: HighlightItem[] = [
  {
    index: '01',
    badge: 'Terjadwal',
    title: 'Pengerjaan Cepat',
    description:
      'Sistem kerja terjadwal agar tugas mepet maupun proyek selesai tepat waktu.',
  },
  {
    index: '02',
    badge: 'Transparan',
    title: 'Harga Pelajar',
    description:
      'Estimasi biaya transparan & fleksibel menyesuaikan tingkat kerumitan.',
  },
  {
    index: '03',
    badge: 'Pendampingan',
    title: 'Revisi Tersedia',
    description:
      'Pendampingan penyesuaian hasil hingga sesuai catatan revisi atau brief.',
  },
];

export interface ServiceItem {
  code: string;
  title: string;
  description: string;
  badge?: string;
  featured?: boolean;
  colSpanClass: string;
  horizontal?: boolean;
  points: [string, string, string];
  waPrompt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    code: '/01',
    title: 'Tugas Kuliah & Skripsi',
    description:
      'Pendampingan menyeluruh dari makalah mingguan hingga olah data dan penyelesaian bab akhir skripsi sesuai pedoman kampus.',
    badge: 'Paling Banyak Dicari',
    featured: true,
    colSpanClass: 'lg:col-span-7',
    points: [
      'Makalah, Essay & Review Jurnal',
      'Olah Data SPSS, R, Excel & JASP',
      'Bab 1–5 Skripsi & Parafrase Turnitin',
    ],
    waPrompt:
      'Halo Admin JOKAS.BDG., saya ingin konsultasi layanan /01 Tugas Kuliah & Skripsi. Berikut kebutuhan singkat saya:',
  },
  {
    code: '/02',
    title: 'Web Development',
    description:
      'Pembuatan website modern, responsif, dan cepat untuk tugas akhir informatika, personal branding, maupun kebutuhan bisnis lokal.',
    badge: 'Custom & Cepat',
    colSpanClass: 'lg:col-span-5',
    points: [
      'Landing Page & Company Profile',
      'Web Portofolio Modern',
      'Sistem Informasi & CRUD Custom',
    ],
    waPrompt:
      'Halo Admin JOKAS.BDG., saya ingin konsultasi layanan /02 Web Development. Berikut kebutuhan website saya:',
  },
  {
    code: '/03',
    title: 'Bantuan Tugas SD – SMA',
    description:
      'Bantuan pengerjaan soal dan ringkasan materi terstruktur agar mudah dipelajari ulang untuk ulangan.',
    colSpanClass: 'md:col-span-6 lg:col-span-4',
    points: [
      'PR & Tugas Harian',
      'Rangkuman Materi',
      'Latihan Persiapan Ujian',
    ],
    waPrompt:
      'Halo Admin JOKAS.BDG., saya ingin konsultasi layanan /03 Bantuan Tugas SD – SMA. Mata pelajaran dan deadline:',
  },
  {
    code: '/04',
    title: 'UI/UX Design',
    description:
      'Perancangan alur dan antarmuka aplikasi yang rapi, siap dipresentasikan maupun langsung diimplementasikan developer.',
    colSpanClass: 'md:col-span-6 lg:col-span-4',
    points: [
      'Wireframe & User Flow',
      'Desain UI Figma',
      'Prototype Interaktif',
    ],
    waPrompt:
      'Halo Admin JOKAS.BDG., saya ingin konsultasi layanan /04 UI/UX Design (Figma/Prototype). Brief singkat:',
  },
  {
    code: '/05',
    title: 'Desain Grafis & PPT',
    description:
      'Materi visual editorial yang bersih untuk presentasi akademik, publikasi acara kampus, dan kebutuhan media sosial.',
    colSpanClass: 'md:col-span-12 lg:col-span-4',
    points: [
      'Slide PPT Sempro & Sidang',
      'Poster, Infografis & Banner',
      'Konten Feed & Story Sosmed',
    ],
    waPrompt:
      'Halo Admin JOKAS.BDG., saya ingin konsultasi layanan /05 Desain Grafis & PPT. Jenis desain dan deadline:',
  },
  {
    code: '/06',
    title: 'Ketik & Olah Dokumen',
    description:
      'Rapikan format dokumen panjang agar memenuhi standar penulisan institusi, lengkap dengan penomoran dan daftar isi otomatis.',
    colSpanClass: 'md:col-span-12 lg:col-span-12',
    horizontal: true,
    points: [
      'Layouting & Daftar Isi Otomatis',
      'Pengetikan Cepat Dokumen',
      'Konversi & Rapikan PDF/Word',
    ],
    waPrompt:
      'Halo Admin JOKAS.BDG., saya ingin konsultasi layanan /06 Ketik & Olah Dokumen. Jumlah halaman dan deadline:',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  category: 'Academic' | 'Digital';
  rating: string;
  quote: string;
  spanClass?: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rizky Ramadhan',
    initials: 'RR',
    role: 'Mahasiswa Manajemen • Bandung',
    category: 'Academic',
    rating: '5.0 ★',
    quote:
      'Olah data SPSS Bab 4 selesai lebih cepat dari jadwal sidang yang mepet. Output tabelnya sudah dirapikan lengkap dengan interpretasi bahasa yang mudah dijelaskan ke dosen penguji.',
    spanClass: 'lg:col-span-7',
  },
  {
    id: 't2',
    name: 'Sari Puspita',
    initials: 'SP',
    role: 'Founder Brand Lokal • Cimahi',
    category: 'Digital',
    rating: '5.0 ★',
    quote:
      'Landing page usaha kami jadi jauh lebih bersih dan langsung terhubung ke WhatsApp. Proses diskusi brief jelas dari awal, tanpa biaya tambahan mendadak.',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 't3',
    name: 'Budi Ardiansyah',
    initials: 'BA',
    role: 'Mahasiswa Teknik Informatika • Bandung',
    category: 'Digital',
    rating: '4.9 ★',
    quote:
      'Minta bantuan desain UI Figma dan prototype aplikasi tugas akhir. Komponen rapi, auto-layout jalan semua, dan revisi minor ditangani cepat.',
    spanClass: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 't4',
    name: 'Amanda Putri',
    initials: 'AP',
    role: 'Mahasiswi Ilmu Komunikasi • Jatinangor',
    category: 'Academic',
    rating: '4.9 ★',
    quote:
      'Parafrase Turnitin dan layout daftar isi otomatis beneran nyelametin sebelum deadline unggah perpustakaan. Skor turun sesuai batas kampus dan format tetap presisi.',
    spanClass: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 't5',
    name: 'Kevin Sanjaya',
    initials: 'KS',
    role: 'Pelajar SMA Kelas 12 • Bandung',
    category: 'Academic',
    rating: '4.8 ★',
    quote:
      'Slide PPT presentasi kelompok dan rangkuman materinya enak dibaca, nggak penuh teks. Admin ramah dan estimasi harganya pas buat kantong pelajar.',
    spanClass: 'md:col-span-12 lg:col-span-4',
  },
];

export type ProofCategory = 'Semua' | 'Chat' | 'Payment' | 'Process';

export const PROOF_TABS: { value: ProofCategory; label: string }[] = [
  { value: 'Semua', label: 'Semua' },
  { value: 'Chat', label: 'Chat Kepuasan' },
  { value: 'Payment', label: 'Payment' },
  { value: 'Process', label: 'Process' },
];

export interface ProofItem {
  id: number;
  title: string;
  category: Exclude<ProofCategory, 'Semua'>;
  image: string;
}

export const proofs: ProofItem[] = [
  {
    id: 1,
    title: 'Chat Kepuasan',
    category: 'Chat',
    image: 'https://ik.imagekit.io/ciev6dpgs/jokas/6.png',
  },
  {
    id: 2,
    title: 'Bukti Transfer Mandiri',
    category: 'Payment',
    image: 'https://ik.imagekit.io/ciev6dpgs/jokas/7.png',
  },
  {
    id: 3,
    title: 'Proses PPT Sempro',
    category: 'Process',
    image: 'https://ik.imagekit.io/ciev6dpgs/jokas/8.png',
  },
  {
    id: 4,
    title: 'Testi',
    category: 'Chat',
    image: 'https://ik.imagekit.io/ciev6dpgs/jokas/2.png',
  },
  {
    id: 5,
    title: 'Bukti Dana',
    category: 'Payment',
    image: 'https://ik.imagekit.io/ciev6dpgs/jokas/image.png',
  },
  {
    id: 6,
    title: 'Pengerjaan Skripsi',
    category: 'Process',
    image: 'https://ik.imagekit.io/ciev6dpgs/jokas/image(1).png',
  },
];

export interface FaqItem {
  id: string;
  index: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    index: '01',
    question: 'Apakah identitas dan file tugas saya aman?',
    answer:
      'Sangat aman. Seluruh data pribadi, nama kampus, dan dokumen yang Anda kirimkan dijaga kerahasiaannya. File hanya diakses oleh pengerja yang menangani pesanan Anda dan tidak pernah dipublikasikan tanpa izin serta penyamaran identitas.',
  },
  {
    id: 'faq-2',
    index: '02',
    question: 'Berapa lama proses pengerjaannya?',
    answer:
      'Waktu pengerjaan menyesuaikan tingkat kerumitan dan panjang tugas. Untuk tugas harian, PPT, atau olah dokumen umumnya 1–2 hari kerja (tersedia slot ekspres sesuai antrean). Untuk skripsi, olah data kompleks, atau website custom biasanya 3–14 hari dengan pembaruan progres berkala.',
  },
  {
    id: 'faq-3',
    index: '03',
    question: 'Apakah tersedia garansi revisi?',
    answer:
      'Ya, revisi tersedia untuk memastikan hasil sesuai dengan brief awal dan catatan dosen atau pembimbing. Penyesuaian minor sesuai kesepakatan awal tidak dikenakan biaya tambahan. Jika ada perubahan ruang lingkup baru di luar brief, admin akan mengonfirmasi biayanya terlebih dahulu secara transparan.',
  },
  {
    id: 'faq-4',
    index: '04',
    question: 'Bagaimana sistem pembayarannya?',
    answer:
      'Pembayaran menggunakan sistem DP minimal 50% untuk mengamankan slot pengerjaan, dan sisa 50% dilunasi setelah progres atau pratinjau hasil selesai dikirimkan sebelum file final diserahkan. Pembayaran dapat dilakukan melalui transfer bank maupun QRIS/e-wallet.',
  },
];

export const ORDER_CATEGORIES = [
  '/01 Tugas Kuliah & Skripsi',
  '/02 Web Development',
  '/03 Bantuan Tugas SD – SMA',
  '/04 UI/UX Design',
  '/05 Desain Grafis & PPT',
  '/06 Ketik & Olah Dokumen',
] as const;

export const DEADLINE_PRESETS = [
  'Hari Ini (Ekspres)',
  'Besok',
  '3 Hari Lagi',
  '1 Minggu',
] as const;
