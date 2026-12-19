/* ==========================================================
   utama.js: fungsi bersama untuk semua halaman Formada
   (hamburger, animasi saat gulir, pembuat elemen, format)
   ========================================================== */

/* Membuat elemen HTML dengan atribut dan isi anak.
   Memakai textContent agar aman dari penyisipan HTML. */
function buatElemen(namaTag, atribut, anak) {
  const elemen = document.createElement(namaTag);
  const daftarAtribut = atribut || {};
  Object.keys(daftarAtribut).forEach(function (kunci) {
    if (kunci === "teks") {
      elemen.textContent = daftarAtribut[kunci];
    } else {
      elemen.setAttribute(kunci, daftarAtribut[kunci]);
    }
  });
  (anak || []).forEach(function (butir) {
    elemen.append(butir);
  });
  return elemen;
}

/* Membuat ikon dari sprite SVG yang ada di setiap halaman */
function buatIkon(namaIkon, kelasTambahan) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "ikon " + (kelasTambahan || ""));
  svg.setAttribute("aria-hidden", "true");
  const pakai = document.createElementNS("http://www.w3.org/2000/svg", "use");
  pakai.setAttribute("href", "#ikon-" + namaIkon);
  svg.appendChild(pakai);
  return svg;
}

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

function formatTanggal(teksTanggal) {
  const tanggal = new Date(teksTanggal + "T00:00:00");
  return tanggal.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

/* Membaca dan menulis localStorage dengan aman (bisa saja diblokir peramban) */
function bacaPenyimpanan(kunci, nilaiAwal) {
  try {
    const mentah = localStorage.getItem(kunci);
    return mentah ? JSON.parse(mentah) : nilaiAwal;
  } catch (galat) {
    return nilaiAwal;
  }
}

function tulisPenyimpanan(kunci, nilai) {
  try {
    localStorage.setItem(kunci, JSON.stringify(nilai));
    return true;
  } catch (galat) {
    return false;
  }
}

/* Kartu kegiatan yang dipakai di Beranda, Katalog, dan Detail */
function buatKartuKegiatan(kegiatan) {
  const gambar = buatElemen("img", {
    src: kegiatan.gambar,
    alt: kegiatan.alt,
    width: "800",
    height: "1000",
    loading: "lazy",
  });
  const tautan = buatElemen("a", {
    class: "tautan-kartu",
    href: "detail.html?id=" + encodeURIComponent(kegiatan.id),
    teks: kegiatan.judul,
  });
  const info = buatElemen("div", { class: "kartu-info" }, [
    buatIkon("uang"),
    buatElemen("span", { teks: formatRupiah(kegiatan.anggaran) }),
  ]);
  return buatElemen("article", { class: "kartu muncul" }, [
    buatElemen("div", { class: "kartu-foto" }, [gambar]),
    buatElemen("div", { class: "kartu-isi" }, [
      buatElemen("span", { class: "lencana", teks: kegiatan.kategori }),
      buatElemen("h3", {}, [tautan]),
      buatElemen("p", { teks: kegiatan.ringkas }),
      info,
    ]),
  ]);
}

/* Animasi 1: elemen muncul perlahan saat digulir ke layar */
let pengamatMuncul = null;

function aktifkanMuncul(akar) {
  const daftar = (akar || document).querySelectorAll(".muncul:not(.terlihat)");
  if (!("IntersectionObserver" in window)) {
    daftar.forEach(function (elemen) { elemen.classList.add("terlihat"); });
    return;
  }
  if (!pengamatMuncul) {
    pengamatMuncul = new IntersectionObserver(function (daftarMasuk) {
      daftarMasuk.forEach(function (masuk) {
        if (masuk.isIntersecting) {
          masuk.target.classList.add("terlihat");
          pengamatMuncul.unobserve(masuk.target);
        }
      });
    }, { threshold: 0.15 });
  }
  daftar.forEach(function (elemen, urutan) {
    elemen.style.transitionDelay = (urutan % 3) * 0.1 + "s";
    pengamatMuncul.observe(elemen);
  });
}

/* Hamburger buatan sendiri */
function siapkanHamburger() {
  const tombol = document.getElementById("tombol-menu");
  const menu = document.getElementById("menu-utama");
  if (!tombol || !menu) { return; }

  function tutupMenu() {
    menu.classList.remove("terbuka");
    tombol.setAttribute("aria-expanded", "false");
    tombol.setAttribute("aria-label", "Buka menu");
  }

  tombol.addEventListener("click", function () {
    const terbuka = menu.classList.toggle("terbuka");
    tombol.setAttribute("aria-expanded", String(terbuka));
    tombol.setAttribute("aria-label", terbuka ? "Tutup menu" : "Buka menu");
  });

  document.addEventListener("keydown", function (kejadian) {
    if (kejadian.key === "Escape" && menu.classList.contains("terbuka")) {
      tutupMenu();
      tombol.focus();
    }
  });

  document.addEventListener("click", function (kejadian) {
    if (!menu.contains(kejadian.target) && !tombol.contains(kejadian.target)) { tutupMenu(); }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) { tutupMenu(); }
  });
}

function isiTahunFooter() {
  const tempat = document.getElementById("tahun-footer");
  if (tempat) { tempat.textContent = new Date().getFullYear(); }
}

document.addEventListener("DOMContentLoaded", function () {
  siapkanHamburger();
  isiTahunFooter();
  aktifkanMuncul();
});
