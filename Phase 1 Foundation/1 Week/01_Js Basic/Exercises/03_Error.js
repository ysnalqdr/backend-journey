// SENGAJA-ERROR
// File ini memang error saat dijalankan. Itu tujuannya: menunjukkan
// TypeError: Assignment to constant variable.
// Jangan diperbaiki. Dikecualikan dari pemeriksaan "semua file jalan".

//!BELAJAR KONSEP 1: const tidak bisa diubah

const PI = 3.14;
console.log(`Sebelum error: ${PI}`);

//!BELAJAR KONSEP 2: baris ini yang error

PI = 3.15;

//!BELAJAR KONSEP 3: kode setelah error tidak jalan

console.log(typeof PI);
console.log("Baris ini tidak akan dijalankan");
