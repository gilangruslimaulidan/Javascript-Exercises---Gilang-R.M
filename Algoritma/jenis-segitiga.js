const prompt = require("prompt-sync")({ sigint: true });

let a = parseInt(prompt("sisi a: "));
let b = parseInt(prompt("sisi b: "));
let c = parseInt(prompt("sisi c: "));

let kuadratAB = a ** 2 + b ** 2;
let kuadratC = c ** 2;

if (kuadratAB === kuadratC) {
    console.log("Segitiga siku-siku");
} else if (kuadratAB > kuadratC) {
    console.log("segitiga Lancip");
} else {
    console.log("Segitiga Tumpul");
}