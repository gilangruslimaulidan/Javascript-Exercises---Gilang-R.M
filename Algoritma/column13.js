const prompt = require("prompt-sync")({ sigint: true });

let angka = prompt("Masukan angka: ");

if (angka % 2 === 0) {
    console.log("bilangan genap");
} else {
    console.log("bilangan ganjil");
}