// 13_While.js
// Level: EASY, MEDIUM, HARD, WRITE, BUILD, VERIFY, EXPLAIN
// Ganti null dengan jawabanmu, LALU jalankan: node 13_While.js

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

    const jawab = null;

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

    const jawab = null;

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

    const jawab = null;

    periksa("E3", jawab, hitung, "putaran");
}

console.log("");
console.log("=== MEDIUM ===");
console.log("Cari dulu di mana masalahnya, lalu tulis hasilnya.");
console.log("");

// M1. Perubahan i tidak pernah terjadi.
{
    const jawab = null;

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

    const jawab = null;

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

    const jawab = null;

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

    const jawab = null;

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

    const jawab = null;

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
    const jawabA = null;
    const jawabB = null;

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

// B1. while yang sama dengan for. Berapa totalnya?
{
    let i = 1;
    let total = 0;

    while (i <= 6) {
        total += i;
        i++;
    }

    const jawab = null;
    periksa("B1", jawab, total, "total");
}

// B2. Kondisi sudah salah sejak awal. Berapa putaran?
{
    let i = 7;
    let hitung = 0;

    while (i > 10) {
        hitung++;
        i++;
    }

    const jawab = null;
    periksa("B2", jawab, hitung, "putaran");
}

// B3. Tiap putaran menambah i * 10. Berapa totalnya?
{
    let i = 1;
    let total = 0;

    while (i <= 4) {
        total += i * 10;
        i++;
    }

    const jawab = null;
    periksa("B3", jawab, total, "total");
}

// B4. Perhatikan urutan i++ dan total += i. Berapa totalnya?
{
    let i = 1;
    let total = 0;

    while (i <= 5) {
        i++;
        total += i;
    }

    const jawab = null;
    periksa("B4", jawab, total, "total");
}

// B5. while (i) berhenti saat i bernilai 0. i mulai 6, langkah -2.
{
    let i = 6;
    let hitung = 0;

    while (i) {
        hitung++;
        i -= 2;
    }

    const jawab = null;
    periksa("B5", jawab, hitung, "putaran");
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
