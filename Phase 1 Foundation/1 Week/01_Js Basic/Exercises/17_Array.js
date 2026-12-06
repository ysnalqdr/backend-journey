//!BELAJAR KONSEP 1: length dan indeks

// E1 Soal 1 length dan indeks
{
    const buah = ["apel", "jeruk", "mangga"];

    console.log(buah.length);
    console.log(buah[1]);
}

// E2 Soal 2 push lalu ubah indeks
{
    const angka = [10, 20, 30];
    angka.push(40);
    angka[0] = 99;

    console.log(angka);
}

// E3 Soal 3 loop menjumlahkan
{
    const nilai = [5, 10, 15, 20];
    let total = 0;

    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i];
    }

    console.log(total);
}

//!BELAJAR KONSEP 2: batas loop dan akumulasi

// M1 Soal 4 loop dengan syarat di dalam
{
    const angka = [3, 8, 2, 9, 5];
    let hitung = 0;

    for (let i = 0; i < angka.length; i++) {
        if (angka[i] > 4) {
            hitung++;
        }
    }

    console.log(hitung);
}

// M2 Soal 5 total dikali indeks
{
    const angka = [2, 3, 4];
    let total = 0;

    for (let i = 0; i < angka.length; i++) {
        total += angka[i] * i;
    }

    console.log(total);
}

// M3 Soal 6 push di dalam loop
{
    const hasil = [];

    for (let i = 0; i < 3; i++) {
        hasil.push((i + 1) * 10);
    }

    console.log(hasil);
}

//!BELAJAR KONSEP 3: cari nilai dan loop mundur

// H1 Soal 7 cari nilai terbesar
{
    const angka = [3, 11, 7, 2];
    let terbesar = angka[0];

    for (let i = 1; i < angka.length; i++) {
        if (angka[i] > terbesar) {
            terbesar = angka[i];
        }
    }

    console.log(terbesar);
}

// H2 Soal 8 loop mundur lalu push
{
    const angka = [1, 2, 3, 4];
    const hasil = [];

    for (let i = angka.length - 1; i >= 0; i--) {
        hasil.push(angka[i]);
    }

    console.log(hasil);
}

//!GERBANG: EASY

// Easy Soal 9 array dua dimensi, ambil satu nilai
{
    const kelas = [
        ["budi", 80],
        ["ani", 90],
    ];

    console.log(kelas[1][1]);
}

// Easy Soal 10 length setelah push dan pop
{
    const angka = [1, 2, 3];
    angka.push(4);
    angka.pop();

    console.log(angka.length);
}

//!GERBANG: MEDIUM

// Medium Soal 11 kenapa loop ini mencetak undefined di akhir?
{
    const angka = [10, 20, 30];

    for (let i = 0; i <= angka.length; i++) {
        console.log(angka[i]);
    }
}

// Medium Soal 12 hitung rata-rata
{
    const nilai = [80, 90, 70];
    let total = 0;

    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i];
    }

    console.log(total / nilai.length);
}

//!GERBANG: HARD

// Hard Soal 13 cari nilai terkecil, mulai dari indeks 0
{
    const angka = [9, 4, 12, 1];
    let terkecil = angka[0];

    for (let i = 1; i < angka.length; i++) {
        if (angka[i] < terkecil) {
            terkecil = angka[i];
        }
    }

    console.log(terkecil);
}

// Hard Soal 14 array kosong, apa yang terjadi?
{
    const kosong = [];
    let total = 0;

    for (let i = 0; i < kosong.length; i++) {
        total += kosong[i];
    }

    console.log(total);
    console.log(kosong[0]);
}

//!GERBANG: WRITE

// Write tulis fungsi jumlahkanArray(daftar) yang mengembalikan jumlah semua isi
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
// jumlahkanArray([1, 2, 3]) = 6. jumlahkanArray([]) = 0. jumlahkanArray([5, -5]) = 0.
//!GERBANG: VERIFY

// Verify AI menulis ini untuk "jumlahkan semua isi array".
const nilaiV = [10, 20, 30];
let totalV = 0;
for (let i = 0; i <= nilaiV.length; i++) {
    totalV += nilaiV[i];
}
console.log(totalV);
// Ada satu bug. Berapa hasil sebenarnya?
//!GERBANG: EXPLAIN

// Explain tulis komentar review untuk kode ini
const nilai = [80, 90, 70];
let total = 0;
for (let i = 0; i < nilai.length; i++) {
    total += nilai[i];
}
const rata = total / nilai.length;
//
// Tugas:
// 1. Berapa hasil rata-ratanya?
// 2. Apa yang terjadi kalau array kosong?
// 3. Apakah itu error?
//
// Tulis komentarmu di Working Skills/Review/06_Komentar Array.md
// Kode ini menjumlahkan semua isi `nilai` lalu membaginya dengan jumlah elemen, jadi untuk `[80, 90, 70]` hasilnya **80**.
// Yang rapuh: kalau `nilai` kosong, `total` tetap `0` dan `nilai.length` juga `0`, sehingga `0 / 0` menghasilkan **`NaN`** — bukan error, tapi angka yang tidak bisa dipakai.
