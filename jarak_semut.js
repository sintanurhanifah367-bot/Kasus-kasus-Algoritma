const prompt = require("prompt-sync")({ sigint: true });
console.log("--------------------");
console.log("KONVERSI JARAK SEMUT");
console.log("--------------------");
let x = Number(prompt("Masukkan jarak semut (cm): "));

let km = Math.floor(x / 100000);
let sisaKm = x % 100000;

let m = Math.floor(sisaKm / 100);
let cm = sisaKm % 100;

console.log(`Hasil konversi: ${km} km, ${m} m, ${cm} cm`);