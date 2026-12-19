/* ==========================================================
   detail.js: satu halaman untuk semua kegiatan lewat ?id=
   ========================================================== */
(function () {
  const tempat = document.getElementById("isi-detail");
  const tempatTerkait = document.getElementById("daftar-terkait");
  const bagianTerkait = document.getElementById("bagian-terkait");
  const tombolKembali = document.getElementById("tombol-kembali");
  if (!tempat) { return; }

  const parameter = new URLSearchParams(window.location.search);
  const idDicari = parameter.get("id");
  const kegiatan = DAFTAR_KEGIATAN.find(function (butir) { return butir.id === idDicari; });

  /* Tombol kembali: pakai riwayat bila berasal dari katalog, jika tidak ke katalog */
  tombolKembali.addEventListener("click", function (kejadian) {
    if (document.referrer && document.referrer.indexOf("katalog.html") !== -1 && window.history.length > 1) {
      kejadian.preventDefault();
      window.history.back();
    }
  });

  function tampilkanTidakDitemukan() {
    document.getElementById("judul-detail").textContent = "Kegiatan tidak ditemukan";
    document.title = "Kegiatan tidak ditemukan | Formada";
    tempat.appendChild(buatElemen("p", {
      class: "kosong",
      teks: "Alamat yang Anda buka tidak cocok dengan kegiatan mana pun. Silakan kembali ke katalog dan pilih kegiatan.",
    }));
    bagianTerkait.hidden = true;
  }

  function buatBarisMeta(namaIkon, teks) {
    return buatElemen("li", {}, [buatIkon(namaIkon), buatElemen("span", { teks: teks })]);
  }

  function tampilkanDetail() {
    document.title = kegiatan.judul + " | Formada";
    document.getElementById("judul-detail").textContent = kegiatan.judul;

    const foto = buatElemen("div", { class: "detail-foto" }, [
      buatElemen("img", { src: kegiatan.gambar, alt: kegiatan.alt, width: "800", height: "1000" }),
    ]);

    const meta = buatElemen("ul", { class: "meta-daftar" }, [
      buatBarisMeta("tempat", kegiatan.lokasi),
      buatBarisMeta("kalender", formatTanggal(kegiatan.tanggal)),
      buatBarisMeta("uang", "Anggaran: " + formatRupiah(kegiatan.anggaran)),
    ]);

    const langkah = buatElemen("ol", { class: "langkah-daftar" });
    kegiatan.langkah.forEach(function (teksLangkah) {
      langkah.appendChild(buatElemen("li", { teks: teksLangkah }));
    });

    const teks = buatElemen("div", {}, [
      buatElemen("span", { class: "lencana", teks: kegiatan.kategori }),
      meta,
    ]);
    kegiatan.deskripsi.forEach(function (paragraf) {
      teks.appendChild(buatElemen("p", { teks: paragraf }));
    });
    teks.appendChild(buatElemen("h2", { teks: "Tahapan kegiatan" }));
    teks.appendChild(langkah);

    tempat.append(foto, teks);
  }

  /* Item terkait: kategori sama dahulu, lalu dilengkapi kegiatan lain hingga tiga */
  function tampilkanTerkait() {
    const sekategori = DAFTAR_KEGIATAN.filter(function (butir) {
      return butir.id !== kegiatan.id && butir.kategori === kegiatan.kategori;
    });
    const lainnya = DAFTAR_KEGIATAN.filter(function (butir) {
      return butir.id !== kegiatan.id && butir.kategori !== kegiatan.kategori;
    });
    sekategori.concat(lainnya).slice(0, 3).forEach(function (butir) {
      tempatTerkait.appendChild(buatKartuKegiatan(butir));
    });
    aktifkanMuncul(tempatTerkait);
  }

  if (!kegiatan) {
    tampilkanTidakDitemukan();
  } else {
    tampilkanDetail();
    tampilkanTerkait();
  }
})();
