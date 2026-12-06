// 13_While.js
// Konsep: while loop. Empat level: EASY, MEDIUM, HARD, WRITE.
// Isi jawabanmu di baris "const jawab", ganti null dengan jawabanmu.
// Lalu jalankan: node 13_While.js

function periksa(nomor, jawab, benar, satuan) {
    if (jawab === null) {
        console.log(nomor + ": belum dijawab");
    } else if (JSON.stringify(jawab) === JSON.stringify(benar)) {
        console.log(nomor + ": benar, " + JSON.stringify(benar) + " " + satuan);
    } else {
        console.log(nomor + ": salah, jawabanmu " + JSON.stringify(jawab) + ", seharusnya " + JSON.stringify(benar));
    }
}

console.log("=== EASY ===");
console.log("while hanya punya kondisi. Perubahan ditulis di dalam badan.");
console.log("");

// E1. Akumulasi dengan while.
{
    let i = 1;
    let total = 0;

    while (i <= 5) {
        total += i;
        i++;
    }

    const jawab = 15;

    periksa("E1", jawab, total, "total");
}

// E2. Kondisi gagal sejak awal.
{
    let i = 10;
    let jalan = 0;

    while (i < 5) {
        jalan++;
        i++;
    }

    const jawab = 0;

    periksa("E2", jawab, jalan, "kali jalan");
}

// E3. Mundur dengan langkah 7.
{
    let i = 20;
    let hitung = 0;

    while (i > 0) {
        hitung++;
        i -= 7;
    }

    const jawab = 3;

    periksa("E3", jawab, hitung, "putaran");
}

console.log("");
console.log("=== MEDIUM ===");
console.log("Cari dulu di mana masalahnya, lalu tulis hasilnya.");
console.log("");

// M1. Perubahan i tidak pernah terjadi.
{
    const jawab = "tak berujung";

    periksa("M1", jawab, "tak berujung", "keterangan");
}

// M2. Kondisi yang tidak pernah benar.
{
    let i = 5;
    let total = 0;

    while (i < 3) {
        total += i;
        i++;
    }

    const jawab = 0;

    periksa("M2", jawab, total, "total");
}

// M3. i dinaikkan dua kali di satu putaran.
{
    let i = 1;
    let total = 0;

    while (i <= 6) {
        if (i === 4) {
            i++;
        }
        total += i;
        i++;
    }

    const jawab = 17;

    periksa("M3", jawab, total, "total");
}

console.log("");
console.log("=== HARD ===");
console.log("while digabung dengan break, continue, modulus, dan pembagian.");
console.log("");

// H1. break dan continue dalam while.
{
    let i = 1;
    let total = 0;

    while (i <= 30) {
        if (i % 9 === 0) break;
        if (i % 4 === 0) {
            i++;
            continue;
        }
        total += i;
        i++;
    }

    const jawab = 24;

    periksa("H1", jawab, total, "total");
}

// H2. Membagi dua sampai habis.
{
    let i = 100;
    let langkah = 0;

    while (i > 1) {
        i = Math.floor(i / 2);
        langkah++;
    }

    const jawab = 6;

    periksa("H2", jawab, langkah, "langkah");
}

console.log("");
console.log("=== WRITE ===");
console.log("Tulis sendiri, tanpa contoh. Bagian paling bawah file ini.");
console.log("");

// W1. Tulis while yang mengisi array dengan angka dari n turun sampai 1.
//     Untuk n = 5 hasilnya [5, 4, 3, 2, 1].
//     Untuk n = 1 hasilnya [1].
//     Untuk n = 0 hasilnya [] (array kosong).

{
    const n = 5;
    let i = n;
    const hasil = [];

    while (i > 0) {
        hasil.push(i);
        i--;
    }

    const uji = [
        [5, [5, 4, 3, 2, 1]],
        [1, [1]],
        [0, []],
        [3, [3, 2, 1]],
    ];
    let lulus = 0;

    for (const [masuk, harap] of uji) {
        let j = masuk;
        const keluar = [];
        while (j > 0) {
            keluar.push(j);
            j--;
        }
        if (JSON.stringify(keluar) === JSON.stringify(harap)) lulus++;
    }

    if (lulus === uji.length) {
        console.log("W1: benar, lulus " + lulus + " dari " + uji.length + " kasus");
    } else {
        console.log("W1: salah, lulus " + lulus + " dari " + uji.length + " kasus");
    }
}

console.log("");
console.log("");
console.log("=== VERIFY ===");
console.log("Kode di bawah ditulis AI. Ada satu bug. Temukan dulu, jangan diperbaiki.");
console.log("");

// V1. AI menulis ini untuk "cetak angka 5 sampai 1".
//   let i = 5;
//   while (i >= 0) {
//       console.log(i);
//       i--;
//   }
//   a) Berapa angka yang tercetak? (satu nilai)
//   b) Angka mana yang seharusnya TIDAK ikut tercetak? (tulis sebagai teks)

{
    const jawabA = 6;
    const jawabB = "0";

    periksa("V1a jumlah angka tercetak", jawabA, 6, "angka");

    if (jawabB === "0") {
        console.log("V1b angka berlebih          : benar, 0");
    } else {
        console.log("V1b angka berlebih          : salah, jawabanmu " +
            JSON.stringify(jawabB) + ", seharusnya \"0\"");
    }

}

console.log("");
console.log("");
console.log("=== BUILD ===");
console.log("Membangun while per konsep, sebelum gerbang.");
console.log("");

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

console.log("=== EXPLAIN ===");
console.log("Tulis komentar review maksimal 3 kalimat. Tanpa menjalankan kode.");
console.log("");

// E1. Tulis komentar review untuk kode ini.
//   let total = 0;
//   let i = 1;
//   while (i <= 10) {
//       if (i === 5) continue;
//       total += i;
//       i++;
//   }
//   2. Kapan rusak (kondisi apa yang memicunya)

console.log("E1: tulis komentarmu di Working Skills/Review/02_Komentar While.md");
