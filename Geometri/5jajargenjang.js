const prompt = require("prompt-sync")({ sigint: true });

let alas         = Number(prompt("Masukkan alas         : "));
let tinggi       = Number(prompt("Masukkan tinggi       : "));
let sisiMiring   = Number(prompt("Masukkan sisi miring  : "));

let luas     = alas * tinggi
let keliling = 2 * (alas + sisiMiring)

console.log("H A S I L")
console.log("----------")
console.log(
  `Luas Jajar Genjang\t\t: ${ luas.toFixed(2) } cm2
Keliling Jajar Genjang\t\t: ${keliling.toFixed(2)} cm`
);