let nilairatarata = 90;
let tunggakan = false;
let nilaiwawancara = 80;

if (nilairatarata >= 85) {
    if (tunggakan == false) {
        if (nilaiwawancara >= 75) {
            console.log("selamat, kamu dapat beasiswa");
        } else {
            console.log("maaf, kamu ga dapat beasiswa karena nilai wawancara kurang dari 75.");
        }
    } else {
        console.log("maaf masih ga dapat karena kamu ada tunggakkan");
    }
} else {
    console.log("maaf, masih ga dapat euy karena niali rata-rata kurang dari 85")
}
