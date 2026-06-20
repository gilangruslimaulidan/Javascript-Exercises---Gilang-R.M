const prompt = require("prompt-sync")({ sigint: true });

let nama = prompt("Masukan Nama Karyawan: ");
let golongan = prompt("Masukan Jenis Golongan (A/B/C/D): ").toUpperCase();
let jam = parseInt(prompt("Masukan Jam Kerja: "));

if (golongan === "A") {
    upahperjam = 4000;
} else if (golongan === "B") {
    upahperjam = 5000;
} else if (golongan === "C") {
    upahpeerjam = 6000;
} else if (golongan === "D") {
    upahperjam = 7500;
} else {
    console.log("Tidak ada golongan tersebut");
    Process.exit();
}

if (jam <= 48) {
    gaji = jam * upahperjam;
} else {
    let lembur = jam - 48;
    gaji = (48 * upahperjam) + (lembur * 3000);
}

console.log("\-- Data Karyawan");
console.log("Nama Karyawan:", nama);
console.log("Golongan     :", golongan);
console.log("Jam Kerja    :", jam);
console.log("Gaji         : Rp" + gaji);