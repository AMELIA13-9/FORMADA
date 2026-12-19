/* ==========================================================
   kontak.js: validasi formulir tanpa alert(), pesan tersimpan
   di localStorage, dan profil tim.
   Aturan khusus: nomor WhatsApp harus nomor seluler Indonesia.
   ========================================================== */
(function () {
  const KUNCI_PESAN = "formada_pesan_terkirim";
  const formulir = document.getElementById("formulir-kontak");
  if (!formulir) { return; }

  const kolom = {
    nama: document.getElementById("kolom-nama"),
    surel: document.getElementById("kolom-surel"),
    wa: document.getElementById("kolom-wa"),
    topik: document.getElementById("kolom-topik"),
    pesan: document.getElementById("kolom-pesan"),
  };
  const kabarSukses = document.getElementById("kabar-sukses");
  const daftarPesan = document.getElementById("daftar-pesan");
  const tombolHapusSemua = document.getElementById("hapus-semua");
  const penghitung = document.getElementById("penghitung-pesan");
  const BATAS_PESAN = 300;

  /* Setiap aturan mengembalikan teks galat, atau "" bila isian sudah benar */
  const aturan = {
    nama: function (nilai) {
      if (nilai === "") { return "Nama wajib diisi."; }
      if (nilai.length < 3) { return "Nama minimal 3 huruf."; }
      if (!/^[A-Za-zÀ-ÿ .'-]+$/.test(nilai)) { return "Nama hanya boleh berisi huruf, spasi, titik, dan tanda hubung."; }
      return "";
    },
    surel: function (nilai) {
      if (nilai === "") { return "Surel wajib diisi."; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(nilai)) { return "Format surel belum benar, contoh: nama@email.com."; }
      return "";
    },
    wa: function (nilai) {
      const bersih = nilai.replace(/[\s-]/g, "");
      if (bersih === "") { return "Nomor WhatsApp wajib diisi."; }
      /* Aturan khusus: diawali 08, 628, atau +628, lalu 8 sampai 11 angka lagi */
      if (!/^(\+62|62|0)8[1-9][0-9]{7,10}$/.test(bersih)) {
        return "Nomor harus nomor seluler Indonesia: diawali 08 atau +62, panjang 10 sampai 13 angka.";
      }
      return "";
    },
    topik: function (nilai) {
      return nilai === "" ? "Pilih salah satu topik pesan." : "";
    },
    pesan: function (nilai) {
      if (nilai === "") { return "Pesan wajib diisi."; }
      if (nilai.length < 20) { return "Pesan minimal 20 karakter, sekarang baru " + nilai.length + "."; }
      if (nilai.length > BATAS_PESAN) { return "Pesan maksimal " + BATAS_PESAN + " karakter."; }
      return "";
    },
  };

  function tampilkanGalat(nama, teksGalat) {
    const tempatGalat = document.getElementById("galat-" + nama);
    tempatGalat.textContent = teksGalat;
    tempatGalat.classList.toggle("tampil", teksGalat !== "");
    kolom[nama].setAttribute("aria-invalid", teksGalat !== "" ? "true" : "false");
  }

  function periksaKolom(nama) {
    const nilai = kolom[nama].value.trim();
    const teksGalat = aturan[nama](nilai);
    tampilkanGalat(nama, teksGalat);
    return teksGalat === "";
  }

  /* ---------- Pesan tersimpan ---------- */
  function ambilPesan() { return bacaPenyimpanan(KUNCI_PESAN, []); }

  function tampilkanPesan() {
    const semua = ambilPesan();
    daftarPesan.replaceChildren();
    tombolHapusSemua.hidden = semua.length === 0;
    if (semua.length === 0) {
      daftarPesan.appendChild(buatElemen("li", { class: "kosong", teks: "Belum ada pesan terkirim dari peramban ini." }));
      return;
    }
    semua.forEach(function (butir) {
      const tombolHapus = buatElemen("button", {
        type: "button", class: "tombol tombol-garis tombol-kecil", "data-id": String(butir.id),
        "aria-label": "Hapus pesan dari " + butir.nama,
      }, [buatIkon("sampah"), buatElemen("span", { teks: "Hapus" })]);
      daftarPesan.appendChild(buatElemen("li", { class: "pesan-butir" }, [
        buatElemen("header", {}, [
          buatElemen("strong", { teks: butir.nama + " (" + butir.topik + ")" }),
          buatElemen("span", { teks: new Date(butir.waktu).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }) }),
        ]),
        buatElemen("p", { teks: butir.pesan }),
        buatElemen("p", { teks: "Surel: " + butir.surel + " | WhatsApp: " + butir.wa }),
        tombolHapus,
      ]));
    });
  }

  function simpanPesanBaru() {
    const semua = ambilPesan();
    semua.unshift({
      id: Date.now(),
      waktu: new Date().toISOString(),
      nama: kolom.nama.value.trim(),
      surel: kolom.surel.value.trim(),
      wa: kolom.wa.value.replace(/[\s-]/g, ""),
      topik: kolom.topik.value,
      pesan: kolom.pesan.value.trim(),
    });
    return tulisPenyimpanan(KUNCI_PESAN, semua);
  }

  /* ---------- Kejadian ---------- */
  Object.keys(kolom).forEach(function (nama) {
    kolom[nama].addEventListener("blur", function () { periksaKolom(nama); });
    kolom[nama].addEventListener("input", function () {
      /* Galat hilang segera setelah isian diperbaiki */
      if (kolom[nama].getAttribute("aria-invalid") === "true") { periksaKolom(nama); }
    });
  });

  kolom.pesan.addEventListener("input", function () {
    penghitung.textContent = kolom.pesan.value.length + " / " + BATAS_PESAN + " karakter";
  });

  formulir.addEventListener("submit", function (kejadian) {
    kejadian.preventDefault();
    kabarSukses.classList.remove("tampil");
    let kolomPertamaSalah = null;
    Object.keys(kolom).forEach(function (nama) {
      if (!periksaKolom(nama) && !kolomPertamaSalah) { kolomPertamaSalah = kolom[nama]; }
    });
    if (kolomPertamaSalah) {
      kolomPertamaSalah.focus();
      return;
    }
    const tersimpan = simpanPesanBaru();
    formulir.reset();
    penghitung.textContent = "0 / " + BATAS_PESAN + " karakter";
    Object.keys(kolom).forEach(function (nama) { kolom[nama].setAttribute("aria-invalid", "false"); });
    kabarSukses.textContent = tersimpan
      ? "Terima kasih! Pesan Anda sudah terkirim dan tersimpan di bawah."
      : "Pesan terkirim, tetapi peramban tidak mengizinkan penyimpanan lokal.";
    kabarSukses.classList.add("tampil");
    tampilkanPesan();
  });

  daftarPesan.addEventListener("click", function (kejadian) {
    const tombol = kejadian.target.closest("button[data-id]");
    if (!tombol) { return; }
    const sisa = ambilPesan().filter(function (butir) { return String(butir.id) !== tombol.getAttribute("data-id"); });
    tulisPenyimpanan(KUNCI_PESAN, sisa);
    tampilkanPesan();
  });

  tombolHapusSemua.addEventListener("click", function () {
    tulisPenyimpanan(KUNCI_PESAN, []);
    tampilkanPesan();
  });

  /* ---------- Profil tim dari data ---------- */
  function tampilkanProfilTim() {
    const tempat = document.getElementById("profil-tim");
    DATA_PROFIL.anggota.forEach(function (anggota) {
      const bagian = buatElemen("ul", {});
      anggota.bagian.forEach(function (teks) { bagian.appendChild(buatElemen("li", { teks: teks })); });
      const inisial = anggota.nama.split(" ").map(function (kata) { return kata[0]; }).join("").slice(0, 2);
      tempat.appendChild(buatElemen("article", { class: "profil-kartu muncul" }, [
        buatElemen("div", { class: "profil-inisial", "aria-hidden": "true", teks: inisial }),
        buatElemen("h3", { teks: anggota.nama }),
        buatElemen("p", { teks: "NIM " + anggota.nim }),
        buatElemen("p", { class: "tanya", teks: "Bagian yang dikerjakan:" }),
        bagian,
      ]));
    });
    const tautanRepo = document.getElementById("tautan-repo");
    tautanRepo.href = DATA_PROFIL.tautanRepo;
    aktifkanMuncul(tempat);
  }

  tampilkanPesan();
  tampilkanProfilTim();
})();
