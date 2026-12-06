//!BELAJAR KONSEP 1: perbandingan angka vs teks

// Format tiap baris: GUESS (dugaan sebelum jalan) REALITY (hasil sebenarnya) RESULT
// Dugaan yang salah sengaja disimpan, lihat README rule 10

console.log(90 < 100);              // GUESS true    REALITY true    OK
console.log("90" < "100");          // GUESS true    REALITY false   WRONG
//        karakter pertama "9" (57) lebih besar dari "1" (49), berhenti di situ

console.log("90" < 100);            // GUESS false   REALITY true    WRONG

console.log("9" < "60");            // GUESS true    REALITY false   WRONG

console.log("2" > "10");            // GUESS false   REALITY true    WRONG

//!BELAJAR KONSEP 2: angka vs teks

console.log(90);                    // REALITY 90
console.log("90");                  // REALITY 90, terlihat sama tapi ini teks
console.log(typeof 90);             // REALITY number
console.log(typeof "90");           // REALITY string

//!BELAJAR KONSEP 3: operator memaksa tipe

console.log("90" * 1);              // REALITY 90, number, operator kali hanya untuk hitung
console.log("90" + 0);              // REALITY 900, STRING, operator tambah menggabungkan teks
console.log("90" - 0);              // REALITY 90, number

//!BELAJAR KONSEP 4: konversi tidak cukup

//     konversi saja tidak cukup, karena Number("abc") menghasilkan NaN,
console.log(Number("abc"));         // REALITY NaN
console.log(Number.isNaN(Number("abc")));

//!BELAJAR KONSEP 5: falsy di dalam if

const stok = 0;
const saldoA = 0;
const diskon = 0;

if (stok === 0) console.log("Habis");
if (saldoA === 0) console.log("Saldo kosong");
if (diskon === 0) console.log("Tanpa diskon");

const tiket = 1;
if (tiket) {
    console.log("Tiket tersedia");    // GUESS true    REALITY jalan   OK
} else {
    console.log("Tiket habis");
}
