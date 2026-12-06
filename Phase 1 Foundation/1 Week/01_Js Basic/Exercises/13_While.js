//!BELAJAR KONSEP 1: while sama dengan for

// E1 Soal 1 akumulasi dengan while
{
    let i = 1;
    let total = 0;

    while (i <= 5) {
        total += i;
        i++;
    }

    console.log(total);
}

// E2 Soal 2 kondisi gagal sejak awal
{
    let i = 10;
    let jalan = 0;

    while (i < 5) {
        jalan++;
        i++;
    }

    console.log(jalan);
}

// E3 Soal 3 mundur dengan langkah 7
{
    let i = 20;
    let hitung = 0;

    while (i > 0) {
        hitung++;
        i -= 7;
    }

    console.log(hitung);
}

//!BELAJAR KONSEP 2: perubahan dan jebakan

// M1 Soal 4 perubahan i tidak pernah terjadi
{
    // Tidak dijalankan karena akan menggantung tanpa henti.
    // let i = 1;
    // let total = 0;
    // while (i <= 5) {
    //     total += i;
    //     if (i === 99) {
    //         i++;
    //     }
    // }
}

// M2 Soal 5 kondisi yang tidak pernah benar
{
    let i = 5;
    let total = 0;

    while (i < 3) {
        total += i;
        i++;
    }

    console.log(total);
}

// M3 Soal 6 i dinaikkan dua kali di satu putaran
{
    let i = 1;
    let total = 0;

    while (i <= 6) {
        if (i === 4) {
            i++;
        }
        total += i;
        i++;
    }

    console.log(total);
}

//!BELAJAR KONSEP 3: break, continue, modulus, pembagian

// H1 Soal 7 break dan continue dalam while
{
    let i = 1;
    let total = 0;

    while (i <= 30) {
        if (i % 9 === 0) break;
        if (i % 4 === 0) {
            i++;
            continue;
        }
        total += i;
        i++;
    }

    console.log(total);
}

// H2 Soal 8 membagi dua sampai habis
{
    let i = 100;
    let langkah = 0;

    while (i > 1) {
        i = Math.floor(i / 2);
        langkah++;
    }

    console.log(langkah);
}

//!GERBANG: EASY

// Easy Soal 9 while dengan langkah 3, i dari 1 sampai 10
{
    let i = 1;
    let hitung = 0;

    while (i <= 10) {
        hitung++;
        i += 3;
    }

    console.log(hitung);
}

// Easy Soal 10 while yang berhenti karena isi variabelnya, bukan indeks
{
    let saldo = 100;
    let hari = 0;

    while (saldo > 0) {
        saldo -= 30;
        hari++;
    }

    console.log(hari);
    console.log(saldo);
}

//!GERBANG: MEDIUM

// Medium Soal 11 kenapa loop ini tidak pernah berhenti?
{
    // Tidak dijalankan. Baca saja.
    // let i = 1;
    // while (i < 5) {
    //     console.log(i);
    // }
}

// Medium Soal 12 while yang salah urutan: i++ sebelum dipakai
{
    let i = 1;
    let total = 0;

    while (i <= 4) {
        i++;
        total += i;
    }

    console.log(total);
}

//!GERBANG: HARD

// Hard Soal 13 while dengan dua kondisi, salah satunya soal total
{
    let i = 1;
    let total = 0;

    while (i <= 10 && total < 20) {
        total += i;
        i++;
    }

    console.log(total);
    console.log(i);
}

// Hard Soal 14 while dengan continue yang tidak menaikkan i
{
    // Tidak dijalankan. Baca saja.
    // let i = 1;
    // let total = 0;
    // while (i <= 5) {
    //     if (i === 3) continue;
    //     total += i;
    //     i++;
    // }
}

//!GERBANG: WRITE

// Write tulis while yang mengisi array dengan angka dari n turun sampai 1
let i = 5;
const hasil = [];
while (i > 0) {
    hasil.push(i);
    i--;
}
console.log(hasil);
// n = 5 hasilnya [5, 4, 3, 2, 1]. n = 1 hasilnya [1]. n = 0 hasilnya [].
//!GERBANG: VERIFY

// Verify AI menulis ini untuk "cetak angka 5 sampai 1".
let angka = 5;
while (angka >= 0) {
    console.log(angka);
    angka--;
}
// Ada satu bug. Berapa angka yang tercetak, dan mana yang berlebih?
//!GERBANG: EXPLAIN

// Explain tulis komentar review untuk kode ini
function hitungTotal() {
    let total = 0;
    let i = 1;
    while (i <= 10) {
        if (i === 5) continue;
        total += i;
        i++;
    }
    return total;
}
//
// Tugas:
// 1. Apa yang rusak di kode ini?
// 2. Kapan rusaknya terjadi?
// 3. Bagaimana memperbaikinya?
//
// Tulis komentarmu di Working Skills/Review/02_Komentar While.md
// `continue` di baris `if (i === 5)` melompat ke atas sebelum `i++` sempat jalan, jadi saat `i` mencapai 5 nilainya tidak pernah bertambah dan loop berputar selamanya di 5.
// Perbaikannya: tambahkan `i++` di dalam `if` sebelum `continue`, dan bungkus dengan kurung kurawal supaya `continue` tidak jalan di putaran lain.
// **Catatan:** perbaikan pertama yang ditulis learner membungkus `if` tanpa `{ }`, sehingga `continue` jalan di setiap putaran dan loop berhenti di `i = 1`, bukan `5`.
// Blok `{ }` sesudah `while` juga bukan badan loop.
// Yang benar: ```javascript while (i <= 10) { if (i === 5) { i++; continue; } total += i; i++; } ```
