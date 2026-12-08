// Jalur nilai rapor: calon murid dengan nilai rapor minimal 85 dinyatakan lolos seleksi administrasi.
// Jalur prestasi (Japres): jika nilai rapor kurang dari 85, sistem akan memeriksa nilai prestasi.
// Tes numerasi: calon murid harus memperoleh nilai numerasi minimal 75 untuk melanjutkan ke tes jurusan.
// Tes jurusan: calon murid harus memperoleh nilai tes jurusan minimal 65 agar dinyatakan diterima.
// Tidak lolos administrasi: jika nilai rapor kurang dari 85 dan nilai prestasi kurang dari 75,
// maka calon murid dinyatakan tidak lolos seleksi administrasi.

let nilaiRapor = 77;
let prestasi = 80;
let numerasi = 85;
let tesJurusan = 95;
let memenuhiKriteriaTahunDepan = true;
let lolosAdministrasi = false;

if (nilaiRapor >= 85) {
  console.log("Lolos seleksi administrasi via Jalur Rapor.");
  lolosAdministrasi = true;
} else if (prestasi >= 75) {
  console.log("Lolos seleksi administrasi via Jalur Prestasi (Japres).");
  lolosAdministrasi = true;
} else {
  console.log("Nilai rapor dan prestasi kurang.");
  if (memenuhiKriteriaTahunDepan) {
    console.log("Calon murid memenuhi kriteria untuk mendaftar kembali tahun depan.");
  } else {
    console.log("Calon murid tidak memenuhi kriteria untuk mendaftar kembali tahun depan.");
  }
}

if (lolosAdministrasi) {
  console.log("Calon murid berhak mengikuti tes numerasi.");

  if (numerasi >= 75) {
    console.log("Lolos tes numerasi, lanjut ke tes jurusan.");

    if (tesJurusan >= 65) {
      console.log("Selamat! Calon murid dinyatakan DITERIMA di jurusan yang dipilih.");
    } else {
      console.log("Nilai tes jurusan kurang dari 65.");
    }
  } else {
    console.log("Gagal. Nilai tes numerasi kurang dari 75.");
  }
}
