//!GERBANG: EASY

// Soal 1 akumulasi sederhana
{
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        total += i;
    }

    console.log(total);
}

// Soal 2 mundur dengan langkah 4
{
    let hitung = 0;

    for (let i = 10; i > 0; i -= 4) {
        hitung++;
    }

    console.log(hitung);
}

// Soal 3 perubahan berlipat
{
    let hitung = 0;

    for (let i = 2; i < 30; i *= 3) {
        hitung++;
    }

    console.log(hitung);
}

//!GERBANG: MEDIUM

// Soal 4 batas terlalu longgar pada array
{
    const buah = ["apel", "jeruk", "mangga", "pisang"];
    const keluar = [];

    for (let i = 0; i <= buah.length; i++) {
        keluar.push(String(buah[i]));
    }

    console.log(keluar);
}

// Soal 5 variabel penampung ditulis ulang di dalam loop
{
    let total = 0;

    for (let i = 1; i <= 3; i++) {
        let total = i * 10;
    }

    console.log(total);
}

// Soal 6 continue pada putaran tertentu
{
    let total = 0;

    for (let i = 1; i <= 6; i++) {
        if (i === 4) continue;
        total += i;
    }

    console.log(total);
}

//!GERBANG: HARD
console.log("Menggabung for dengan break, continue, modulus, dan ternary.");

// Soal 7 break dan continue dalam satu loop
{
    let total = 0;

    for (let i = 1; i <= 20; i++) {
        if (i % 7 === 0) break;
        if (i % 3 === 0) continue;
        total += i;
    }

    console.log(total);
}

// Soal 8 ternary di dalam loop
{
    const hasil = [];

    for (let i = 1; i <= 5; i++) {
        hasil.push(i % 2 === 0 ? i * 10 : i);
    }

    console.log(hasil);
}

//!GERBANG: WRITE

// Soal 9 tulis loop yang menjumlahkan 1 sampai n
// n = 7 hasilnya 28. n = 1 hasilnya 1. n = 0 hasilnya 0.

const n = 7;
let totalN = 0;
for (let i = 1; i <= n; i++) {
    totalN += i;
}
console.log(totalN);

//!GERBANG: VERIFY

// Soal 10 AI menulis ini untuk "jumlahkan semua isi array".
// Ada dua hal salah. Berapa hasil sebenarnya?

const angka = [10, 20, 30];
let totalAngka = 0;
for (let i = 1; i <= angka.length; i++) {
    totalAngka += angka[i];
}
console.log(totalAngka);

//!GERBANG: EXPLAIN

// Soal 11 tulis komentar review untuk kode ini
//   let total = 0;
//   for (let i = 1; i <= 5; i++) {
//       total += i * i;
//   }

console.log("E1: tulis komentarmu di Working Skills/Review/04_Komentar For.md");
