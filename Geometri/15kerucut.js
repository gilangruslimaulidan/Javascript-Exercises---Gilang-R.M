const prompt = require("prompt-sync")({ sigint: true });

let jariJari   = Number(prompt("Masukkan jari-jari : "));
let tinggi     = Number(prompt("Masukkan tinggi    : "));

const PI       = Math.PI;

let garisMiring = Math.sqrt((jariJari * jariJari) + (tinggi * tinggi));
let luasAlas    = PI * jariJari * jariJari;
let luasSelim   = PI * jariJari * garisMiring;
let luas        = luasAlas + luasSelim;
let volume      = (1/3) * luasAlas * tinggi;

console.log("H A S I L");
console.log("----------");
console.log(
  `Garis Miring Kerucut\t: ${garisMiring.toFixed(2)} cm
Luas Permukaan Kerucut\t: ${luas.toFixed(2)} cm2
Volume Kerucut\t\t: ${volume.toFixed(2)} cm3`
);