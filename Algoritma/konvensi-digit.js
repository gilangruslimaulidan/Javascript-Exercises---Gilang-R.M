const prompt = require("prompt-sync")({ sigint: true });

let digit = prompt("Masukan Digit");

let hasil;

if (!isNaN(digit) && digit >= '0' && digit <= '9') {
    hasil = Number(digit);
    console.log(hasil);
} else {
    hasil = -99;
    console.log(hasil);
}