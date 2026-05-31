const prompt = require("prompt-sync")({ sigint: true });

let alas        = Number(prompt("Masukkan alas         : "));
let tinggi      = Number(prompt("Masukkan tinggi       : "));
let sisiA       = Number(prompt("Masukkan sisi A       : "));
let sisiB       = Number(prompt("Masukkan sisi B       : "));
let sisiC       = Number(prompt("Masukkan sisi C       : "));

let luas        = 0.5 * alas * tinggi;
let keliling    = sisiA + sisiB + sisiC;

console.log("H A S I L");
console.log("----------");
console.log(
  `Luas Segitiga\t\t: ${luas.toFixed(2)} cm2
Keliling Segitiga\t: ${keliling.toFixed(2)} cm`
);