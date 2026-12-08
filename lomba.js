
let nilaipemrograman = 91;
let nilaialgoritma = 87;
let nilacoding = 89;
let pelanggaran = false;

if (nilaipemrograman >= 85) {
    if (nilaialgoritma >= 80) {
        if (nilacoding >= 75) {
            if (pelanggaran) {
                console.log(
                    "Maaf, Kamu ga keterima di lomba karena pernah melakukan pelanggaran."
                );
            } else {
                console.log("Selamat, Kamu di terima di lomba!");
            }
        } else {
            console.log(
                "Maaf, Kamu ga keterima di lomba karena nilai coding kurang dari 75."
            );
        }
    } else {
        console.log(
            "Maaf, Kamu ga keterima di lomba karena nilai algoritma kurang dari 80."
        );
    }
} else {
    console.log(
        "Maaf, Kamu ga keterima di lomba karena nilai pemrograman kurang dari 85."
    );
}
