const prompt = require("prompt-sync")({ sigint: true });

let diagonal1  = Number(prompt("Masukkan diagonal 1 : "));
let diagonal2  = Number(prompt("Masukkan diagonal 2 : "));
let sisi       = Number(prompt("Masukkan sisi       : "));

let luas       = 0.5 * diagonal1 * diagonal2;
let keliling   = 4 * sisi;

console.log("H A S I L");
console.log("----------");
console.log(
  `Luas Belah Ketupat\t: ${luas.toFixed(2)} cm2
Keliling Belah Ketupat\t: ${keliling.toFixed(2)} cm`
);