const hasil = [1, 3, 5];
let total = 0;
for (let i = 0; i < hasil.length; i++) {
    total += hasil[i];
}
console.log(hasil.join(" + ") + " = " + total);