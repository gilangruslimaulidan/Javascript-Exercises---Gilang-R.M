const prompt = require("prompt-sync")({ sigint: true });

let jam = parseInt(prompt("Masukan jam: "));
let menit = parseInt(prompt("Masukan menit: "));
let detik = parseInt(prompt("Masukan detik: "));

detik++;

if (detik === 60) {
    detik = 0;
    menit++;

    if (menit === 60) {
        menit = 0;
        jam++;

        if (jam === 24) {
            jam = 0;
        }
    }
}

console.log(jam + ":" + menit + ":" + detik);