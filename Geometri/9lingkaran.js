const prompt = require("prompt-sync")({ sigint: true });

let jariJari   = Number(prompt("Masukkan jari-jari : "));

const PI       = Math.PI;

let luas       = PI * jariJari * jariJari;
let keliling   = 2 * PI * jariJari;

console.log("H A S I L");
console.log("----------");
console.log(
  `Luas Lingkaran\t\t: ${luas.toFixed(2)} cm2
Keliling Lingkaran\t: ${keliling.toFixed(2)} cm`
);