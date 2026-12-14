const prompt = require("prompt-sync")({ sigint: true });
console.log("----------------------------");
console.log("KONVERSI DURASI WAKTU");
console.log("----------------------------");
let totalDetik = Number(prompt("Masukkan durasi dalam detik: "));

let hari = Math.floor(totalDetik / 86400);
let sisaHari = totalDetik % 86400;

let jam = Math.floor(sisaHari / 3600);
let sisaJam = sisaHari % 3600;

let menit = Math.floor(sisaJam / 60);
let detik = sisaJam % 60;

console.log(`${hari} Hari, ${jam} Jam, ${menit} Menit, ${detik} Detik`);