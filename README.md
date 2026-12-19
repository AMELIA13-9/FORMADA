# Formada: Komunitas Gotong Royong Peduli Lingkungan

Situs web tujuh halaman untuk tugas web, dibuat dengan HTML5, CSS3, dan JavaScript murni (tanpa framework).

## Identitas

- **Nama tim / organisasi:** Formada
- **Ketua organisasi:** Salto Hutabarat
- **Anggaran:** Rp1.000.000
- **Tema:** Komunitas Gotong Royong Peduli Lingkungan
- **Objek:** kegiatan kerja bakti membersihkan parit dan jalan lingkungan
- **Anggota tim:**
  - Amelia Listifani (NIM 250305015)
  - Laras Soviani (NIM 250305014)

## Cara menjalankan

1. Unduh atau salin seluruh folder `formada`.
2. Buka `index.html` dengan peramban (klik dua kali). Tidak perlu server atau instalasi apa pun.
3. Alternatif: jalankan `python3 -m http.server 8000` di dalam folder ini, lalu buka `http://localhost:8000`.

Data kegiatan memakai berkas JavaScript (`data/kegiatan.js`), bukan JSON yang diambil lewat `fetch`, supaya situs tetap berjalan saat dibuka langsung dari berkas (`file://`).

## Halaman

| Berkas | Isi |
| --- | --- |
| `index.html` | Hero, tiga keunggulan, tiga kegiatan unggulan dari data |
| `tentang.html` | Profil, latar belakang, alamat, wawancara |
| `katalog.html` | Daftar kegiatan dengan pencarian dan filter kategori |
| `detail.html?id=...` | Satu halaman untuk semua kegiatan, tombol kembali, kegiatan terkait |
| `galeri.html` | 8 foto, grid responsif, lightbox buatan sendiri |
| `fitur.html` | Tantangan Aksi Hijau Harian (hasil di localStorage) |
| `kontak.html` | Formulir bervalidasi, pesan tersimpan, profil tim, tautan repo |

## Struktur folder

```
formada/
├── index.html, tentang.html, katalog.html, detail.html,
│   galeri.html, fitur.html, kontak.html
├── README.md
├── assets/
│   ├── css/gaya.css
│   ├── js/ (utama, beranda, katalog, detail, galeri, fitur, kontak)
│   └── img/ (foto kegiatan, logo.svg, favicon.svg)
└── data/kegiatan.js
```

## Fitur interaktif dan aturan khusus

- **Fitur:** Tantangan Aksi Hijau Harian. Pengunjung mencentang aksi peduli lingkungan, mendapat poin, runtun hari, tingkat, dan grafik 7 hari. Disimpan di `localStorage` (`formada_aksi_hijau`).
- **Aturan khusus formulir:** nomor WhatsApp harus nomor seluler Indonesia (diawali `08`, `62`, atau `+62`, total 10 sampai 13 angka). Pesan terkirim disimpan di `localStorage` (`formada_pesan_terkirim`) dan ditampilkan lagi saat halaman dibuka.

## Desain

- Warna (CSS variable): utama `#1f6b45`, aksen `#f2b134`, netral `#1b2b22`, ditambah putih dan satu abu `#f1f4f0`.
- Font: Georgia (judul) dan font sistem (isi). Teks isi minimal 16 px, jarak baris 1,5.
- Jarak memakai kelipatan 8 px. Semua foto berasio 4:5.
- Responsif di 360, 768, dan 1280 px. Animasi: kartu muncul saat digulir dan hero masuk saat dibuka. Animasi dimatikan untuk pengguna yang memilih mengurangi gerakan.

## Pembagian tugas

| Anggota | Bagian |
| --- | --- |
| Amelia Listifani | Desain visual dan CSS, halaman Beranda, Tentang, Galeri (lightbox), README, pengambilan foto |
| Laras Soviani | Data kegiatan, JavaScript Katalog dan Detail, Fitur Interaktif, halaman Kontak (validasi dan localStorage) |

## Hal yang perlu dilengkapi tim

- Ganti isi wawancara di `tentang.html` dengan hasil wawancara asli dengan ketua.
- Lengkapi alamat sekretariat di `tentang.html` dan nama lokasi di `data/kegiatan.js`.
- Isi tautan repositori di `data/kegiatan.js` (`tautanRepo`).
- Tiga foto galeri terakhir (`detail-06` sampai `detail-08`) adalah potongan detail dari foto yang ada. Ganti dengan foto baru bila tersedia.
- Pembagian anggaran per kegiatan di `data/kegiatan.js` adalah rencana awal yang totalnya Rp1.000.000. Sesuaikan dengan pengeluaran sebenarnya.
