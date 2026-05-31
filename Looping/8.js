const hasil = [2, 4, 6, 8, 10];
let total = 0;
for (let i = 0; i < hasil.length; i++) {
    total += hasil[i];
}
console.log(hasil.join(" + ") + " = " + total);