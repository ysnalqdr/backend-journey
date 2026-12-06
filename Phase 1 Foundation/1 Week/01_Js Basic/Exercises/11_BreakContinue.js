//!BELAJAR KONSEP 1: modulus

console.log("7 % 3  =", 7 % 3);
console.log("9 % 3  =", 9 % 3);
console.log("10 % 3 =", 10 % 3);

//!BELAJAR KONSEP 2: break dan continue

// Soal 1 berapa nilai total
{
    let total = 0;

    for (let i = 1; i <= 6; i++) {
        if (i === 4) break;
        total += i;
    }

    console.log(total);
    // Jawaban:
}

// Soal 2 berapa nilai total
{
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        if (i === 3) continue;
        total += i;
    }

    console.log(total);
    // Jawaban:
}

// Soal 3 apa isi array hasil
{
    const hasil = [];

    for (let i = 1; i <= 6; i++) {
        if (i % 2 === 0) continue;
        hasil.push(i);
    }

    console.log(hasil);
    // Jawaban:
}

//!BELAJAR KONSEP 3: break dengan modulus

// Soal 4 berapa nilai total. Ini yang salah, diulang di akhir sesi
{
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 3 === 0) break;
        total += i;
    }

    console.log(total);
    // Jawaban:
}

// Soal 5 berapa nilai hitung
{
    let hitung = 0;

    for (let i = 1; i <= 8; i++) {
        if (i % 2 === 1) continue;
        hitung += i;
    }

    console.log(hitung);
    // Jawaban:
}

//!BELAJAR KONSEP 4: dua syarat dalam satu loop

// Soal 6 apa isi array out. Dua if dalam satu loop
{
    const out = [];

    for (let i = 1; i <= 6; i++) {
        if (i === 2) continue;
        if (i === 5) break;
        out.push(i);
    }

    console.log(out);
    // Jawaban:
}

// Soal 7 soal pendek setelah koreksi
{
    const hasil = [];

    for (let i = 1; i <= 5; i++) {
        if (i === 3) continue;
        hasil.push(i);
    }

    console.log(hasil);
    // Jawaban:
}

// Soal 8 break dengan % 5
{
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 5 === 0) break;
        total += i;
    }

    console.log(total);
    // Jawaban:
}

// Soal 9 continue dengan % 4
{
    let hitung = 0;

    for (let i = 1; i <= 12; i++) {
        if (i % 4 === 0) continue;
        hitung += i;
    }

    console.log(hitung);
    // Jawaban:
}
