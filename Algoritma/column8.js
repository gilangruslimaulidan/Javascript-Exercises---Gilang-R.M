const prompt = require("prompt-sync")({ sigint: true });

let jarak = parseInt(prompt("Masukan Jumlah jarak (Cm): "));

let km = Math.floor(jarak / 100000);
let sisa = jarak % 10000;

let m = Math.floor(sisa / 100);
let cm = sisa % 100;

console.log(`Jarak yang di tempuh = ${km} Km + ${m} M + ${cm} Cm`);