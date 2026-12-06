//!GERBANG: EASY

// Soal 1 do...while biasa
{
    let i = 0;
    const deret = [];

    do {
        deret.push(i);
        i++;
    } while (i < 3);

    console.log(deret);
}

// Soal 2 kondisi gagal sejak awal, tapi badan tetap jalan
{
    let i = 10;
    let jalan = 0;

    do {
        jalan++;
        i++;
    } while (i < 5);

    console.log(jalan);
}

// Soal 3 akumulasi
{
    let i = 1;
    let total = 0;

    do {
        total += i;
        i++;
    } while (i <= 4);

    console.log(total);
}

//!GERBANG: MEDIUM

// Soal 4 kondisi salah sejak awal, tapi badan tetap jalan sekali
{
    let i = 0;
    let hitung = 0;

    do {
        hitung++;
    } while (i > 0);

    console.log(hitung);
}

// Soal 5 sama seperti while, tapi pakai do...while
{
    let i = 0;
    let total = 0;

    do {
        total += i;
        i++;
    } while (i < 0);

    console.log(total);
}

// Soal 6 break di tengah do...while
{
    let i = 5;
    let total = 0;

    do {
        total += i;
        i--;
        if (total > 12) break;
    } while (i > 0);

    console.log(total);
}

//!GERBANG: HARD

// Soal 7 deret Collatz, berhenti saat angka jadi 1
{
    let angka = 6;
    let langkah = 0;

    do {
        angka = angka % 2 === 0 ? angka / 2 : angka * 3 + 1;
        langkah++;
    } while (angka !== 1 && langkah < 50);

    console.log(langkah);
}

// Soal 8 dua kondisi di while, salah satunya soal total
{
    let i = 1;
    let total = 0;

    do {
        total += i * 3;
        i++;
    } while (i <= 5 && total < 30);

    console.log(total);
}

//!GERBANG: WRITE

// Soal 9 tulis do...while yang mengisi array dengan angka 2, 6, 10, 14, ...
// Mulai dari 2, naik 4, berhenti saat nilainya melebihi n.
// n = 14 hasilnya [2, 6, 10, 14]. n = 22 hasilnya [2, 6, 10, 14, 18, 22].
// n = 3 hasilnya [2]. n = 0 hasilnya [2] — do...while selalu jalan sekali.

const n = 14;
const hasil = [];
let i = 2;
do {
    hasil.push(i);
    i += 4;
} while (i <= n);
console.log(hasil);

//!GERBANG: VERIFY

// Soal 10 AI menulis ini untuk "cetak angka 1 sampai 3".
// Berapa baris yang tercetak, dan apa isinya?

let angka = 1;
do {
    console.log(angka);
    angka++;
} while (angka < 1);

//!GERBANG: EXPLAIN

// Soal 11 tulis komentar review untuk kode ini.
// let i = 1;
// do {
//     console.log(i);
//     i += 2;
// } while (i <= 6);
// Tulis komentarmu di Working Skills/Review/09_Komentar DoWhile.md
