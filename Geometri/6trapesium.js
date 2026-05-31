const prompt = require("prompt-sync")({ sigint: true });

let sisiSejajar1  = Number(prompt("Masukkan sisi sejajar 1 : "));
let sisiSejajar2  = Number(prompt("Masukkan sisi sejajar 2 : "));
let tinggi        = Number(prompt("Masukkan tinggi         : "));
let sisiMiring1   = Number(prompt("Masukkan sisi miring 1  : "));
let sisiMiring2   = Number(prompt("Masukkan sisi miring 2  : "));

let luas          = 0.5 * (sisiSejajar1 + sisiSejajar2) * tinggi;
let keliling      = sisiSejajar1 + sisiSejajar2 + sisiMiring1 + sisiMiring2;

console.log("H A S I L");
console.log("----------");
console.log(
  `Luas Trapesium\t\t: ${luas.toFixed(2)} cm2
Keliling Trapesium\t: ${keliling.toFixed(2)} cm`
);