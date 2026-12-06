// Dikerjakan 2026-11-28.
//
// Cara pakai: isi `jawab` untuk tiap soal, lalu jalankan.

//!GERBANG: EASY

// Soal 1 length dan indeks
{
    const buah = ["apel", "jeruk", "mangga"];

    console.log(buah.length);
    console.log(buah[1]);
}

// Soal 2 push lalu ubah indeks
{
    const angka = [10, 20, 30];
    angka.push(40);
    angka[0] = 99;

    console.log(angka);
}

// Soal 3 loop menjumlahkan
{
    const nilai = [5, 10, 15, 20];
    let total = 0;
    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i];
    }

    console.log(total);
}

//!GERBANG: MEDIUM

// Soal 4 loop dengan syarat di dalam
{
    const angka = [4, 7, 2, 9, 5];
    let hitung = 0;
    for (let i = 0; i < angka.length; i++) {
        if (angka[i] > 5) {
            hitung++;
        }
    }

    console.log(hitung);
}

// Soal 5 total dikali indeks
{
    const nilai = [2, 3, 4];
    let total = 0;
    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i] * i;
    }

    console.log(total);
}

// Soal 6 push di dalam loop
{
    const hasil = [];
    for (let i = 1; i <= 3; i++) {
        hasil.push(i * 10);
    }

    console.log(hasil);
}

//!GERBANG: HARD

// Soal 7 cari nilai terbesar
{
    const angka = [3, 9, 4, 11, 7];
    let terbesar = angka[0];
    for (let i = 1; i < angka.length; i++) {
        if (angka[i] > terbesar) {
            terbesar = angka[i];
        }
    }

    console.log(terbesar);
}

// Soal 8 loop dari belakang
{
    const angka = [1, 2, 3, 4];
    const hasil = [];
    for (let i = angka.length - 1; i >= 0; i--) {
        hasil.push(angka[i]);
    }

    console.log(hasil);
}

//!GERBANG: WRITE

// Soal 9 tulis fungsi jumlahkanArray(daftar) yang mengembalikan jumlah semua isi
// jumlahkanArray([1, 2, 3]) = 6. jumlahkanArray([]) = 0.
// jumlahkanArray([5, -5]) = 0.

function jumlahkanArray(daftar) {
    let total = 0;
    for (let i = 0; i < daftar.length; i++) {
        total += daftar[i];
    }
    return total;
}
console.log(jumlahkanArray([1, 2, 3]));
console.log(jumlahkanArray([]));
console.log(jumlahkanArray([5, -5]));

//!GERBANG: VERIFY

// Soal 10 AI menulis ini untuk "jumlahkan semua isi array".
// Ada satu bug. Berapa hasil sebenarnya?

const nilai = [10, 20, 30];
let totalNilai = 0;
for (let i = 0; i <= nilai.length; i++) {
    totalNilai += nilai[i];
}
console.log(totalNilai);

//!GERBANG: EXPLAIN
console.log("Kode ini BENAR. Tulis komentar review.");

// Soal 11 tulis komentar review untuk kode ini
//   const nilai = [80, 90, 70];
//   let total = 0;
//   for (let i = 0; i < nilai.length; i++) {
//       total += nilai[i];
//   }
//   const rata = total / nilai.length;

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

console.log("E1: tulis komentarmu di Working Skills/Review/06_Komentar Array.md");
