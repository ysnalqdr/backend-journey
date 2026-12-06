// 13_WhileBuild.js
// Day 4 - membangun dasar while per konsep, sebelum gerbang.
// Soal dan jawaban dari sesi 2026-11-17.
// Lalu jalankan: node 13_WhileBuild.js

function periksa(nomor, jawab, benar, satuan) {
    if (jawab === null) {
        console.log(nomor + ": belum dijawab");
    } else if (JSON.stringify(jawab) === JSON.stringify(benar)) {
        console.log(nomor + ": benar, " + JSON.stringify(benar) + " " + satuan);
    } else {
        console.log(nomor + ": salah, jawabanmu " + JSON.stringify(jawab) +
            ", seharusnya " + JSON.stringify(benar));
    }
}

console.log("=== Konsep A - while sama dengan for ===");

{
    let i = 1;
    let total = 0;

    while (i <= 6) {
        total += i;
        i++;
    }

    const jawab = 21;

    periksa("A", jawab, total, "total");
}

console.log("");
console.log("=== Konsep B - kondisi gagal sejak awal ===");

{
    let i = 7;
    let hitung = 0;

    while (i > 10) {
        hitung++;
        i++;
    }

    const jawab = 0;

    periksa("B", jawab, hitung, "putaran");
}

console.log("");
console.log("=== Konsep C - bentuk perubahan ===");

{
    let i = 1;
    let total = 0;

    while (i <= 4) {
        total += i * 10;
        i++;
    }

    const jawab = 100;

    periksa("C", jawab, total, "total");
}

console.log("");
console.log("=== Konsep D - deteksi bug ===");

{
    let i = 1;
    let total = 0;

    while (i <= 5) {
        i++;
        total += i;
    }

    const jawabSalah = 20;
    const jawabBenar = 15;

    periksa("D nilai sebenarnya", jawabSalah, total, "total");
    periksa("D nilai seharusnya", jawabBenar, 15, "total");
}

console.log("");
console.log("=== Bentuk yang benar ===");

{
    let i = 1;
    let total = 0;

    while (i <= 5) {
        total += i;
        i++;
    }

    console.log("total dengan urutan benar:", total);
}

console.log("");
console.log("=== Jebakan: while (i) dengan langkah 2 dari angka ganjil ===");

{

    let i = 6;
    let hitung = 0;

    while (i) {
        hitung++;
        i -= 2;
    }

    periksa("Jebakan (versi genap)", 3, hitung, "putaran");
}
