const input = require('prompt-sync')({ sigint: true });

let totalDetik = Number(input("Masukkan waktu dalam detik: "));

let jumlahHari = Math.floor(totalDetik / 86400);
totalDetik %= 86400;

let jumlahJam = Math.floor(totalDetik / 3600);
totalDetik %= 3600;

let jumlahMenit = Math.floor(totalDetik / 60);
let jumlahDetik = totalDetik % 60;

console.log("\nhasil konversi");
console.log(`Hari   : ${jumlahHari}`);
console.log(`Jam    : ${jumlahJam}`);
console.log(`Menit  : ${jumlahMenit}`);
console.log(`Detik  : ${jumlahDetik}`);