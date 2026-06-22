const prompt = require("prompt-sync")();

let pixel = parseInt(prompt("Masukkan nilai pixel: "));

pixel = Math.min(255, Math.max(0, pixel));

console.log("Nilai clipping =", pixel);