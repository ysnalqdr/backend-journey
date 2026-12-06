//!BELAJAR KONSEP 1: hitung total putaran

// E1 Soal 1 hitung total putaran
{
    let hitung = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 4; j++) {
            hitung++;
        }
    }

    console.log(hitung);
    // Jawaban:
}

// E2 Soal 2 isi array
{
    const hasil = [];

    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 3; j++) {
            hasil.push(i + "-" + j);
        }
    }

    console.log(hasil);
    // Jawaban:
}

// E3 Soal 3 batas loop dalam memakai i
{
    const hasil = [];

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= i; j++) {
            hasil.push(i + "-" + j);
        }
    }

    console.log(hasil);
    // Jawaban:
}

//!BELAJAR KONSEP 2: break dan variabel di loop dalam

// M1 Soal 4 break di loop dalam, loop luar tetap jalan
{
    let hitung = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            if (j === 2) break;
            hitung++;
        }
    }

    console.log(hitung);
    // Jawaban:
}

// M2 Soal 5 break yang memakai hasil kali
{
    let hitung = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            if (i * j === 6) break;
            hitung++;
        }
    }

    console.log(hitung);
    // Jawaban:
}

// M3 Soal 6 variabel penampung di dalam loop dalam
{
    for (let i = 1; i <= 2; i++) {
        let total = 0;
        for (let j = 1; j <= 3; j++) {
            total += j;
        }
        console.log(total);
    }
    // Jawaban:
}

//!BELAJAR KONSEP 3: continue dan ternary di loop dalam

// H1 Soal 7 continue di loop dalam
{
    const hasil = [];

    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 4; j++) {
            if (j % 2 === 0) continue;
            hasil.push(i + "-" + j);
        }
    }

    console.log(hasil);
    // Jawaban:
}

// H2 Soal 8 ternary di loop dalam
{
    const hasil = [];

    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 2; j++) {
            hasil.push(i === j ? "sama" : i + "-" + j);
        }
    }

    console.log(hasil);
    // Jawaban:
}

//!GERBANG: EASY

// Easy Soal 9 dua loop, loop dalam 2 putaran, loop luar 3 putaran
{
    let hitung = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 2; j++) {
            hitung++;
        }
    }

    console.log(hitung);
    // Jawaban:
}

// Easy Soal 10 nested dengan langkah 2 di loop dalam
{
    let hitung = 0;

    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 6; j += 2) {
            hitung++;
        }
    }

    console.log(hitung);
    // Jawaban:
}

//!GERBANG: MEDIUM

// Medium Soal 11 break di loop luar, bukan loop dalam
{
    let hitung = 0;

    for (let i = 1; i <= 5; i++) {
        if (i === 3) break;
        for (let j = 1; j <= 2; j++) {
            hitung++;
        }
    }

    console.log(hitung);
    // Jawaban:
}

// Medium Soal 12 variabel total di luar dua loop
{
    let total = 0;

    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 3; j++) {
            total += i * j;
        }
    }

    console.log(total);
    // Jawaban:
}

//!GERBANG: HARD

// Hard Soal 13 segitiga bintang, tiap baris bertambah satu
{
    for (let i = 1; i <= 3; i++) {
        let baris = "";
        for (let j = 1; j <= i; j++) {
            baris += "*";
        }
        console.log(baris);
    }
    // Jawaban:
}

// Hard Soal 14 nested dengan break bersyarat di kedua loop
{
    let hitung = 0;

    for (let i = 1; i <= 4; i++) {
        if (i === 3) break;
        for (let j = 1; j <= 3; j++) {
            if (i + j === 4) break;
            hitung++;
        }
    }

    console.log(hitung);
    // Jawaban:
}

//!GERBANG: WRITE

// Write tulis dua loop bersarang yang menghasilkan array pola segitiga
const hasil = [];
for (let i = 1; i <= 3; i++) {
    let bintang = "";
    for (let j = 1; j <= i; j++) {
        bintang += "*";
    }
    hasil.push(bintang + i);
}
console.log(hasil);
// n = 3 hasilnya ["*1", "**2", "***3"]. n = 1 hasilnya ["*1"]. n = 0 hasilnya [].
// Jawaban:

//!GERBANG: VERIFY

// Verify AI menulis ini untuk "hitung total putaran nested 3 x 4".
let hitung = 0;
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 4; j++) {
        hitung++;
    }
}
console.log(hitung);
// Berapa hasilnya, dan apakah itu yang dimaksud?
// Jawaban:

//!GERBANG: EXPLAIN

// Explain tulis komentar review untuk kode ini
function isiGrid() {
    const hasil = [];
    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            hasil.push(i + "-" + j);
        }
    }
    return hasil;
}
// Tulis komentarmu di Working Skills/Review/03_Komentar Nested.md
// Jawaban:
