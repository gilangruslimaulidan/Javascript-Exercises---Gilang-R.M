const prompt = require("prompt-sync")({ sigint: true });

let tglAwal = parseInt(prompt("Masukkan tanggal awal : "));
let blnAwal = parseInt(prompt("Masukkan bulan awal : "));
let thnAwal = parseInt(prompt("Masukkan tahun awal : "));

let tglAkhir = parseInt(prompt("Masukkan tanggal akhir : "));
let blnAkhir = parseInt(prompt("Masukkan bulan akhir : "));
let thnAkhir = parseInt(prompt("Masukkan tahun akhir : "));

let jumlahHariAwal = (thnAwal * 365) + (blnAwal * 30) + tglAwal; cls
let jumlahHariAkhir = (thnAkhir * 365) + (blnAkhir * 30) + tglAkhir;

let hasil = jumlahHariAkhir - jumlahHariAwal;

console.log("Jumlah selisih hari adalah", hasil, "hari");