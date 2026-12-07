// SENGAJA-ERROR
// ReferenceError: varFungsi is not defined

//!BELAJAR KONSEP 1: variabel di dalam fungsi hilang setelah fungsi selesai

function tesVar() {
    var varFungsi = 5;
}

tesVar();

//!BELAJAR KONSEP 2: baris ini yang error

console.log(varFungsi);

//!BELAJAR KONSEP 3: kode setelah error tidak jalan

console.log("Baris ini tidak akan dijalankan");
