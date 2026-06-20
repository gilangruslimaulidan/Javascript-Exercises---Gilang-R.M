const prompt = require("prompt-sync")({ sigint: true });

let x = parseInt(prompt("Masukan nilai x: "));
let y = parseInt(prompt("Masukan nilai y: "));
let z = parseInt(prompt("Masukan nilai z: "));
let temp = x;

x = y;
y = z;
z = temp;

console.log(`(${x}, ${y}, ${z})`);