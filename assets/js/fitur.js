/* ==========================================================
   fitur.js: Tantangan Aksi Hijau Harian
   Pengunjung mencentang aksi yang sudah dilakukan hari ini.
   Poin, runtun hari, dan riwayat 7 hari disimpan di localStorage.
   ========================================================== */
(function () {
  const KUNCI_PENYIMPANAN = "formada_aksi_hijau";

  const DAFTAR_AKSI = [
    { id: "bawa-tumbler", teks: "Membawa botol minum sendiri", poin: 5 },
    { id: "buang-sampah", teks: "Membuang sampah pada tempatnya", poin: 5 },
    { id: "pilah-sampah", teks: "Memilah sampah organik dan anorganik", poin: 10 },
    { id: "kantong-belanja", teks: "Membawa tas belanja sendiri", poin: 10 },
    { id: "bersih-lingkungan", teks: "Membersihkan selokan atau halaman rumah", poin: 15 },
    { id: "ikut-kerja-bakti", teks: "Mengikuti kerja bakti bersama warga", poin: 20 },
  ];

  const tempatAksi = document.getElementById("daftar-aksi");
  if (!tempatAksi) { return; }

  const tempatPoinHari = document.getElementById("poin-hari");
  const tempatPoinTotal = document.getElementById("poin-total");
  const tempatRuntun = document.getElementById("runtun-hari");
  const tempatTingkat = document.getElementById("tingkat");
  const tempatRiwayat = document.getElementById("riwayat");
  const tombolUlang = document.getElementById("tombol-ulang");
  const kabar = document.getElementById("kabar-fitur");

  /* Bentuk data: { "2026-12-19": ["bawa-tumbler", "pilah-sampah"] } */
  let catatan = bacaPenyimpanan(KUNCI_PENYIMPANAN, {});
  let menungguKonfirmasi = false;

  function kunciHari(tanggal) {
    const bulan = String(tanggal.getMonth() + 1).padStart(2, "0");
    const hari = String(tanggal.getDate()).padStart(2, "0");
    return tanggal.getFullYear() + "-" + bulan + "-" + hari;
  }

  function hariKeBelakang(jumlah) {
    const tanggal = new Date();
    tanggal.setDate(tanggal.getDate() - jumlah);
    return tanggal;
  }

  function hitungPoin(daftarId) {
    return (daftarId || []).reduce(function (jumlah, id) {
      const aksi = DAFTAR_AKSI.find(function (butir) { return butir.id === id; });
      return jumlah + (aksi ? aksi.poin : 0);
    }, 0);
  }

  function hitungRuntun() {
    let runtun = 0;
    /* Jika hari ini belum ada aksi, runtun tetap dihitung dari kemarin */
    let mulai = (catatan[kunciHari(new Date())] || []).length > 0 ? 0 : 1;
    while ((catatan[kunciHari(hariKeBelakang(mulai))] || []).length > 0) {
      runtun++;
      mulai++;
    }
    return runtun;
  }

  function tentukanTingkat(totalPoin) {
    if (totalPoin >= 100) { return "Pahlawan Lingkungan"; }
    if (totalPoin >= 40) { return "Penjaga Lingkungan"; }
    return "Pemula Hijau";
  }

  function simpan() {
    const berhasil = tulisPenyimpanan(KUNCI_PENYIMPANAN, catatan);
    kabar.textContent = berhasil ? "Tersimpan di peramban ini." : "Penyimpanan peramban tidak tersedia, hasil hanya tampil sementara.";
  }

  function gambarRiwayat() {
    tempatRiwayat.replaceChildren();
    const nilaiTertinggi = 60;   // poin maksimal per hari sebagai patokan tinggi batang
    for (let mundur = 6; mundur >= 0; mundur--) {
      const tanggal = hariKeBelakang(mundur);
      const poin = hitungPoin(catatan[kunciHari(tanggal)]);
      const batang = buatElemen("div", {
        class: "riwayat-batang",
        role: "img",
        "aria-label": poin + " poin",
      });
      batang.style.height = Math.min(100, (poin / nilaiTertinggi) * 100) + "%";
      const nama = tanggal.toLocaleDateString("id-ID", { weekday: "short" });
      tempatRiwayat.appendChild(buatElemen("div", { class: "riwayat-kolom" }, [
        batang,
        buatElemen("span", { class: "riwayat-label", teks: nama }),
      ]));
    }
  }

  function perbaruiTampilan() {
    const hariIni = catatan[kunciHari(new Date())] || [];
    let total = 0;
    Object.keys(catatan).forEach(function (kunci) { total += hitungPoin(catatan[kunci]); });
    tempatPoinHari.textContent = hitungPoin(hariIni);
    tempatPoinTotal.textContent = total;
    tempatRuntun.textContent = hitungRuntun();
    tempatTingkat.textContent = "Tingkat: " + tentukanTingkat(total);
    gambarRiwayat();
  }

  function buatDaftarAksi() {
    const hariIni = catatan[kunciHari(new Date())] || [];
    DAFTAR_AKSI.forEach(function (aksi) {
      const kotak = buatElemen("input", { type: "checkbox", id: "aksi-" + aksi.id, "data-id": aksi.id });
      kotak.checked = hariIni.indexOf(aksi.id) !== -1;
      const label = buatElemen("label", { class: "aksi-butir", for: "aksi-" + aksi.id }, [
        kotak,
        buatElemen("span", { class: "aksi-teks", teks: aksi.teks }),
        buatElemen("span", { class: "aksi-poin", teks: "+" + aksi.poin }),
      ]);
      tempatAksi.appendChild(buatElemen("li", {}, [label]));
    });
  }

  tempatAksi.addEventListener("change", function (kejadian) {
    const kotak = kejadian.target;
    if (!kotak.matches("input[type=checkbox]")) { return; }
    const kunci = kunciHari(new Date());
    const hariIni = catatan[kunci] || [];
    const id = kotak.getAttribute("data-id");
    if (kotak.checked && hariIni.indexOf(id) === -1) { hariIni.push(id); }
    if (!kotak.checked) { hariIni.splice(hariIni.indexOf(id), 1); }
    catatan[kunci] = hariIni;
    if (hariIni.length === 0) { delete catatan[kunci]; }
    simpan();
    perbaruiTampilan();
  });

  /* Tombol ulang butuh dua kali klik sebagai konfirmasi (tanpa confirm bawaan) */
  tombolUlang.addEventListener("click", function () {
    if (!menungguKonfirmasi) {
      menungguKonfirmasi = true;
      tombolUlang.textContent = "Klik lagi untuk menghapus semua data";
      return;
    }
    catatan = {};
    menungguKonfirmasi = false;
    tombolUlang.textContent = "Ulangi dari awal";
    tempatAksi.querySelectorAll("input").forEach(function (kotak) { kotak.checked = false; });
    simpan();
    perbaruiTampilan();
  });

  tombolUlang.addEventListener("blur", function () {
    menungguKonfirmasi = false;
    tombolUlang.textContent = "Ulangi dari awal";
  });

  buatDaftarAksi();
  perbaruiTampilan();
})();
