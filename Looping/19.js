const prompt = require("prompt-sync")();

let total = 0;
const n = Number(prompt("Masukkan jumlah nilai: "));

for (let i = 1; i <= n; i++) {
    const nilai = Number(prompt(`Masukkan nilai ke-${i}: `));
    total += nilai;
}

console.log("Jumlah: " + total);
console.log("Rata-rata: " + total / n);