// 14_DoWhile.js
// Konsep: do...while. Empat level: EASY, MEDIUM, HARD, WRITE.
// Isi jawabanmu di baris "const jawab", ganti null dengan jawabanmu.
// Lalu jalankan: node 14_DoWhile.js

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
console.log("do...while memeriksa kondisi SETELAH badan, jadi badan jalan minimal sekali.");
console.log("");

// E1. do...while biasa.
{
    let i = 0;
    const deret = [];

    do {
        deret.push(i);
        i++;
    } while (i < 3);

    const jawab = [0, 1, 2];

    periksa("E1", jawab, deret, "array");
}

// E2. Kondisi gagal sejak awal, tapi badan tetap jalan.
{
    let i = 10;
    let jalan = 0;

    do {
        jalan++;
        i++;
    } while (i < 5);

    const jawab = 1;

    periksa("E2", jawab, jalan, "kali jalan");
}

// E3. Akumulasi.
{
    let i = 1;
    let total = 0;

    do {
        total += i;
        i++;
    } while (i <= 4);

    const jawab = 10;

    periksa("E3", jawab, total, "total");
}

console.log("");
console.log("=== MEDIUM ===");
console.log("Cari dulu di mana masalahnya, lalu tulis hasilnya.");
console.log("");

// M1. Kondisi salah sejak awal, tapi badan tetap jalan sekali.
{
    let i = 0;
    let hitung = 0;

    do {
        hitung++;
    } while (i > 0);

    const jawab = 1;

    periksa("M1", jawab, hitung, "kali jalan");
}

// M2. Sama seperti while, tapi pakai do...while.
{
    let i = 0;
    let total = 0;

    do {
        total += i;
        i++;
    } while (i < 0);

    const jawab = 0;

    periksa("M2", jawab, total, "total");
}

// M3. break di tengah do...while.
{
    let i = 5;
    let total = 0;

    do {
        total += i;
        i--;
        if (total > 12) break;
    } while (i > 0);

    const jawab = 14;

    periksa("M3", jawab, total, "total");
}

console.log("");
console.log("=== HARD ===");
console.log("do...while digabung dengan ternary, modulus, dan kondisi ganda.");
console.log("");

// H1. Deret Collatz, berhenti saat angka jadi 1.
{
    let angka = 6;
    let langkah = 0;

    do {
        angka = angka % 2 === 0 ? angka / 2 : angka * 3 + 1;
        langkah++;
    } while (angka !== 1 && langkah < 50);

    const jawab = 8;

    periksa("H1", jawab, langkah, "langkah");
}

// H2. Dua kondisi di while, salah satunya soal total.
{
    let i = 1;
    let total = 0;

    do {
        total += i * 3;
        i++;
    } while (i <= 5 && total < 30);

    const jawab = 30;

    periksa("H2", jawab, total, "total");
}

console.log("");
console.log("=== WRITE ===");
console.log("Tulis sendiri, tanpa contoh. Bagian paling bawah file ini.");
console.log("");

// W1. Tulis do...while yang mengisi array dengan angka 2, 6, 10, 14, ...
//     Mulai dari 2, naik 4, sampai nilainya >= n.
//     Untuk n = 14 hasilnya [2, 6, 10, 14].
//     Untuk n = 22 hasilnya [2, 6, 10, 14, 18, 22].
//     Untuk n = 3 hasilnya [2].
//     Untuk n = 0 hasilnya [2]  <- minimal satu angka, itu sifat do...while.

{
    const n = 14;
    const hasil = [];
    let i = 2;

    do {
        hasil.push(i);
        i += 4;
    } while (i <= n);

    console.log("W1 hasil untuk n = 14: " + JSON.stringify(hasil));

    const uji = [
        [14, [2, 6, 10, 14]],
        [22, [2, 6, 10, 14, 18, 22]],
        [3, [2]],
        [0, [2]],
    ];
    let lulus = 0;

    for (const [masuk, harap] of uji) {
        let j = 2;
        const keluar = [];
        do {
            keluar.push(j);
            j += 4;
        } while (j <= masuk);
        if (JSON.stringify(keluar) === JSON.stringify(harap)) lulus++;
    }

    if (lulus === uji.length) {
        console.log("W1: benar, lulus " + lulus + " dari " + uji.length + " kasus");
    } else {
        console.log("W1: salah, lulus " + lulus + " dari " + uji.length + " kasus");
    }
}
