/* ==========================================================
   Data situs Formada (Komunitas Gotong Royong Peduli Lingkungan)
   Semua halaman membaca data dari berkas ini.
   Ubah isi di sini, tampilan di semua halaman ikut berubah.
   ========================================================== */

const DATA_PROFIL = {
  nama: "Formada",
  tema: "Komunitas Gotong Royong Peduli Lingkungan",
  slogan: "Bersama bersihkan, bersama jaga.",
  ketua: "Salto Hutabarat",
  anggaranTotal: 1000000,
  /* GANTI dengan tautan repositori GitHub tim yang sebenarnya */
  tautanRepo: "https://github.com/isi-nama-pengguna/formada-web",
  anggota: [
    {
      nama: "Amelia Listifani",
      nim: "250305015",
      bagian: [
        "Desain visual dan CSS seluruh halaman",
        "Halaman Beranda, Tentang, dan Galeri (lightbox)",
        "Penulisan README dan pengambilan foto",
      ],
    },
    {
      nama: "Laras Soviani",
      nim: "250305014",
      bagian: [
        "Data kegiatan dan JavaScript katalog serta detail",
        "Fitur interaktif Tantangan Aksi Hijau",
        "Halaman Kontak (validasi formulir dan localStorage)",
      ],
    },
  ],
};

/* Daftar kegiatan: dipakai di Beranda, Katalog, dan Detail.
   Jumlah seluruh anggaran = Rp1.000.000 (sesuai anggaran dari ketua). */
