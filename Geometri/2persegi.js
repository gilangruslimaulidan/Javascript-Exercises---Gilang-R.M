const prompt = require("prompt-sync")({ sigint: true });

let sisi = Number(prompt("Masukan Sisi : "));

let luas = sisi * sisi;
let keliling = 4 * sisi;

console.log("H A S I L");
console.log("-----------");
console.log(`Luas Persegi\t\t: ${luas.toFixed(2)} cm2`);
console.log(`Keliling Persegi\t: ${keliling.toFixed(2)} cm`);