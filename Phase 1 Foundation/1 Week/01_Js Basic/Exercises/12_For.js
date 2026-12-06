//!BELAJAR KONSEP 1: bentuk perubahan

// E1 Soal 1 akumulasi 1 sampai 5
{
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        total += i;
    }

    console.log(total);
}

// E2 Soal 2 mundur dengan langkah 4
{
    let hitung = 0;

    for (let i = 10; i > 0; i -= 4) {
        hitung++;
    }

    console.log(hitung);
}

// E3 Soal 3 perubahan berlipat, dikali 3
{
    let hitung = 0;

    for (let i = 2; i < 30; i *= 3) {
        hitung++;
    }

    console.log(hitung);
}

//!BELAJAR KONSEP 2: batas dan variabel

// M1 Soal 4 batas terlalu longgar pada array
{
    const buah = ["apel", "jeruk", "mangga", "pisang"];
    const keluar = [];

    for (let i = 0; i <= buah.length; i++) {
        keluar.push(String(buah[i]));
    }

    console.log(keluar);
}

// M2 Soal 5 variabel penampung ditulis ulang di dalam loop
{
    let total = 0;

    for (let i = 1; i <= 3; i++) {
        let total = i * 10;
    }

    console.log(total);
}

// M3 Soal 6 continue pada putaran tertentu
{
    let total = 0;

    for (let i = 1; i <= 6; i++) {
        if (i === 4) continue;
        total += i;
    }

    console.log(total);
}

//!BELAJAR KONSEP 3: break, continue, ternary

// H1 Soal 7 break dan continue dalam satu loop
{
    let total = 0;

    for (let i = 1; i <= 20; i++) {
        if (i % 7 === 0) break;
        if (i % 3 === 0) continue;
        total += i;
    }

    console.log(total);
}

// H2 Soal 8 ternary di dalam loop
{
    const hasil = [];

    for (let i = 1; i <= 5; i++) {
        hasil.push(i % 2 === 0 ? i * 10 : i);
    }

    console.log(hasil);
}

//!GERBANG: EASY

// Easy Soal 9 dua loop, satu menambah 2, satu menambah 3
{
    let totalA = 0;
    for (let i = 1; i <= 6; i++) {
        totalA += 2;
    }

    let totalB = 0;
    for (let i = 1; i <= 4; i++) {
        totalB += 3;
    }

    console.log(totalA - totalB);
}

// Easy Soal 10 i mulai 1, dikali 2 terus, selama di bawah 50
{
    let hitung = 0;
    for (let i = 1; i < 50; i *= 2) {
        hitung++;
    }

    console.log(hitung);
}

//!GERBANG: MEDIUM

// Medium Soal 11 kenapa loop ini mencetak undefined di akhir?
{
    const angka = [10, 20, 30];

    for (let i = 0; i <= angka.length; i++) {
        console.log(angka[i]);
    }
}

// Medium Soal 12 total di dalam loop menutupi total di luar
{
    let total = 0;

    for (let i = 1; i <= 3; i++) {
        let total = i * 10;
    }

    console.log(total);
}

//!GERBANG: HARD

// Hard Soal 13 i naik 1 tapi di dalamnya ada i += 2 saat i = 3
{
    let hitung = 0;

    for (let i = 1; i <= 10; i++) {
        if (i === 3) {
            i += 2;
        }
        hitung++;
    }

    console.log(hitung);
}

// Hard Soal 14 jumlahkan hanya yang ganjil, tapi berhenti di kelipatan 5
{
    let total = 0;

    for (let i = 1; i <= 20; i++) {
        if (i % 5 === 0) break;
        if (i % 2 === 0) continue;
        total += i;
    }

    console.log(total);
}

//!GERBANG: WRITE

// Write tulis loop yang menjumlahkan 1 sampai n
let totalN = 0;
for (let i = 1; i <= 7; i++) {
    totalN += i;
}
console.log(totalN);
// n = 7 hasilnya 28. n = 1 hasilnya 1. n = 0 hasilnya 0.
//!GERBANG: VERIFY

// Verify AI menulis ini untuk "jumlahkan semua isi array".
const angka16 = [10, 20, 30];
let total16 = 0;
for (let i = 1; i <= angka16.length; i++) {
    total16 += angka16[i];
}
console.log(total16);
// Ada dua hal salah. Berapa hasil sebenarnya?
//!GERBANG: EXPLAIN

// Explain tulis komentar review untuk kode ini
let totalE = 0;
for (let i = 1; i <= 5; i++) {
    totalE += i * i;
}
//
// Tugas:
// 1. Apa yang dihitung kode ini?
// 2. Berapa hasil akhirnya?
// 3. Kenapa total harus di luar loop?
//
// Tulis komentarmu di Working Skills/Review/04_Komentar For.md
// Kode ini menghitung `i * 5` di setiap putaran lalu mengakumulasikannya ke `total`, jadi hasil akhirnya `5 + 10 + 15` = **30**.
// `total` harus dideklarasikan di luar loop karena kalau ditulis di dalam, variabelnya dibuat baru setiap putaran sehingga nilai putaran sebelumnya ter-reset dan hanya putaran terakhir yang tersisa.
