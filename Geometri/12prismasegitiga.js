const prompt = require("prompt-sync")({ sigint: true });

let alas       = Number(prompt("Masukkan alas segitiga    : "));
let tinggiSeg  = Number(prompt("Masukkan tinggi segitiga  : "));
let sisiA      = Number(prompt("Masukkan sisi A           : "));
let sisiB      = Number(prompt("Masukkan sisi B           : "));
let sisiC      = Number(prompt("Masukkan sisi C           : "));
let tinggiPri  = Number(prompt("Masukkan tinggi prisma    : "));

let luasAlas   = 0.5 * alas * tinggiSeg;
let keliling   = sisiA + sisiB + sisiC;
let luas       = (2 * luasAlas) + (keliling * tinggiPri);
let volume     = luasAlas * tinggiPri;

console.log("H A S I L");
console.log("----------");
console.log(
  `Luas Permukaan Prisma Segitiga\t: ${luas.toFixed(2)} cm2
Volume Prisma Segitiga\t\t: ${volume.toFixed(2)} cm3`
);