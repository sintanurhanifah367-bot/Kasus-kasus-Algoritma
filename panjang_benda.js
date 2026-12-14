const prompt = require("prompt-sync")({ sigint: true });
console.log("----------------------");
console.log("KONVERSI PANJANG BENDA");
console.log("----------------------");
let meter = Number(prompt("Masukkan panjang benda (meter): "));

let inch = (meter * 1000) / 25.4;
let feet = (meter * 100) / 30.48;
let yard = meter / 0.9144;

console.log(`Hasil Konversi:`);
console.log(`- ${inch.toFixed(2)} Inch`);
console.log(`- ${feet.toFixed(2)} Kaki (Feet)`);
console.log(`- ${yard.toFixed(2)} Yard`);