const prompt = require("prompt-sync")({ sigint: true });

let sisi       = Number(prompt("Masukkan sisi : "));

let luas       = 6 * sisi * sisi;
let volume     = sisi * sisi * sisi;

console.log("H A S I L");
console.log("----------");
console.log(
  `Luas Permukaan Kubus\t: ${luas.toFixed(2)} cm2
Volume Kubus\t\t: ${volume.toFixed(2)} cm3`
);