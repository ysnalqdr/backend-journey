// 11_BreakContinue.js
// Hari 4 - break, continue, dan modulus.
// Dibuat 2026-11-12. Soal dan jawaban, dijalankan untuk memeriksa sendiri.
// Jawaban salah tidak dihapus, dikoreksi di bawahnya.

//   7 % 3    -> 7 - 3 = 4 ; 4 - 3 = 1 ; 1 sudah lebih kecil dari 3 -> sisa 1
//   9 % 3    -> 9 - 3 = 6 ; 6 - 3 = 3 ; 3 - 3 = 0              -> sisa 0
//   10 % 3   -> 10 - 3 = 7 ; 7 - 3 = 4 ; 4 - 3 = 1             -> sisa 1
//   i % 2 === 0  -> genap
//   i % 2 === 1  -> ganjil
//   i % 3 === 0  -> kelipatan 3

console.log("=== Modulus ===");
console.log("7 % 3  =", 7 % 3);
console.log("9 % 3  =", 9 % 3);
console.log("10 % 3 =", 10 % 3);
console.log("");

function periksa(nomor, jawab, benar, satuan) {
    if (jawab === null) {
        console.log(nomor + ": belum dijawab");
    } else if (JSON.stringify(jawab) === JSON.stringify(benar)) {
        console.log(nomor + ": benar, " + JSON.stringify(benar) + " " + satuan);
    } else {
        console.log(nomor + ": salah, jawabanmu " + JSON.stringify(jawab) + ", seharusnya " + JSON.stringify(benar));
    }
}

console.log("=== Soal break dan continue ===");

// S1. Berapa nilai total.
{
    let total = 0;

    for (let i = 1; i <= 6; i++) {
        if (i === 4) break;
        total += i;
    }

    const jawab = 6;

    periksa("S1", jawab, total, "total");
}

// S2. Berapa nilai total.
{
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        if (i === 3) continue;
        total += i;
    }

    const jawab = 12;

    periksa("S2", jawab, total, "total");
}

// S3. Apa isi array hasil.
{
    const hasil = [];

    for (let i = 1; i <= 6; i++) {
        if (i % 2 === 0) continue;
        hasil.push(i);
    }

    const jawab = [1, 3, 5];

    periksa("S3", jawab, hasil, "array");
}

// S4. Berapa nilai total. Ini yang salah, diulang di akhir sesi.
{
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 3 === 0) break;
        total += i;
    }

    const jawab = 3;

    periksa("S4", jawab, total, "total");
}

// S5. Berapa nilai hitung.
{
    let hitung = 0;

    for (let i = 1; i <= 8; i++) {
        if (i % 2 === 1) continue;
        hitung += i;
    }

    const jawab = 20;

    periksa("S5", jawab, hitung, "hitung");
}

// S6. Apa isi array out. Dua if dalam satu loop.
{
    const out = [];

    for (let i = 1; i <= 6; i++) {
        if (i === 2) continue;
        if (i === 5) break;
        out.push(i);
    }

    const jawab = [1, 3, 4];

    periksa("S6", jawab, out, "array");
}

// S7. Soal pendek setelah koreksi.
{
    const hasil = [];

    for (let i = 1; i <= 5; i++) {
        if (i === 3) continue;
        hasil.push(i);
    }

    const jawab = [1, 2, 4, 5];

    periksa("S7", jawab, hasil, "array");
}

// S8. break dengan % 5.
{
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 5 === 0) break;
        total += i;
    }

    const jawab = 10;

    periksa("S8", jawab, total, "total");
}

// S9. continue dengan % 3. Ini yang salah.
{
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 3 === 0) continue;
        total += i;
    }

    const jawab = 37;

    periksa("S9", jawab, total, "total");
}

{
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        total += i * 2;
    }

    const jawab = 30;

    periksa("cek", jawab, total, "total");
}

console.log("");
console.log("=== Nested loop ===");

{
    let hitung = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 4; j++) {
            hitung++;
        }
    }

    const jawab = 12;

    periksa("Q1", jawab, hitung, "putaran");
}

{
    const daftar = [];

    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 3; j++) {
            daftar.push(i + "-" + j);
        }
    }

    const jawab = ["1-1", "1-2", "1-3", "2-1", "2-2", "2-3"];

    periksa("Q2", jawab, daftar, "array");
}

{
    let total = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= i; j++) {
            total += j;
        }
    }

    const jawab = 10;

    periksa("Q3", jawab, total, "total");
}
