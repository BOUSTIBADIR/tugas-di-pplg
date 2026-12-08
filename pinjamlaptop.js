
let kartupelajaran = true;
let hargalaptop = 700000;
let dp = 500000;
let jaminanorangtua = true;

let minimaldp = hargalaptop * 0.3;

if (kartupelajaran) {
    if (hargalaptop >= 500000) {
        if (dp >= minimaldp) {
            if (jaminanorangtua) {
                console.log("cicilan disetujui");
            } else {
                console.log("Pengajuan ditolak karena tidak ada jaminan orang tua");
            }
        } else {
            console.log("dp tidak memenuhi");
        }
    } else {
        console.log("harga laptop kurang");
    }
} else {
    console.log("pengajuan di tolak");
}
