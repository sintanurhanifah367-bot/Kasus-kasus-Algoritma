const prompt = require("prompt-sync")({ sigint: true });
console.log("----------------------------");
console.log("MENGHITUNG JARAK DUA TANGGAL");
console.log("----------------------------");

console.log("Tanggal Pertama (dd:mm:yy):");
let d1 = Number(prompt("d1: "));
let m1 = Number(prompt("m1: "));
let y1 = Number(prompt("y1: "));

console.log("Tanggal Kedua (dd:mm:yy):");
let d2 = Number(prompt("d2: "));
let m2 = Number(prompt("m2: "));
let y2 = Number(prompt("y2: "));

let totalHari1 = d1 + (m1 * 30) + (y1 * 365);
let totalHari2 = d2 + (m2 * 30) + (y2 * 365);
let selisihHari = Math.abs(totalHari2 - totalHari1);
let tahun = Math.floor(selisihHari / 365);
let sisaTahun = selisihHari % 365;
let bulan = Math.floor(sisaTahun / 30);
let hari = sisaTahun % 30;

console.log(`Jarak: ${tahun} Tahun, ${bulan} Bulan, ${hari} Hari`);