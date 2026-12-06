//!BELAJAR KONSEP 1: konversi angka

console.log(Number("123"));
console.log(Number("12.5"));
console.log(Number("123abc"));
console.log(parseInt("123abc"));
console.log(parseFloat("12.5kg"));

//!BELAJAR KONSEP 2: jebakan operator

console.log("5" + 3);
console.log("5" - 3);
console.log("5" * "2");

//!BELAJAR KONSEP 3: perbandingan

console.log(5 == "5");
console.log(5 === "5");

//!BELAJAR KONSEP 4: NaN

const gagal = Number("abc");
console.log(gagal);
console.log(Number.isNaN(gagal));
