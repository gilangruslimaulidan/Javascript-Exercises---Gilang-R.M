const prompt = require("prompt-sync")({ sigint: true });

let jariJari   = Number(prompt("Masukkan jari-jari : "));
let tinggi     = Number(prompt("Masukkan tinggi    : "));

const PI       = Math.PI;

let luasAlas   = PI * jariJari * jariJari;
let luasSelim  = 2 * PI * jariJari * tinggi;
let luas       = (2 * luasAlas) + luasSelim;
let volume     = luasAlas * tinggi;

console.log("H A S I L");
console.log("----------");
console.log(
  `Luas Permukaan Tabung\t: ${luas.toFixed(2)} cm2
Volume Tabung\t\t: ${volume.toFixed(2)} cm3`
);