const prompt = require("prompt-sync")({ sigint: true });
console.log("--------------------");
console.log("KONVERSI LAMA PROYEK");
console.log("--------------------");
let totalHari = Number(prompt("Masukkan lama proyek (hari): "));

let tahun = Math.floor(totalHari / 365);
let sisaTahun = totalHari % 365;

let bulan = Math.floor(sisaTahun / 30);
let hari = sisaTahun % 30;

console.log(`Hasil: ${tahun} Tahun, ${bulan} Bulan, ${hari} Hari`);