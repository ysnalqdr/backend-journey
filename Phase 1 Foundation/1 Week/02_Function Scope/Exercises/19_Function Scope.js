//!BELAJAR KONSEP 1: scope itu apa

// Soal 1 ada dua variabel bernama total. Yang di luar blok berisi apa?
let total1 = 100;
{
    let total1 = 50;
}
console.log(total1);

// Soal 2 tanpa let di dalam blok, skor jadi berapa?
let skor = 10;
{
    skor = 99;
}
console.log(skor);

// Soal 3 var di dalam blok kurawal. Bisa dibaca di luar?
{
    var bocor = 7;
}
console.log(bocor);

//!BELAJAR KONSEP 2: var vs let

// Soal 4 var di dalam fungsi, dibaca di luar. Apa yang terjadi?
function buatNilai() {
    var dalamFungsi = 5;
    return dalamFungsi;
}
buatNilai();
try {
    console.log(dalamFungsi);
} catch (e) {
    console.log(e.message);
}

// Soal 5 let i di dalam for, dibaca setelah loop. Apa yang terjadi?
for (let i = 0; i < 3; i++) {
    i;
}
try {
    console.log(i);
} catch (e) {
    console.log(e.message);
}

// Soal 6 dua var dengan nama sama di satu ruang. nama berisi apa?
var nama = "A";
var nama = "B";
console.log(nama);

//!BELAJAR KONSEP 3: shadowing dan TDZ

// Soal 7 dua variabel bernama total, satu di luar satu di dalam fungsi
let total7 = 100;
function hitung() {
    let total7 = 50;
    return total7;
}
console.log(hitung());
console.log(total7);

// Soal 8 x dibaca sebelum let x = 10. Apa yang terjadi?
function tdz() {
    try {
        console.log(x);
    } catch (e) {
        console.log(e.message);
    }
    let x = 10;
}
tdz();

//!GERBANG: EASY

// Soal 9 i dari 1 sampai 3, tiap putaran tambah ke total
let total9 = 0;
for (let i = 1; i <= 3; i++) {
    total9 += i;
}
console.log(total9);

// Soal 10 const di dalam blok, diubah dari dalam blok. Apa yang terjadi?
try {
    const nilai = 10;
    nilai = 20;
} catch (e) {
    console.log(e.message);
}

//!GERBANG: MEDIUM

// Soal 11 parameter fungsi, dibaca di luar fungsi. Apa yang terjadi?
function kali(angka) {
    return angka * 2;
}
kali(5);
try {
    console.log(angka);
} catch (e) {
    console.log(e.message);
}

// Soal 12 dua fungsi dengan variabel nama sama
function satu() {
    let nilai = 100;
    return nilai;
}
function dua() {
    let nilai = 200;
    return nilai;
}
console.log(satu());
console.log(dua());

//!GERBANG: HARD

// Soal 13 shadowing yang menutupi dirinya sendiri
let penghitung = 0;
function naikkan() {
    let penghitung = penghitung + 1;
    return penghitung;
}
try {
    naikkan();
} catch (e) {
    console.log(e.message);
}

// Soal 14 tanpa let, memakai variabel luar
let skor14 = 10;
function tambahSkor() {
    skor14 = skor14 + 5;
}
tambahSkor();
console.log(skor14);

//!GERBANG: WRITE

// Soal 15 tulis fungsi tambah(a, b) yang mengembalikan a + b
// Tidak boleh mengubah variabel di luar.
// tambah(1, 2) = 3. tambah(0, 0) = 0. tambah(-5, 5) = 0.

function tambah(a, b) {
    return a + b;
}
console.log(tambah(1, 2));
console.log(tambah(0, 0));
console.log(tambah(-5, 5));

//!GERBANG: VERIFY

// Soal 16 AI menulis ini untuk "tambah 1 ke penghitung".
// Ada bug. Apa yang terjadi saat naikkan16() dipanggil?

let hitung16 = 0;
function naikkan16() {
    let hitung16 = hitung16 + 1;
    return hitung16;
}
try {
    console.log(naikkan16());
} catch (e) {
    console.log(e.message);
}

// Soal 17 AI menulis ini untuk "ubah nama di dalam fungsi".
// Berapa yang tercetak di dalam dan di luar fungsi?

let nama17 = "Yasin";
function ubahNama() {
    let nama17 = "Budi";
    console.log(nama17);
}
ubahNama();
console.log(nama17);

//!GERBANG: EXPLAIN

// Soal 18 tulis komentar review untuk kode ini
// let saldo = 1000;
// function tarik(jumlah) {
//     saldo = saldo - jumlah;
//     return saldo;
// }
// console.log(tarik(200));
// console.log(saldo);
// Tulis komentarmu di Working Skills/Review/08_Komentar Scope.md
