// 17_Array.js — gerbang array
// Dikerjakan 2026-11-28.
//
// Cara pakai: isi `jawab` untuk tiap soal, lalu jalankan.
// Jangan jalankan sebelum menjawab.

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

console.log("=== EASY ===");
console.log("");

// E1. length dan indeks.
{
    const buah = ["apel", "jeruk", "mangga"];

    const jawabA = 3;
    const jawabB = "jeruk";

    periksa("E1a", jawabA, buah.length, "length");
    periksa("E1b", jawabB, buah[1], "");
}

// E2. push lalu ubah indeks.
{
    const angka = [10, 20, 30];
    angka.push(40);
    angka[0] = 99;

    const jawab = [99, 20, 30, 40];

    periksa("E2", jawab, angka, "array");
}

// E3. loop menjumlahkan.
{
    const nilai = [5, 10, 15, 20];
    let total = 0;
    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i];
    }

    const jawab = 50;

    periksa("E3", jawab, total, "total");
}

console.log("");
console.log("=== MEDIUM ===");
console.log("");

// M1. loop dengan syarat di dalam.
{
    const angka = [4, 7, 2, 9, 5];
    let hitung = 0;
    for (let i = 0; i < angka.length; i++) {
        if (angka[i] > 5) {
            hitung++;
        }
    }

    const jawab = 2;

    periksa("M1", jawab, hitung, "hitung");
}

// M2. total dikali indeks.
{
    const nilai = [2, 3, 4];
    let total = 0;
    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i] * i;
    }

    const jawab = 11;

    periksa("M2", jawab, total, "total");
}

// M3. push di dalam loop.
{
    const hasil = [];
    for (let i = 1; i <= 3; i++) {
        hasil.push(i * 10);
    }

    const jawab = [10, 20, 30];

    periksa("M3", jawab, hasil, "array");
}

console.log("");
console.log("=== HARD ===");
console.log("");

// H1. cari nilai terbesar.
{
    const angka = [3, 9, 4, 11, 7];
    let terbesar = angka[0];
    for (let i = 1; i < angka.length; i++) {
        if (angka[i] > terbesar) {
            terbesar = angka[i];
        }
    }

    const jawab = 11;

    periksa("H1", jawab, terbesar, "terbesar");
}

// H2. loop dari belakang.
{
    const angka = [1, 2, 3, 4];
    const hasil = [];
    for (let i = angka.length - 1; i >= 0; i--) {
        hasil.push(angka[i]);
    }

    const jawab = [4, 3, 2, 1];

    periksa("H2", jawab, hasil, "array");
}

console.log("");
console.log("=== WRITE ===");
console.log("");

// W1. tulis fungsi jumlahkanArray
//
// Percobaan 1 (2026-11-29): learner menjawab benar 4/4 kasus, TAPI mengaku melihat
// referensi lain dan AI. Tidak dicatat lulus.
//
// Percobaan 2 (2026-11-29, soal dibuat learner sendiri): fungsi `absen`.
// Learner menulis sendiri, lalu memperbaiki DUA bug sendiri:
//   1. `const totalAbsen` lalu `+=` -> diubah jadi `let`
//   2. `i <= nama.length` -> diubah jadi `i <`
// 4/4 kasus lulus. LULUS.
{
    function absen(nama) {
        let totalAbsen = 0;
        for (let i = 0; i < nama.length; i++) {
            totalAbsen += nama[i];
        }
        return totalAbsen;
    }

    const kasus = [
        [[1, 2, 3], 6],
        [[10], 10],
        [[], 0],
        [[5, -5], 0],
    ];

    let lulus = 0;
    kasus.forEach(([masuk, harusnya]) => {
        const hasil = absen(masuk);
        const ok = hasil === harusnya;
        if (ok) lulus++;
        console.log("W1 absen(" + JSON.stringify(masuk) + ") = " + hasil +
            (ok ? " benar" : " SALAH, harusnya " + harusnya));
    });
    console.log("W1: " + lulus + " dari " + kasus.length + " kasus lulus");
}

console.log("");
console.log("=== VERIFY ===");
console.log("Kode dari AI. Cek apakah benar.");
console.log("");

// V1. AI menulis loop dengan <=
{
    const nilai = [10, 20, 30];
    let total = 0;
    for (let i = 0; i <= nilai.length; i++) {
        total += nilai[i];
    }

    const jawab = "NaN";

    periksa("V1", jawab, isNaN(total) ? "NaN" : total, "total");
    console.log("V1 catatan: i <= length membuat putaran terakhir nilai[3] = undefined");
    console.log("V1 total sebenarnya =", total, "(NaN)");
    console.log("           total = 10 + 20 + 30 + undefined = NaN");
}

console.log("");
console.log("=== EXPLAIN ===");
console.log("Kode ini BENAR. Tulis komentar review.");
console.log("");

// E1. Tulis komentar review untuk kode ini.
// Komentar learner disimpan di
// "Working Skills/Review/06_Komentar Array.md"
//
//   const nilai = [80, 90, 70];
//   let total = 0;
//   for (let i = 0; i < nilai.length; i++) {
//       total += nilai[i];
//   }
//   const rata = total / nilai.length;
//
// Yang ditanyakan:
//   1. Apa yang dilakukan kode ini
//   2. Berapa hasilnya
//   3. Satu hal yang membuat kode ini rapuh kalau datanya berubah

{
    const nilai = [80, 90, 70];
    let total = 0;
    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i];
    }
    const rata = total / nilai.length;

    console.log("EXPLAIN rata =", rata);
    console.log("EXPLAIN rapuh di: kalau nilai kosong, total/nilai.length = 0/0 = NaN");
}

console.log("");
console.log("=== RINGKASAN ===");
console.log("benar : " + benar);
console.log("salah : " + salah);
console.log("kosong: " + kosong);
