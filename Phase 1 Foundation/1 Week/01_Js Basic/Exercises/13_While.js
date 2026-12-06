//!GERBANG: EASY

// Soal 1 akumulasi dengan while
{
    let i = 1;
    let total = 0;

    while (i <= 5) {
        total += i;
        i++;
    }

    console.log(total);
}

// Soal 2 kondisi gagal sejak awal
{
    let i = 10;
    let jalan = 0;

    while (i < 5) {
        jalan++;
        i++;
    }

    console.log(jalan);
}

// Soal 3 mundur dengan langkah 7
{
    let i = 20;
    let hitung = 0;

    while (i > 0) {
        hitung++;
        i -= 7;
    }

    console.log(hitung);
}

//!GERBANG: MEDIUM

// Soal 4 perubahan i tidak pernah terjadi
{

}

// Soal 5 kondisi yang tidak pernah benar
{
    let i = 5;
    let total = 0;

    while (i < 3) {
        total += i;
        i++;
    }

    console.log(total);
}

// Soal 6 i dinaikkan dua kali di satu putaran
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

//!GERBANG: HARD

// Soal 7 break dan continue dalam while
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

// Soal 8 membagi dua sampai habis
{
    let i = 100;
    let langkah = 0;

    while (i > 1) {
        i = Math.floor(i / 2);
        langkah++;
    }

    console.log(langkah);
}

//!GERBANG: WRITE

// Soal 9 tulis while yang mengisi array dengan angka dari n turun sampai 1
//     Untuk n = 5 hasilnya [5, 4, 3, 2, 1].
//     Untuk n = 1 hasilnya [1].
//     Untuk n = 0 hasilnya [] (array kosong).

{
    const n = 5;
    let i = n;
    const hasil = [];

    while (i > 0) {
        hasil.push(i);
        i--;
    }

    const uji = [
        [5, [5, 4, 3, 2, 1]],
        [1, [1]],
        [0, []],
        [3, [3, 2, 1]],
    ];
    let lulus = 0;

    for (const [masuk, harap] of uji) {
        let j = masuk;
        const keluar = [];
        while (j > 0) {
            keluar.push(j);
            j--;
        }
        if (JSON.stringify(keluar) === JSON.stringify(harap)) lulus++;
    }

    if (lulus === uji.length) {
        console.log("W1: benar, lulus " + lulus + " dari " + uji.length + " kasus");
    } else {
        console.log("W1: salah, lulus " + lulus + " dari " + uji.length + " kasus");
    }
}

//!GERBANG: VERIFY

// Soal 10 aI menulis ini untuk "cetak angka 5 sampai 1"
//   let i = 5;
//   while (i >= 0) {
//       console.log(i);
//       i--;
//   }
//   a) Berapa angka yang tercetak? (satu nilai)
//   b) Angka mana yang seharusnya TIDAK ikut tercetak? (tulis sebagai teks)

// Tulis jawabanmu di sini, lalu jalankan.
// a) Berapa angka yang tercetak?
// b) Angka mana yang seharusnya tidak ikut tercetak?

//!GERBANG: BUILD

// B1. while yang sama dengan for. Berapa totalnya?
{
    let i = 1;
    let total = 0;

    while (i <= 6) {
        total += i;
        i++;
    }

    console.log(total);
}

// B2. Kondisi sudah salah sejak awal. Berapa putaran?
{
    let i = 7;
    let hitung = 0;

    while (i > 10) {
        hitung++;
        i++;
    }

    console.log(hitung);
}

// B3. Tiap putaran menambah i * 10. Berapa totalnya?
{
    let i = 1;
    let total = 0;

    while (i <= 4) {
        total += i * 10;
        i++;
    }

    console.log(total);
}

// B4. Perhatikan urutan i++ dan total += i. Berapa totalnya?
{
    let i = 1;
    let total = 0;

    while (i <= 5) {
        i++;
        total += i;
    }

    console.log(total);
}

// B5. while (i) berhenti saat i bernilai 0. i mulai 6, langkah -2.
{
    let i = 6;
    let hitung = 0;

    while (i) {
        hitung++;
        i -= 2;
    }

    console.log(hitung);
}

//!GERBANG: EXPLAIN

// Soal 11 tulis komentar review untuk kode ini
//   let total = 0;
//   let i = 1;
//   while (i <= 10) {
//       if (i === 5) continue;
//       total += i;
//       i++;
//   }
//   2. Kapan rusak (kondisi apa yang memicunya)

console.log("E1: tulis komentarmu di Working Skills/Review/02_Komentar While.md");
