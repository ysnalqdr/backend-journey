// DAY 2.5 REPAIR
// Types and comparison
// Format tiap baris: GUESS (dugaan sebelum jalan) REALITY (hasil sebenarnya) RESULT
// Dugaan yang salah sengaja disimpan, lihat README rule 10

console.log(90 < 100);              // GUESS true    REALITY true    OK
console.log("90" < "100");          // GUESS true    REALITY false   WRONG
//        karakter pertama "9" (57) lebih besar dari "1" (49), berhenti di situ

console.log("90" < 100);            // GUESS false   REALITY true    WRONG

console.log("9" < "60");            // GUESS true    REALITY false   WRONG

console.log("2" > "10");            // GUESS false   REALITY true    WRONG

console.log(90);                    // REALITY 90
console.log("90");                  // REALITY 90, terlihat sama tapi ini teks
console.log(typeof 90);             // REALITY number
console.log(typeof "90");           // REALITY string

console.log("90" * 1);              // REALITY 90, number, operator kali hanya untuk hitung
console.log("90" + 0);              // REALITY 900, STRING, operator tambah menggabungkan teks
console.log("90" - 0);              // REALITY 90, number

//     konversi saja tidak cukup, karena Number("abc") menghasilkan NaN,

console.log(0 == "");               // GUESS true    REALITY true    OK
console.log(0 === "");              // GUESS false   REALITY false   OK
console.log(false == 0);            // GUESS true    REALITY true    OK
console.log(false === 0);           // GUESS false   REALITY false   OK
console.log(null == undefined);     // GUESS true    REALITY true    OK
console.log(null === undefined);    // GUESS false   REALITY false   OK
console.log("5" == 5);              // GUESS true    REALITY true    OK
console.log("5" === 5);             // GUESS false   REALITY false   OK

console.log(NaN == NaN);            // GUESS false   REALITY false   OK tapi alasannya salah
//        kedua sisi tipenya sama, jadi == membandingkan langsung,

console.log(Number.isNaN(NaN));     // REALITY true

//       == true, langkah 3 algoritma, angka vs teks, teks jadi angka
//       === false, hanya satu langkah, tipe berbeda jadi langsung berhenti
//       == true, langkah 3, angka vs teks, "" jadi Number("") yaitu 0
//       === false, tipe berbeda, angka vs teks
//     cek pakai Number.isNaN(value), yang memeriksa nilai bukan membandingkan

const stok = 0;
console.log(Boolean(stok));         // GUESS false   REALITY false   OK
if (stok) {
  console.log("Tiket tersedia");    // GUESS true    REALITY tidak jalan   WRONG
} else {
  console.log("Tiket habis");       // GUESS true    REALITY jalan   OK
}

const saldoA = 0;
const saldoB = undefined;

if (!saldoA) console.log("A dianggap kosong");  // GUESS true    REALITY jalan   OK
if (!saldoB) console.log("B dianggap kosong");  // GUESS true    REALITY jalan   OK

if (stok > 0) console.log("C: tersedia");
if (stok === 0) console.log("C: habis");
if (saldoA !== undefined) console.log("C: saldo diketahui");

if (stok === 0) console.log("Habis");

if (saldoA === 0) console.log("Saldo kosong");

const diskon = 0;
if (diskon === 0) console.log("Tanpa diskon");
