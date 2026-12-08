let nilaiProduktif = 90;
let punyaProject = true;
let nilaiCoding = 92;
let hasilWawancara = "LULUS";

if (nilaiProduktif >= 80) {
  if (punyaProject) {
    if (nilaiCoding >= 75) {
      if (hasilWawancara.toLowerCase() === "lulus") {
        console.log("Selamat, Anda diterima sebagai magang!");
      } else {
        console.log("Maaf, Anda tidak diterima sebagai magang karena tidak lulus wawancara.");
      }
    } else {
      console.log("Maaf, Anda tidak diterima sebagai magang karena nilai coding kurang dari 75.");
    }
  } else {
    console.log("Maaf, Anda tidak diterima sebagai magang karena tidak menyelesaikan project.");
  }
} else {
  console.log("Maaf, Anda tidak diterima sebagai magang karena nilai produktif kurang dari 80.");
}