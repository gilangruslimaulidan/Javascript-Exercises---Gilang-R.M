const prompt = require("prompt-sync")({ sigint: true });

let angka = parseInt(prompt("Masukan angka: "));

if (angka > 0) {
    if (angka % 4 === 0) {
        console.log("Bilangan kelipatan 4");
    } else {
        console.log("Bukan bilangan Kelipatan 4");
    }
} else {
    console.log("Bukan bilangan positif")
}   