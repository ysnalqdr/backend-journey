//!BELAJAR KONSEP 1: modulus

console.log("7 % 3  =", 7 % 3);
console.log("9 % 3  =", 9 % 3);
console.log("10 % 3 =", 10 % 3);

//!BELAJAR KONSEP 2: break dan continue

// Konsep soal 1 berapa nilai total
{
    let total = 0;

    for (let i = 1; i <= 6; i++) {
        if (i === 4) break;
        total += i;
    }

    console.log(total);
}

// Konsep soal 2 berapa nilai total
{
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        if (i === 3) continue;
        total += i;
    }

    console.log(total);
}

// Konsep soal 3 apa isi array hasil
{
    const hasil = [];

    for (let i = 1; i <= 6; i++) {
        if (i % 2 === 0) continue;
        hasil.push(i);
    }

    console.log(hasil);
}

//!BELAJAR KONSEP 3: break dengan modulus

// Konsep soal 1 berapa nilai total. Ini yang salah, diulang di akhir sesi
{
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 3 === 0) break;
        total += i;
    }

    console.log(total);
}

// Konsep soal 2 berapa nilai hitung
{
    let hitung = 0;

    for (let i = 1; i <= 8; i++) {
        if (i % 2 === 1) continue;
        hitung += i;
    }

    console.log(hitung);
}

//!BELAJAR KONSEP 4: dua syarat dalam satu loop

// Konsep soal 1 apa isi array out. Dua if dalam satu loop
{
    const out = [];

    for (let i = 1; i <= 6; i++) {
        if (i === 2) continue;
        if (i === 5) break;
        out.push(i);
    }

    console.log(out);
}

// Konsep soal 2 soal pendek setelah koreksi
{
    const hasil = [];

    for (let i = 1; i <= 5; i++) {
        if (i === 3) continue;
        hasil.push(i);
    }

    console.log(hasil);
}

// Konsep soal 3 break dengan % 5
{
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 5 === 0) break;
        total += i;
    }

    console.log(total);
}

// Konsep soal 4 continue dengan % 4
{
    let hitung = 0;

    for (let i = 1; i <= 12; i++) {
        if (i % 4 === 0) continue;
        hitung += i;
    }

    console.log(hitung);
}
