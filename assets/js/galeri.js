/* ==========================================================
   galeri.js: grid foto dan lightbox buatan sendiri
   (tombol Esc, panah kiri/kanan, fokus kembali ke foto asal)
   ========================================================== */
(function () {
  const daftarFoto = document.getElementById("daftar-galeri");
  const kotakLightbox = document.getElementById("lightbox");
  if (!daftarFoto || !kotakLightbox) { return; }

  const gambarBesar = document.getElementById("lightbox-gambar");
  const judulBesar = document.getElementById("lightbox-judul");
  const keteranganBesar = document.getElementById("lightbox-keterangan");
  const tombolTutup = document.getElementById("lightbox-tutup");
  const tombolSebelumnya = document.getElementById("lightbox-sebelumnya");
  const tombolBerikutnya = document.getElementById("lightbox-berikutnya");

  let indeksAktif = 0;
  let tombolAsal = null;

  function buatButirGaleri(foto, indeks) {
    const gambar = buatElemen("img", {
      src: foto.berkas, alt: foto.alt, width: "800", height: "1000", loading: "lazy",
    });
    const tombol = buatElemen("button", {
      type: "button",
      class: "galeri-tombol",
      "data-indeks": String(indeks),
      "aria-label": "Perbesar foto: " + foto.judul,
    }, [gambar]);
    return buatElemen("li", { class: "galeri-butir muncul" }, [
      tombol,
      buatElemen("span", { class: "galeri-judul", teks: foto.judul }),
    ]);
  }

  function tampilkanFoto(indeks) {
    const total = DATA_GALERI.length;
    indeksAktif = (indeks + total) % total;   // berputar dari akhir ke awal
    const foto = DATA_GALERI[indeksAktif];
    gambarBesar.src = foto.berkas;
    gambarBesar.alt = foto.alt;
    judulBesar.textContent = foto.judul;
    keteranganBesar.textContent = "Lokasi: " + foto.lokasi + " | Tanggal: " + formatTanggal(foto.tanggal) + " | Pemotret: " + foto.pemotret;
  }

  function bukaLightbox(indeks, tombol) {
    tombolAsal = tombol;
    tampilkanFoto(indeks);
    kotakLightbox.classList.add("terbuka");
    document.body.style.overflow = "hidden";
    tombolTutup.focus();
  }

  function tutupLightbox() {
    kotakLightbox.classList.remove("terbuka");
    document.body.style.overflow = "";
    if (tombolAsal) { tombolAsal.focus(); }
  }

  DATA_GALERI.forEach(function (foto, indeks) {
    daftarFoto.appendChild(buatButirGaleri(foto, indeks));
  });
  aktifkanMuncul(daftarFoto);

  daftarFoto.addEventListener("click", function (kejadian) {
    const tombol = kejadian.target.closest("button[data-indeks]");
    if (tombol) { bukaLightbox(Number(tombol.getAttribute("data-indeks")), tombol); }
  });

  tombolTutup.addEventListener("click", tutupLightbox);
  tombolSebelumnya.addEventListener("click", function () { tampilkanFoto(indeksAktif - 1); });
  tombolBerikutnya.addEventListener("click", function () { tampilkanFoto(indeksAktif + 1); });

  /* Klik di latar gelap menutup lightbox */
  kotakLightbox.addEventListener("click", function (kejadian) {
    if (kejadian.target === kotakLightbox) { tutupLightbox(); }
  });

  document.addEventListener("keydown", function (kejadian) {
    if (!kotakLightbox.classList.contains("terbuka")) { return; }
    if (kejadian.key === "Escape") { tutupLightbox(); }
    if (kejadian.key === "ArrowLeft") { tampilkanFoto(indeksAktif - 1); }
    if (kejadian.key === "ArrowRight") { tampilkanFoto(indeksAktif + 1); }
    /* Fokus Tab dijaga tetap di dalam lightbox */
    if (kejadian.key === "Tab") {
      const dapatFokus = [tombolTutup, tombolSebelumnya, tombolBerikutnya];
      const pertama = dapatFokus[0];
      const terakhir = dapatFokus[dapatFokus.length - 1];
      if (kejadian.shiftKey && document.activeElement === pertama) {
        kejadian.preventDefault(); terakhir.focus();
      } else if (!kejadian.shiftKey && document.activeElement === terakhir) {
        kejadian.preventDefault(); pertama.focus();
      }
    }
  });
})();
