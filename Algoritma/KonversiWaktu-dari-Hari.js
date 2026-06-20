const prompt = require('prompt-sync')({ sigint: true });
let totalHari = Number(prompt("Masukkan jumlah hari: "));
let jumlahTahun = Math.floor(totalHari / 365);
let sisaHari = totalHari % 365;
let jumlahBulan = Math.floor(sisaHari / 30);
sisaHari %= 30;
let jumlahMinggu = Math.floor(sisaHari / 7);
let jumlahHari = sisaHari % 7;

console.log("\nhasil konversi");
console.log(`Tahun  : ${jumlahTahun}`);
console.log(`Bulan  : ${jumlahBulan}`);
console.log(`Minggu : ${jumlahMinggu}`);
console.log(`Hari   : ${jumlahHari}`);