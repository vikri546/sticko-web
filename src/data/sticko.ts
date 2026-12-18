export const STICKO_LINKS = {
  downloadAndroidApk:
    "https://github.com/vikri546/sticko/releases/download/sticko-9/sticko-app-2.0.2.apk",
  githubReleases: "https://github.com/vikri546/sticko/releases/latest",
  whatsappChannel: "https://whatsapp.com/channel/0029VbAljqF90x2s4eNaCk0A",
  whatsappChatbot: "https://wa.me/6285165569106?text=!menu",
} as const;

export const CREATOR_LINKS = {
  instagramUrl: "https://www.instagram.com/ardnsyh3162",
  facebookUrl: "https://www.facebook.com/ardnsyh3162",
  tiktokUrl: "https://www.tiktok.com/@user.pkri",
  twitterUrl: "https://x.com/Vikri3162",
  linkedinUrl: "https://www.linkedin.com/in/vikri-ardiansyah/",
  supportMeUrl: "https://saweria.co/pkri",
  supportEmail: "vikriardiansyah3162@gmail.com",
} as const;

export const STICKO_META = {
  creator: "pkri",
} as const;

export type FormatId = "statis" | "animasi" | "audio" | "brat";

export interface StickerFormatSpec {
  id: FormatId;
  numeral: string;
  label: string;
  title: string;
  badge?: string;
  specTag: string;
  summary: string;
  bullets: string[];
  accentColor: string;
}

export const STICKO_FORMATS: StickerFormatSpec[] = [
  {
    id: "statis",
    numeral: "01",
    label: "Statis",
    title: "Stiker Statis",
    specTag: "PNG · JPG · WebP · Auto-Crop 1:1",
    summary:
      "Impor foto galeri, meme, atau potongan gambar langsung menjadi paket stiker 512×512 siap sinkron ke WhatsApp.",
    bullets: [
      "Mendukung file PNG, JPG, dan WebP dari galeri Android.",
      "Auto-crop 1:1 presisi agar tidak terpotong di ruang obrolan.",
      "Susun hingga 30 stiker per paket dengan ikon paket otomatis.",
    ],
    accentColor: "#16A34A",
  },
  {
    id: "animasi",
    numeral: "02",
    label: "Animasi",
    title: "Stiker Animasi",
    specTag: "GIF Bergerak · Maks 500 KB · WebP Animasi",
    summary:
      "Ubah file GIF bergerak menjadi stiker animasi WhatsApp dengan konversi otomatis ke format WebP animasi yang ringan.",
    bullets: [
      "Konversi otomatis GIF ke WebP animasi siap kirim di WhatsApp.",
      "Optimasi ukuran otomatis mengikuti batas maksimal 500 KB.",
      "Tersedia juga paket kurasi GIF bawaan (Stiker-Gif-1 & Stiker-Gif-2).",
    ],
    accentColor: "#1E5BFF",
  },
  {
    id: "audio",
    numeral: "03",
    label: "Audio",
    title: "Stiker Audio",
    specTag: "MP4 Bersuara · 10s Aplikasi / 30s Bot WA",
    summary:
      "Buat stiker berdurasi dengan audio MP4 untuk reaksi obrolan yang lebih ekspresif, baik langsung di aplikasi maupun lewat Bot WA.",
    bullets: [
      "Proses klip MP4 bersuara hingga 10 detik langsung di aplikasi Sticko.",
      "Butuh lebih panjang? Kirim lewat Chatbot WA Sticko hingga 30 detik.",
      "Dapatkan kiriman stiker audio harian melalui Channel WhatsApp resmi.",
    ],
    accentColor: "#FF4D1F",
  },
  {
    id: "brat",
    numeral: "04",
    label: "Brat",
    title: "Stiker Brat",
    badge: "NEW",
    specTag: "Teks 1:1 · Mode Putih & Hitam",
    summary:
      "Ketik kata atau kalimat singkat, pilih latar putih atau hitam pekat, lalu simpan instan sebagai stiker teks Brat 1:1.",
    bullets: [
      "Hadir langsung di Sticko tanpa perlu aplikasi editor terpisah.",
      "Dua mode kontras instan: teks hitam di latar putih atau sebaliknya.",
      "Rasio kotak 1:1 rapi langsung masuk ke paket stiker pilihanmu.",
    ],
    accentColor: "#CEFF00",
  },
];

export type PackFilter =
  | "Semua"
  | "Stiker-Kucing-1"
  | "Stiker-Anime-1"
  | "Stiker-Kartun-1"
  | "Stiker-Gif-1/2";

export interface StickerItem {
  id: string;
  src: string;
  alt: string;
  pack: Exclude<PackFilter, "Semua">;
  animated?: boolean;
}

