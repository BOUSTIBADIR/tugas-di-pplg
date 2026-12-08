
let eskulprograming = false;
let nilaiproduktif = 70;
let nilaiteslogika = 89;
let wawancara = true;

if (eskulprograming) {
    if (nilaiproduktif > 80) {
        if (nilaiteslogika > 70) {
            if (wawancara) {
                console.log("Selamat, Kamu di terima di eskul!");
            } else {
                console.log("Maaf, Kamu ga keterima di eskul karena ga ikut wawancara");
            }
        } else {
            console.log(
                "Maaf, Kamu ga keterima di eskul karena nilai tes logika kurang dari 70."
            );
        }
    } else {
        console.log(
            "Maaf, Kamu ga keterima di eskul karena nilai tes produktif kurang dari 80."
        );
    }
} else {
    console.log("siswa bukan dari eskul programing");
}
