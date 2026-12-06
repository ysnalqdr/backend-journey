// Dibuat 2026-11-12. Soal dan jawaban, dijalankan untuk memeriksa sendiri.
// Jawaban salah tidak dihapus, dikoreksi di bawahnya.

//   7 % 3    -> 7 - 3 = 4 ; 4 - 3 = 1 ; 1 sudah lebih kecil dari 3 -> sisa 1
//   9 % 3    -> 9 - 3 = 6 ; 6 - 3 = 3 ; 3 - 3 = 0              -> sisa 0
//   10 % 3   -> 10 - 3 = 7 ; 7 - 3 = 4 ; 4 - 3 = 1             -> sisa 1
//   i % 2 === 0  -> genap
//   i % 2 === 1  -> ganjil
//   i % 3 === 0  -> kelipatan 3

console.log("7 % 3  =", 7 % 3);
console.log("9 % 3  =", 9 % 3);
console.log("10 % 3 =", 10 % 3);

// Soal 1 berapa nilai total
{
    let total = 0;

    for (let i = 1; i <= 6; i++) {
        if (i === 4) break;
        total += i;
    }

    console.log(total);
}

// Soal 2 berapa nilai total
{
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        if (i === 3) continue;
        total += i;
    }

    console.log(total);
}

// Soal 3 apa isi array hasil
{
    const hasil = [];

    for (let i = 1; i <= 6; i++) {
        if (i % 2 === 0) continue;
        hasil.push(i);
    }

    console.log(hasil);
}

// Soal 4 berapa nilai total. Ini yang salah, diulang di akhir sesi
{
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 3 === 0) break;
        total += i;
    }

    console.log(total);
}

// Soal 5 berapa nilai hitung
{
    let hitung = 0;

    for (let i = 1; i <= 8; i++) {
        if (i % 2 === 1) continue;
        hitung += i;
    }

    console.log(hitung);
}

// Soal 6 apa isi array out. Dua if dalam satu loop
{
    const out = [];

    for (let i = 1; i <= 6; i++) {
        if (i === 2) continue;
        if (i === 5) break;
        out.push(i);
    }

    console.log(out);
}

// Soal 7 soal pendek setelah koreksi
{
    const hasil = [];

    for (let i = 1; i <= 5; i++) {
        if (i === 3) continue;
        hasil.push(i);
    }

    console.log(hasil);
}

// Soal 8 break dengan % 5
{
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 5 === 0) break;
        total += i;
    }

    console.log(total);
}

// Soal 9 continue dengan % 3. Ini yang salah
{
    let total = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 3 === 0) continue;
        total += i;
    }

    console.log(total);
}

{
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        total += i * 2;
    }

    console.log(total);
}

{
    let hitung = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 4; j++) {
            hitung++;
        }
    }

    console.log(hitung);
}

{
    const daftar = [];

    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 3; j++) {
            daftar.push(i + "-" + j);
        }
    }

    console.log(daftar);
}

{
    let total = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= i; j++) {
            total += j;
        }
    }

    console.log(total);
}
