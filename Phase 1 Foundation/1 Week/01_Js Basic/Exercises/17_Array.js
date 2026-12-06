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

// Soal 9 tulis fungsi jumlahkanArray
//   1. `const totalAbsen` lalu `+=` -> diubah jadi `let`
//   2. `i <= nama.length` -> diubah jadi `i <`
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

//!GERBANG: VERIFY
console.log("Kode dari AI. Cek apakah benar.");

// Soal 10 aI menulis loop dengan <=
{
    const nilai = [10, 20, 30];
    let total = 0;
    for (let i = 0; i <= nilai.length; i++) {
        total += nilai[i];
    }

    console.log(isNaN(total) ? "NaN" : total);
    console.log("V1 catatan: i <= length membuat putaran terakhir nilai[3] = undefined");
    console.log("V1 total sebenarnya =", total, "(NaN)");
    console.log("           total = 10 + 20 + 30 + undefined = NaN");
}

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