const DAFTAR_KEGIATAN = [
  {
    id: "bersih-parit-jalan-utama",
    judul: "Pembersihan Parit Jalan Utama",
    kategori: "Pembersihan",
    unggulan: true,
    ringkas: "Relawan menggali dan mengangkat endapan tanah serta sampah dari parit di tepi jalan permukiman.",
    deskripsi: [
      "Parit di tepi jalan permukiman sering tersumbat oleh tanah, rumput, dan sampah plastik. Saat hujan deras, air meluap ke badan jalan.",
      "Dalam kegiatan ini relawan Formada bekerja bersama menggali endapan, mengangkat sampah, dan merapikan sisi parit supaya air kembali mengalir lancar.",
    ],
    langkah: [
      "Menentukan ruas parit yang paling tersumbat",
      "Membagi relawan ke beberapa titik kerja",
      "Menggali endapan dan mengumpulkan sampah",
      "Membuang sampah ke tempat pembuangan yang benar",
    ],
    anggaran: 150000,
    lokasi: "Jalan lingkungan sekitar Formada",
    tanggal: "2026-12-19",
    gambar: "assets/img/foto-01.jpg",
    alt: "Relawan mencangkul parit di tepi jalan permukiman sementara seorang perempuan berkerudung mengarahkan pekerjaan",
  },
  {
    id: "pengerukan-saluran-beton",
    judul: "Pengerukan Saluran Beton",
    kategori: "Pembersihan",
    unggulan: true,
    ringkas: "Saluran beton di samping lahan warga dikeruk dari lumpur dan rumput yang menutup aliran air.",
    deskripsi: [
      "Saluran beton berfungsi mengalirkan air hujan dari lahan dan jalan. Jika dibiarkan, lumpur dan rumput akan menumpuk di dasarnya.",
      "Relawan turun langsung ke dalam saluran untuk mengeruk lumpur dan mencabut rumput yang tumbuh di sela-sela dinding beton.",
    ],
    langkah: [
      "Memeriksa kondisi dasar saluran",
      "Mencabut rumput dan semak di pinggir saluran",
      "Mengeruk lumpur dengan cangkul",
      "Mengumpulkan hasil kerukan di tepi jalan untuk diangkut",
    ],
    anggaran: 150000,
    lokasi: "Saluran di samping lahan warga",
    tanggal: "2026-12-19",
    gambar: "assets/img/foto-02.jpg",
    alt: "Empat relawan bekerja di dalam dan di tepi saluran beton yang ditumbuhi rumput kering",
  },
  {
    id: "pemotongan-rumput-semak",
    judul: "Pemotongan Rumput dan Semak",
    kategori: "Perawatan",
    unggulan: false,
    ringkas: "Rumput liar dan semak di pinggir parit dipangkas agar tidak menutup aliran air dan jalan.",
    deskripsi: [
      "Rumput liar yang tinggi menyembunyikan sampah dan menghalangi aliran air. Pemangkasan rutin membuat parit mudah dipantau.",
      "Relawan memakai arit dan cangkul untuk memangkas rumput di sepanjang tepi parit, lalu mengumpulkannya agar tidak kembali menyumbat saluran.",
    ],
    langkah: [
      "Memangkas rumput di sepanjang tepi parit",
      "Mengumpulkan potongan rumput",
      "Memastikan tidak ada sisa yang jatuh ke saluran",
    ],
    anggaran: 100000,
    lokasi: "Tepi jalan lingkungan",
    tanggal: "2026-12-19",
    gambar: "assets/img/foto-03.jpg",
    alt: "Seorang relawan membawa arit di tepi jalan sementara rekan-rekannya bekerja di parit yang ditumbuhi rumput",
  },
  {
    id: "pengangkutan-tanah-sampah",
    judul: "Pengangkutan Tanah dan Sampah",
    kategori: "Pembersihan",
    unggulan: false,
    ringkas: "Hasil galian dan sampah diangkut dengan gerobak dorong agar tidak menumpuk di bahu jalan.",
    deskripsi: [
      "Setelah parit digali, tanah dan sampah harus segera dipindahkan. Jika tidak, tumpukan itu akan terbawa hujan dan kembali menyumbat parit.",
      "Relawan memakai gerobak dorong untuk mengangkut hasil galian ke tempat pengumpulan, sehingga jalan tetap bersih dan aman dilalui.",
    ],
    langkah: [
      "Memuat tanah dan sampah ke gerobak dorong",
      "Mengangkut ke titik pengumpulan",
      "Menyapu sisa tanah di badan jalan",
    ],
    anggaran: 150000,
    lokasi: "Bahu jalan lingkungan",
    tanggal: "2026-12-19",
    gambar: "assets/img/foto-04.jpg",
    alt: "Dua relawan menggali parit dengan gerobak dorong berisi sapu di belakang mereka",
  },
  {
    id: "penggalian-parit-tersumbat",
    judul: "Penggalian Parit Tersumbat",
    kategori: "Pembersihan",
    unggulan: true,
    ringkas: "Satu relawan menggali parit yang tertutup rumput dan sampah di sepanjang jalan lingkungan.",
    deskripsi: [
      "Di beberapa ruas, parit hampir tidak terlihat karena tertutup rumput dan tanah. Ruas seperti ini harus digali ulang dari awal.",
      "Penggalian dilakukan bertahap dari hulu ke hilir supaya air yang tertahan bisa langsung mengalir saat parit terbuka.",
    ],
    langkah: [
      "Menemukan jalur parit lama",
      "Menggali dari hulu ke hilir",
      "Mengangkat sampah yang ditemukan",
      "Memeriksa aliran air setelah parit terbuka",
    ],
    anggaran: 150000,
    lokasi: "Jalan lingkungan sekitar Formada",
    tanggal: "2026-12-19",
    gambar: "assets/img/foto-05.jpg",
    alt: "Seorang relawan mencangkul parit di tepi jalan di bawah langit mendung dengan tiang listrik di latar",
  },
  {
    id: "pembagian-tugas-relawan",
    judul: "Pembagian Tugas Relawan",
    kategori: "Edukasi",
    unggulan: false,
    ringkas: "Sebelum bekerja, relawan dikumpulkan dan diberi arahan tentang pembagian tugas serta keselamatan kerja.",
    deskripsi: [
      "Gotong royong berjalan lancar jika setiap orang tahu tugasnya. Arahan singkat dilakukan sebelum kegiatan dimulai.",
      "Relawan dibagi menjadi penggali, pengangkut, dan pemangkas, serta diingatkan memakai alas kaki dan berhati-hati dengan alat tajam.",
    ],
    langkah: [
      "Mengumpulkan relawan di lokasi",
      "Membagi tugas penggali, pengangkut, dan pemangkas",
      "Mengingatkan aturan keselamatan kerja",
    ],
    anggaran: 100000,
    lokasi: "Lokasi kerja bakti",
    tanggal: "2026-12-19",
    gambar: "assets/img/detail-06.jpg",
    alt: "Sekelompok relawan berdiri di tepi parit saat menerima arahan pembagian tugas",
  },
  {
    id: "penyediaan-peralatan",
    judul: "Penyediaan Peralatan Kerja Bakti",
    kategori: "Perawatan",
    unggulan: false,
    ringkas: "Cangkul, sapu, dan gerobak dorong disiapkan dan dirawat supaya bisa dipakai pada kegiatan berikutnya.",
    deskripsi: [
      "Alat yang baik membuat pekerjaan lebih cepat dan aman. Formada menyiapkan cangkul, sapu, dan gerobak dorong untuk setiap kegiatan.",
      "Setelah kegiatan, alat dibersihkan dan disimpan supaya awet dan siap dipakai lagi oleh relawan.",
    ],
    langkah: [
      "Mendata alat yang tersedia",
      "Membersihkan alat setelah dipakai",
      "Menyimpan alat di tempat yang kering",
    ],
    anggaran: 100000,
    lokasi: "Sekretariat Formada",
    tanggal: "2026-12-19",
    gambar: "assets/img/detail-07.jpg",
    alt: "Gerobak dorong berisi sapu dan cangkul di tepi jalan dekat relawan yang sedang bekerja",
  },
  {
    id: "ajakan-jaga-parit",
    judul: "Ajakan Menjaga Parit Tetap Bersih",
    kategori: "Edukasi",
    unggulan: false,
    ringkas: "Relawan mengajak warga sekitar agar tidak membuang sampah ke parit setelah kerja bakti selesai.",
    deskripsi: [
      "Kerja bakti hanya membantu sementara jika sampah kembali dibuang ke parit. Karena itu relawan juga mengajak warga untuk ikut menjaga.",
      "Ajakan disampaikan langsung kepada warga di sekitar lokasi: buang sampah pada tempatnya dan laporkan jika parit mulai tersumbat.",
    ],
    langkah: [
      "Menyapa warga di sekitar lokasi kerja",
      "Menjelaskan dampak sampah di parit",
      "Mengajak warga ikut menjaga kebersihan",
    ],
    anggaran: 100000,
    lokasi: "Permukiman sekitar lokasi kerja bakti",
    tanggal: "2026-12-19",
    gambar: "assets/img/detail-08.jpg",
    alt: "Relawan berdiri di tepi saluran beton di samping lahan warga",
  },
];

