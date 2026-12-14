const prompt = require("prompt-sync")({ sigint: true });
console.log("-----------------------");
console.log("PERTUKARAN NILAI TRIPEL");
console.log("-----------------------");

let x = Number(prompt("Masukkan nilai x: "));
let y = Number(prompt("Masukkan nilai y: "));
let z = Number(prompt("Masukkan nilai z: "));

let temp = x;
x = y;
y = z;
z = temp;

console.log(`Hasil pertukaran -> x: ${x}, y: ${y}, z: ${z}`);