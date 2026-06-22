const prompt = require('prompt-sync')({ sigint: true });

let totalHari = Number(prompt("Masukkan jumlah hari: "));

let jumlahTahun = Math.floor(totalHari / 365);
let sisa = totalHari % 365;

let jumlahBulan = Math.floor(sisa / 30);
sisa %= 30;

let jumlahMinggu = Math.floor(sisa / 7);
let jumlahHari = sisa % 7;

console.log("\nhasil konversi");
console.log(`Tahun  : ${jumlahTahun}`);
console.log(`Bulan  : ${jumlahBulan}`);
console.log(`Minggu : ${jumlahMinggu}`);
console.log(`Hari   : ${jumlahHari}`);