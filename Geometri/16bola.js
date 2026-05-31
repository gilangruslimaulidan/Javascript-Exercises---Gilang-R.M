const prompt = require("prompt-sync")({ sigint: true });

let jariJari   = Number(prompt("Masukkan jari-jari : "));

const PI       = Math.PI;

let luas       = 4 * PI * jariJari * jariJari;
let volume     = (4/3) * PI * jariJari * jariJari * jariJari;

console.log("H A S I L");
console.log("----------");
console.log(
  `Luas Permukaan Bola\t: ${luas.toFixed(2)} cm2
Volume Bola\t\t: ${volume.toFixed(2)} cm3`
);