//!BELAJAR KONSEP 1: badan jalan minimal sekali

// Konsep soal 1 do...while biasa
{
    let i = 0;
    const deret = [];

    do {
        deret.push(i);
        i++;
    } while (i < 3);

    console.log(deret);
}

// Konsep soal 2 kondisi gagal sejak awal, tapi badan tetap jalan
{
    let i = 10;
    let jalan = 0;

    do {
        jalan++;
        i++;
    } while (i < 5);

    console.log(jalan);
}

// Konsep soal 3 akumulasi
{
    let i = 1;
    let total = 0;

    do {
        total += i;
        i++;
    } while (i <= 4);

    console.log(total);
}

//!BELAJAR KONSEP 2: do...while vs while

// Konsep soal 1 kondisi salah sejak awal, tapi badan jalan sekali
{
    let i = 100;
    let hitung = 0;

    do {
        hitung++;
    } while (i < 50);

    console.log(hitung);
}

// Konsep soal 2 sama seperti while, tapi pakai do...while
{
    let i = 1;
    let total = 0;

    do {
        total += i;
        i++;
    } while (i <= 5);

    console.log(total);
}

// Konsep soal 3 break di tengah do...while
{
    let i = 1;
    let total = 0;

    do {
        if (i === 4) break;
        total += i;
        i++;
    } while (i <= 10);

    console.log(total);
}

//!BELAJAR KONSEP 3: do...while dengan logika lain

// Konsep soal 1 deret Collatz, berhenti saat angka jadi 1
{
    let n = 6;
    let langkah = 0;

    do {
        if (n % 2 === 0) {
            n = n / 2;
        } else {
            n = n * 3 + 1;
        }
        langkah++;
    } while (n !== 1);

    console.log(langkah);
}

// Konsep soal 2 dua kondisi di while, salah satunya soal total
{
    let i = 1;
    let total = 0;

    do {
        total += i;
        i++;
    } while (i <= 10 && total < 15);

    console.log(total);
    console.log(i);
}

//!GERBANG: EASY

// Easy 1 do...while dengan langkah 2
{
    let i = 0;
    const deret = [];

    do {
        deret.push(i);
        i += 2;
    } while (i <= 6);

    console.log(deret);
}

// Easy 2 do...while yang berhenti karena isi variabel
{
    let saldo = 50;
    let hari = 0;

    do {
        saldo -= 20;
        hari++;
    } while (saldo > 0);

    console.log(hari);
    console.log(saldo);
}

//!GERBANG: MEDIUM

// Medium 1 kenapa hasil do...while beda dengan while di sini?
{
    let i = 10;
    let hitungWhile = 0;
    let hitungDo = 0;

    while (i < 5) {
        hitungWhile++;
        i++;
    }

    i = 10;
    do {
        hitungDo++;
        i++;
    } while (i < 5);

    console.log(hitungWhile);
    console.log(hitungDo);
}

// Medium 2 do...while dengan i++ di awal badan
{
    let i = 1;
    let total = 0;

    do {
        i++;
        total += i;
    } while (i <= 4);

    console.log(total);
}

//!GERBANG: HARD

// Hard 1 do...while yang tidak pernah berhenti kalau salah tulis
{
    // Tidak dijalankan. Baca saja.
    // let i = 1;
    // do {
    //     console.log(i);
    // } while (i <= 5);
}

// Hard 2 do...while dengan dua variabel yang berubah bersamaan
{
    let a = 10;
    let b = 0;
    let putaran = 0;

    do {
        a -= 3;
        b += 2;
        putaran++;
    } while (a > b);

    console.log(a);
    console.log(b);
    console.log(putaran);
}

//!GERBANG: WRITE

// Write tulis do...while yang mengisi array dengan angka 2, 6, 10, 14, ...
let i = 2;
const hasil = [];
do {
    hasil.push(i);
    i += 4;
} while (i <= 14);
console.log(hasil);
// Mulai dari 2, naik 4, berhenti saat nilainya melebihi n.
// n = 14 hasilnya [2, 6, 10, 14]. n = 3 hasilnya [2].
// n = 0 hasilnya [2] — do...while selalu jalan sekali.

//!GERBANG: VERIFY

// Verify AI menulis ini untuk "cetak angka 1 sampai 3".
let angka = 1;
do {
    console.log(angka);
    angka++;
} while (angka < 1);
// Berapa baris yang tercetak, dan apa isinya?

//!GERBANG: EXPLAIN

// Explain tulis komentar review untuk kode ini
function cetakDeret() {
    let i = 1;
    do {
        console.log(i);
        i += 2;
    } while (i <= 6);
}
//
// Tugas:
// 1. Berapa baris yang tercetak?
// 2. Apa bedanya dengan while biasa?
// 3. Kapan kode ini berbahaya?

// Jawaban:
