const prompt = require("prompt-sync")({ sigint: true });

let angka = parseInt(prompt("Masukan angka (1-10): "));

let romawi = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"]

if (angka >= 0 && angka <= 10) {
    console.log(romawi[angka - 1]);
}