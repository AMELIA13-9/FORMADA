/* ==========================================================
   katalog.js: pencarian kata kunci dan filter kategori
   ========================================================== */
(function () {
  const kolomCari = document.getElementById("kolom-cari");
  const tempatFilter = document.getElementById("tempat-filter");
  const tempatDaftar = document.getElementById("daftar-kegiatan");
  const infoHasil = document.getElementById("info-hasil");
  if (!kolomCari || !tempatFilter || !tempatDaftar) { return; }

  let kategoriAktif = "Semua";
  let kataKunci = "";

  /* Daftar kategori diambil otomatis dari data */
  function ambilKategori() {
    const unik = ["Semua"];
    DAFTAR_KEGIATAN.forEach(function (kegiatan) {
      if (unik.indexOf(kegiatan.kategori) === -1) { unik.push(kegiatan.kategori); }
    });
    return unik;
  }

  function buatTombolFilter() {
    ambilKategori().forEach(function (kategori) {
      const tombol = buatElemen("button", {
        type: "button",
        class: "filter-tombol",
        "aria-pressed": String(kategori === kategoriAktif),
        "data-kategori": kategori,
        teks: kategori,
      });
      tempatFilter.appendChild(tombol);
    });
  }

  function cocokDenganPencarian(kegiatan) {
    if (kataKunci === "") { return true; }
    const gabungan = (kegiatan.judul + " " + kegiatan.ringkas + " " + kegiatan.kategori + " " + kegiatan.lokasi).toLowerCase();
    return gabungan.indexOf(kataKunci) !== -1;
  }

  function tampilkanDaftar() {
    const hasil = DAFTAR_KEGIATAN.filter(function (kegiatan) {
      const cocokKategori = kategoriAktif === "Semua" || kegiatan.kategori === kategoriAktif;
      return cocokKategori && cocokDenganPencarian(kegiatan);
    });

    tempatDaftar.replaceChildren();
    if (hasil.length === 0) {
      tempatDaftar.appendChild(buatElemen("p", {
        class: "kosong",
        teks: "Tidak ada kegiatan yang cocok. Coba kata kunci lain atau pilih kategori Semua.",
      }));
    } else {
      hasil.forEach(function (kegiatan) {
        tempatDaftar.appendChild(buatKartuKegiatan(kegiatan));
      });
      aktifkanMuncul(tempatDaftar);
    }
    infoHasil.textContent = "Menampilkan " + hasil.length + " dari " + DAFTAR_KEGIATAN.length + " kegiatan";
  }

  tempatFilter.addEventListener("click", function (kejadian) {
    const tombol = kejadian.target.closest("button[data-kategori]");
    if (!tombol) { return; }
    kategoriAktif = tombol.getAttribute("data-kategori");
    tempatFilter.querySelectorAll("button").forEach(function (butir) {
      butir.setAttribute("aria-pressed", String(butir === tombol));
    });
    tampilkanDaftar();
  });

  kolomCari.addEventListener("input", function () {
    kataKunci = kolomCari.value.trim().toLowerCase();
    tampilkanDaftar();
  });

  buatTombolFilter();
  tampilkanDaftar();
})();