export const CURATED_STICKERS: StickerItem[] = [
  {
    id: "cat-wkwkwk",
    src: "/stickers/cat-wkwkwk.jpg",
    alt: "Stiker kucing ekspresi wkwkwk datar dari paket Stiker-Kucing-1",
    pack: "Stiker-Kucing-1",
  },
  {
    id: "kartun-peduli",
    src: "/stickers/kartun-peduli.png",
    alt: "Stiker kartun ekspresi santai dari paket Stiker-Kartun-1",
    pack: "Stiker-Kartun-1",
  },
  {
    id: "anime-dipikir",
    src: "/stickers/anime-dipikir.jpg",
    alt: "Stiker anime sedang berpikir dari paket Stiker-Anime-1",
    pack: "Stiker-Anime-1",
  },
  {
    id: "gif-cat-phone",
    src: "/stickers/gif-cat-phone.gif",
    alt: "Stiker animasi GIF kucing melihat ponsel dari paket Stiker-Gif-2",
    pack: "Stiker-Gif-1/2",
    animated: true,
  },
  {
    id: "cat-becanda",
    src: "/stickers/cat-becanda.jpg",
    alt: "Stiker kucing heran dari paket Stiker-Kucing-1",
    pack: "Stiker-Kucing-1",
  },
  {
    id: "kartun-cabut",
    src: "/stickers/kartun-cabut.png",
    alt: "Stiker kartun pamit cabut dari paket Stiker-Kartun-1",
    pack: "Stiker-Kartun-1",
  },
  {
    id: "anime-shikatanai",
    src: "/stickers/anime-shikatanai.jpg",
    alt: "Stiker anime shikatanai dari paket Stiker-Anime-1",
    pack: "Stiker-Anime-1",
  },
  {
    id: "gif-cat-wow",
    src: "/stickers/gif-cat-wow.gif",
    alt: "Stiker animasi GIF kucing kaget dari paket Stiker-Gif-1",
    pack: "Stiker-Gif-1/2",
    animated: true,
  },
  {
    id: "cat-reaksi-jujur",
    src: "/stickers/cat-reaksi-jujur.jpg",
    alt: "Stiker kucing reaksi jujur dari paket Stiker-Kucing-1",
    pack: "Stiker-Kucing-1",
  },
  {
    id: "kartun-mencurigakan",
    src: "/stickers/kartun-mencurigakan.png",
    alt: "Stiker kartun mencurigakan dari paket Stiker-Kartun-1",
    pack: "Stiker-Kartun-1",
  },
  {
    id: "cat-semangat",
    src: "/stickers/cat-semangat.jpg",
    alt: "Stiker kucing mengepal cakar dari paket Stiker-Kucing-1",
    pack: "Stiker-Kucing-1",
  },
  {
    id: "gif-cat-night",
    src: "/stickers/gif-cat-night.gif",
    alt: "Stiker animasi GIF kucing begadang di kasur dari paket Stiker-Gif-2",
    pack: "Stiker-Gif-1/2",
    animated: true,
  },
  {
    id: "anime-selatan",
    src: "/stickers/anime-selatan.jpg",
    alt: "Stiker anime reaksi santai dari paket Stiker-Anime-1",
    pack: "Stiker-Anime-1",
  },
  {
    id: "kartun-tergantung",
    src: "/stickers/kartun-tergantung.png",
    alt: "Stiker kartun tergantung orangnya dari paket Stiker-Kartun-1",
    pack: "Stiker-Kartun-1",
  },
  {
    id: "cat-nunjuk",
    src: "/stickers/cat-nunjuk.jpg",
    alt: "Stiker kucing menunjuk kamera dari paket Stiker-Kucing-1",
    pack: "Stiker-Kucing-1",
  },
  {
    id: "kartun-ea",
    src: "/stickers/kartun-ea.png",
    alt: "Stiker kartun reaksi ea dari paket Stiker-Kartun-1",
    pack: "Stiker-Kartun-1",
  },
];

export const BUILTIN_CATEGORIES = [
  "Populer",
  "Anime",
  "Kucing",
  "Hitam",
  "Kartun",
  "Absurd",
  "Timpa",
  "Global",
  "Ekspresi",
  "Tipografi",
  "Sketsa",
  "Hewan",
  "Santai",
  "Kerja",
  "Tanaman",
  "Romantis",
] as const;

export interface BotCommand {
  cmd: string;
  label: string;
  description: string;
  example: string;
}

export const BOT_COMMANDS: BotCommand[] = [
  {
    cmd: "!sa",
    label: "Stiker Audio 30s",
    description:
      "Kirim video MP4 dengan caption !sa untuk membuat stiker audio WhatsApp berdurasi hingga 30 detik.",
    example: "MP4 (≤ 30s) + caption !sa",
  },
  {
    cmd: "!s",
    label: "Stiker Instan",
    description:
      "Konversi foto, gambar, atau GIF pendek menjadi stiker WhatsApp 1:1 langsung di ruang obrolan.",
    example: "Foto / GIF + caption !s",
  },
  {
    cmd: "!brat",
    label: "Stiker Teks Brat",
    description:
      "Buat stiker teks Brat kotak 1:1 langsung dari pesan teks WhatsApp tanpa membuka editor.",
    example: "!brat otw bentar lagi",
  },
  {
    cmd: "!smeme",
    label: "Stiker Meme",
    description:
      "Tambahkan teks meme atas dan bawah langsung pada gambar lalu ubah otomatis jadi stiker.",
    example: "Gambar + !smeme atas|bawah",
  },
  {
    cmd: "!wm",
    label: "Ubah Watermark",
    description:
      "Atur ulang nama paket dan nama kreator pada stiker yang dibalas agar rapi di koleksimu.",
    example: "Balas stiker + !wm paket|pkri",
  },
];

