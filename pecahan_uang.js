const prompt = require("prompt-sync")({ sigint: true });
console.log("-----------------------");
console.log("MENENTUKAN PECAHAN UANG");
console.log("-----------------------");
let uang = Number(prompt("Masukkan nilai uang (kelipatan 25): "));

if (uang % 25 !== 0) {
  console.log("Maaf, input harus kelipatan 25.");
} else {
  let p1000 = Math.floor(uang / 1000);
  let sisa = uang % 1000;

  let p500 = Math.floor(sisa / 500);
  sisa = sisa % 500;

  let p100 = Math.floor(sisa / 100);
  sisa = sisa % 100;

  let p50 = Math.floor(sisa / 50);
  sisa = sisa % 50;

  let p25 = Math.floor(sisa / 25);

  console.log("Hasil pecahan:");
  if (p1000 > 0) console.log(`- ${p1000} buah pecahan Rp1000`);
  if (p500 > 0)  console.log(`- ${p500} buah pecahan Rp500`);
  if (p100 > 0)  console.log(`- ${p100} buah pecahan Rp100`);
  if (p50 > 0)   console.log(`- ${p50} buah pecahan Rp50`);
  if (p25 > 0)   console.log(`- ${p25} buah pecahan Rp25`);
}