const prompt = require("prompt-sync")({ sigint: true });
console.log("----------------------------");
console.log("MENGHITUNG BERAT BADAN IDEAL");
console.log("----------------------------");
let tinggi = Number(prompt("Masukkan tinggi badan (cm): "));

let pengurangan1 = tinggi - 100;
let beratIdeal = pengurangan1 - (0.10 * pengurangan1);

console.log(`Berat badan ideal Anda adalah: ${beratIdeal.toFixed(1)} kg`);