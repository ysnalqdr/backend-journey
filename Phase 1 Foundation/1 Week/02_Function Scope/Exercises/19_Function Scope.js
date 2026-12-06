// 19_Function Scope.js — scope, var vs let, shadowing
// Enam level: EASY, MEDIUM, HARD, WRITE, VERIFY, EXPLAIN
// Ganti null dengan jawabanmu, LALU jalankan: node "19_Function Scope.js"

let benar = 0;
let salah = 0;
let kosong = 0;

function periksa(label, jawab, kunci, satuan) {
    if (jawab === null || jawab === undefined) {
        console.log(label + ": belum dijawab");
        kosong++;
        return;
    }
    const sama = JSON.stringify(jawab) === JSON.stringify(kunci);
    if (sama) {
        benar++;
        console.log(label + ": benar, " + JSON.stringify(jawab) + " " + (satuan || ""));
    } else {
        salah++;
        console.log(label + ": salah, jawabanmu " + JSON.stringify(jawab) +
            ", seharusnya " + JSON.stringify(kunci));
    }
}

// menjalankan kode, mengembalikan hasilnya atau nama jenis error-nya
function coba(fn) {
    try {
        return fn();
    } catch (e) {
        return e.constructor.name;
    }
}

console.log("=== EASY ===");

// E1. Ada dua variabel bernama total. Yang di luar blok berisi apa?
{
    let total = 100;
    {
        let total = 50;
    }
    const jawab = null;
    periksa("E1 total di luar blok", jawab, total, "");
}

// E2. Kali ini TANPA let di dalam blok. skor jadi berapa?
{
    let skor = 10;
    {
        skor = 99;
    }
    const jawab = null;
    periksa("E2 skor setelah blok", jawab, skor, "");
}

// E3. var di dalam blok kurawal. Bisa dibaca di luar?
{
    {
        var bocor = 7;
    }
    const jawab = null;
    periksa("E3 bocor di luar blok", jawab, bocor, "");
}

console.log("");
console.log("=== MEDIUM ===");

// M1. var di dalam FUNGSI, lalu dibaca di luar fungsi.
//     Tulis nama jenisnya, misalnya "ReferenceError".
function buatNilai() {
    var dalamFungsi = 5;
    return dalamFungsi;
}
buatNilai();
{
    const jawab = null;
    periksa("M1 jenis hasilnya", jawab, coba(() => dalamFungsi), "");
}

// M2. let i di dalam for, lalu dibaca setelah loop selesai.
{
    for (let i = 0; i < 3; i++) {
        i;
    }
    const jawab = null;
    periksa("M2 jenis hasilnya", jawab, coba(() => i), "");
}

// M3. Dua var dengan nama sama di satu ruang. nama berisi apa?
{
    var nama = "A";
    var nama = "B";
    const jawab = null;
    periksa("M3 nilai akhir", jawab, nama, "");
}

console.log("");
console.log("=== HARD ===");

// H1. x dibaca SEBELUM let x = 10 dijalankan. Apa jenis hasilnya?
{
    const jawab = null;
    periksa("H1 jenis hasilnya", jawab, coba(function () {
        console.log(x);
        let x = 10;
    }), "");
}

// H2. Dua variabel bernama total: satu di luar, satu di dalam fungsi.
{
    let total = 100;
    function hitung() {
        let total = 50;
        return total;
    }
    const jawabDalam = null;
    const jawabLuar = null;
    periksa("H2a nilai dalam fungsi", jawabDalam, hitung(), "");
    periksa("H2b nilai luar fungsi", jawabLuar, total, "");
}

console.log("");
console.log("=== WRITE ===");

// W1. Tulis isi fungsi tambah di bawah.
//     Syarat: mengembalikan a + b, tidak mengubah variabel di luar,
//     dan lulus tiga kasus uji.
{
    function tambah(a, b) {
        return null;   // ganti dengan jawabanmu
    }

    const uji = [
        [1, 2, 3],
        [0, 0, 0],
        [-5, 5, 0],
    ];
    let lulus = 0;
    for (const [a, b, harap] of uji) {
        if (tambah(a, b) === harap) lulus++;
    }

    if (lulus === uji.length) {
        console.log("W1: benar, lulus " + lulus + " dari " + uji.length + " kasus");
    } else {
        console.log("W1: salah, lulus " + lulus + " dari " + uji.length + " kasus");
    }
}

console.log("");
console.log("=== VERIFY ===");

// V1. Kode di bawah ditulis AI untuk "tambah 1 ke penghitung".
//     Ada bug. Temukan dulu, jangan diperbaiki.
//
//   let penghitung = 0;
//
//   function naikkan() {
//       let penghitung = penghitung + 1;
//       return penghitung;
//   }
//
//   console.log(naikkan());
//   console.log(penghitung);
//
// a) Apa jenis hasilnya saat naikkan() dipanggil?
// b) Kalau kata "let" di baris itu DIHAPUS, penghitung luar jadi berapa?
{
    const jawabA = null;
    const jawabB = null;

    const hasilA = coba(function () {
        let penghitung = 0;
        function naikkan() {
            let penghitung = penghitung + 1;
            return penghitung;
        }
        return naikkan();
    });

    let penghitungLuar = 0;
    (function () {
        penghitungLuar = penghitungLuar + 1;
    })();

    periksa("V1a jenis hasilnya", jawabA, hasilA, "");
    periksa("V1b penghitung luar", jawabB, penghitungLuar, "");
}

console.log("");
console.log("=== EXPLAIN ===");

// E1. Tulis komentar review untuk kode ini.
//
//   let saldo = 1000;
//
//   function tarik(jumlah) {
//       saldo = saldo - jumlah;
//       return saldo;
//   }
//
//   console.log(tarik(200));
//   console.log(saldo);
//
// Komentar wajib menyebut: apa yang terjadi, kenapa berbahaya, cara memperbaiki.
// Tulis di Working Skills/Review/08_Komentar Scope.md

console.log("E1: tulis komentarmu di Working Skills/Review/08_Komentar Scope.md");

console.log("");
console.log("benar : " + benar);
console.log("salah : " + salah);
console.log("kosong: " + kosong);
