const prompt = require('prompt-sync')({ sigint: true });

let detik = Number(prompt("Masukkan waktu dalam detik: "));

let jumlahHari = Math.floor(detik / 86400);
detik %= 86400;

let jumlahJam = Math.floor(detik / 3600);
detik %= 3600;

let jumlahMenit = Math.floor(detik / 60);
let jumlahDetik = detik % 60;

console.log("\nhasil konversi");
console.log(`Hari   : ${jumlahHari}`);
console.log(`Jam    : ${jumlahJam}`);
console.log(`Menit  : ${jumlahMenit}`);
console.log(`Detik  : ${jumlahDetik}`);