/* Data galeri: minimal 8 foto dengan lokasi, tanggal, dan pemotret.
   Tiga foto terakhir adalah potongan detail; ganti dengan foto baru bila ada. */
const DATA_GALERI = [
  { berkas: "assets/img/foto-01.jpg", judul: "Menggali parit di tepi jalan", alt: "Relawan mencangkul parit di tepi jalan permukiman sementara seorang perempuan berkerudung mengarahkan pekerjaan", lokasi: "Jalan lingkungan sekitar Formada", tanggal: "2026-12-19", pemotret: "Tim Formada" },
  { berkas: "assets/img/foto-02.jpg", judul: "Bekerja di saluran beton", alt: "Empat relawan bekerja di dalam dan di tepi saluran beton yang ditumbuhi rumput kering", lokasi: "Saluran di samping lahan warga", tanggal: "2026-12-19", pemotret: "Tim Formada" },
  { berkas: "assets/img/foto-03.jpg", judul: "Memangkas rumput liar", alt: "Seorang relawan membawa arit di tepi jalan sementara rekan-rekannya bekerja di parit", lokasi: "Tepi jalan lingkungan", tanggal: "2026-12-19", pemotret: "Tim Formada" },
  { berkas: "assets/img/foto-04.jpg", judul: "Gerobak dan cangkul siap pakai", alt: "Dua relawan menggali parit dengan gerobak dorong berisi sapu di belakang mereka", lokasi: "Bahu jalan lingkungan", tanggal: "2026-12-19", pemotret: "Tim Formada" },
  { berkas: "assets/img/foto-05.jpg", judul: "Parit dibuka di bawah langit mendung", alt: "Seorang relawan mencangkul parit di tepi jalan di bawah langit mendung", lokasi: "Jalan lingkungan sekitar Formada", tanggal: "2026-12-19", pemotret: "Tim Formada" },
  { berkas: "assets/img/detail-06.jpg", judul: "Arahan sebelum bekerja", alt: "Sekelompok relawan berdiri di tepi parit saat menerima arahan", lokasi: "Lokasi kerja bakti", tanggal: "2026-12-19", pemotret: "Tim Formada" },
  { berkas: "assets/img/detail-07.jpg", judul: "Peralatan kerja bakti", alt: "Gerobak dorong berisi sapu dan cangkul di tepi jalan", lokasi: "Bahu jalan lingkungan", tanggal: "2026-12-19", pemotret: "Tim Formada" },
  { berkas: "assets/img/detail-08.jpg", judul: "Menyusuri saluran bersama", alt: "Relawan berdiri di tepi saluran beton di samping lahan warga", lokasi: "Saluran di samping lahan warga", tanggal: "2026-12-19", pemotret: "Tim Formada" },
];
