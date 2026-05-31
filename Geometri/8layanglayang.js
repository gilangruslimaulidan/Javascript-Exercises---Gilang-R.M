const prompt = require("prompt-sync")({ sigint: true });

let diagonal1  = Number(prompt("Masukkan diagonal 1 : "));
let diagonal2  = Number(prompt("Masukkan diagonal 2 : "));
let sisiA      = Number(prompt("Masukkan sisi A     : "));
let sisiB      = Number(prompt("Masukkan sisi B     : "));

let luas       = 0.5 * diagonal1 * diagonal2;
let keliling   = 2 * (sisiA + sisiB);

console.log("H A S I L");
console.log("----------");
console.log(
  `Luas Layang-Layang\t: ${luas.toFixed(2)} cm2
Keliling Layang-Layang\t: ${keliling.toFixed(2)} cm`
);