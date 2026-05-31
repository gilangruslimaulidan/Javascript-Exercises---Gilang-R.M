const prompt = require("prompt-sync")({ sigint: true });

let panjang    = Number(prompt("Masukkan panjang alas  : "));
let lebar      = Number(prompt("Masukkan lebar alas    : "));
let tinggi     = Number(prompt("Masukkan tinggi limas  : "));

let luasAlas   = panjang * lebar;
let tinggiSeg  = Math.sqrt((tinggi * tinggi) + ((lebar / 2) * (lebar / 2)));
let tinggiSeg2 = Math.sqrt((tinggi * tinggi) + ((panjang / 2) * (panjang / 2)));
let luasSisi   = (panjang * tinggiSeg) + (lebar * tinggiSeg2);
let luas       = luasAlas + (2 * luasSisi);
let volume     = (1/3) * luasAlas * tinggi;

console.log("H A S I L");
console.log("----------");
console.log(
  `Luas Permukaan Limas\t: ${luas.toFixed(2)} cm2
Volume Limas\t\t: ${volume.toFixed(2)} cm3`
);