export const SHOWREEL_SCREENS = [
  {
    id: "beranda",
    label: "Beranda",
    title: "Kurasi & Pencarian Cepat",
    detail: "Jelajahi 16 kategori bawaan, tagar custom, dan paket pilihan developer.",
    src: "/media/ui-beranda.jpg",
  },
  {
    id: "buat",
    label: "4 Format",
    title: "Studio Pembuatan Paket",
    detail: "Pilih Statis, Animasi GIF, Audio MP4, atau Stiker Brat baru dalam satu menu.",
    src: "/media/ui-create-formats.jpg",
  },
  {
    id: "koleksi",
    label: "Koleksi",
    title: "Sinkronisasi 1-Ketuk ke WA",
    detail: "Pantau status Di WA, atur tampilan Grid/List, dan sinkronkan ulang kapan saja.",
    src: "/media/ui-koleksi.jpg",
  },
  {
    id: "kategori",
    label: "Kategori",
    title: "16 Kategori + Tagar Custom",
    detail: "Kelompokkan ratusan stiker agar gampang dicari saat obrolan lagi ramai.",
    src: "/media/ui-kategori.jpg",
  },
] as const;

export const SHOWREEL_CAPABILITIES = [
  {
    id: "sync",
    numeral: "01",
    title: "WA Original, Business & Dual App",
    description:
      "Pilih target WhatsApp langsung dari pengaturan integrasi—satu ketuk untuk menyinkronkan paket ke WA Original, WA Business, maupun Dual App.",
  },
  {
    id: "backup",
    numeral: "02",
    title: "Backup ZIP Lokal",
    description:
      "Simpan seluruh paket stiker dan metadata sebagai arsip ZIP lokal di penyimpanan perangkat. Pulihkan koleksi kapan saja tanpa bergantung server cloud.",
  },
  {
    id: "update",
    numeral: "03",
    title: "Notifikasi Update Latar Belakang",
    description:
      "Sticko mengecek rilis baru di latar belakang dan mengirimkan notifikasi ketika pembaruan aplikasi terbaru tersedia di GitHub Releases.",
  },
] as const;

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: "install-android",
    question: "Bagaimana cara menginstal Sticko di Android?",
    answer:
      "Klik tombol Download for Android untuk mengunduh file instalasi resmi dari GitHub Releases. Setelah selesai, buka file tersebut lalu izinkan opsi 'Instal aplikasi dari sumber ini' pada pengaturan Android jika diminta. Versi iOS saat ini sedang dalam tahap pengembangan (Upcoming).",
  },
  {
    id: "audio-limit",
    question: "Apa bedanya stiker audio 10 detik di aplikasi dan 30 detik di Bot WA?",
    answer:
      "Di dalam aplikasi Sticko, pembuatan paket Stiker Audio mendukung klip MP4 bersuara hingga 10 detik agar tetap ringan dan cepat diproses secara lokal di perangkat. Jika kamu membutuhkan stiker audio berdurasi lebih panjang hingga 30 detik, gunakan perintah !sa melalui Chatbot WhatsApp Sticko.",
  },
  {
    id: "wa-targets",
    question: "Apakah Sticko mendukung WhatsApp Business dan Dual App?",
    answer:
      "Ya. Di menu Pengaturan & Integrasi WhatsApp, kamu dapat menentukan target sinkronisasi ke WhatsApp Original, WhatsApp Business, maupun WhatsApp Dual App sehingga paket stiker langsung muncul di aplikasi WhatsApp yang kamu pakai.",
  },
  {
    id: "developer-packs",
    question: "Bagaimana cara mengunduh paket stiker kurasi developer?",
    answer:
      "Buka tab Beranda di Sticko dan pilih paket resmi bawaan developer seperti Stiker-Kucing-1, Stiker-Anime-1, Stiker-Kartun-1, atau Stiker-Gif-1/2 (masing-masing berisi 30 stiker). Paket diunduh secara on-demand dengan auto-crop 1:1 agar ukuran awal aplikasi tetap hemat memori.",
  },
  {
    id: "local-zip",
    question: "Apakah Backup ZIP lokal aman untuk menyimpan koleksi stiker?",
    answer:
      "Aman. Fitur Backup ZIP lokal mengekspor seluruh paket stiker langsung ke penyimpanan internal perangkat dalam format arsip .zip tanpa mengunggah file pribadimu ke server pihak ketiga. Kamu bisa memindahkan arsip tersebut atau mengimpornya kembali saat berganti ponsel.",
  },
];
