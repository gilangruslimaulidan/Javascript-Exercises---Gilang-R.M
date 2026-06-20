const prompt = require("prompt-sync")({ sigint: true });

let huruf = prompt("Masukan huruf: ").toLowerCase();

if ("aiueo".includes(huruf)) {
    console.log("huruf vokal");
} else {
    console.log("huruf konsonan")
}