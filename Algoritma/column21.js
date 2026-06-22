const prompt = require("prompt-sync")({ sigint: true });

let jam = parseInt(prompt("Masukan jam: "));
let menit = parseInt(prompt("Masukan menit: "));
let detik = parseInt(prompt("Masukan detik: "));

detik += 1;

if (detik === 60) {
    detik = 0;
    menit += 1;

    if (menit === 60) {
        menit = 0;
        jam += 1;

        if (jam === 24) {
            jam = 0;
        }
    }
}

console.log(`${jam}:${menit}:${detik}`);