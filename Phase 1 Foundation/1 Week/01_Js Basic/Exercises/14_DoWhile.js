// Lalu jalankan: node 14_DoWhile.js

//!GERBANG: EASY
console.log("do...while memeriksa kondisi SETELAH badan, jadi badan jalan minimal sekali.");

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
console.log("do...while digabung dengan ternary, modulus, dan kondisi ganda.");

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

// Soal 9 tulis do...while yang mengisi array dengan angka 2, 6, 10, 14, ..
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
