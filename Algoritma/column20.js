const prompt = require("prompt-sync")({ sigint: true });

let angka = parseInt(prompt("Masukan angka: "));
let bulan = ["Januari", "Ferbruari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

if (angka >= 1 && angka <= 12) {
    console.log(bulan[angka - 1]);
} else {
    console.log("Output error");
}