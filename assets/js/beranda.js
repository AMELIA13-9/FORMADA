/* beranda.js: menampilkan tiga kegiatan unggulan dari data */
document.addEventListener("DOMContentLoaded", function () {
  const tempat = document.getElementById("daftar-unggulan");
  if (!tempat) { return; }

  const unggulan = DAFTAR_KEGIATAN.filter(function (kegiatan) {
    return kegiatan.unggulan;
  }).slice(0, 3);

  unggulan.forEach(function (kegiatan) {
    tempat.appendChild(buatKartuKegiatan(kegiatan));
  });
  aktifkanMuncul(tempat);
});
