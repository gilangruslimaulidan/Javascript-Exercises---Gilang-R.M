const prompt = require("prompt-sync")();

const a = Number(prompt("Masukkan jumlah perkalian: "));

for (let i = 1; i <= 5; i++) {
    let baris = "";
    for (let j = 1; j <= a; j++) {
        baris += `${j} x ${i} = ${j * i}   `;
    }
    console.log(baris);
}