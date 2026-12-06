//!BELAJAR KONSEP 1: bentuk perubahan

// Konsep soal 1 i mulai 2, dikali 2 terus, selama masih di bawah 20
{
    let hitung = 0;
    for (let i = 2; i < 20; i *= 2) {
        hitung++;
    }
    console.log(hitung);
}

// Konsep soal 2 sama, tapi mulai dari 5 dan batasnya 100
{
    let hitung = 0;
    for (let i = 5; i < 100; i *= 2) {
        hitung++;
    }
    console.log(hitung);
}

// Konsep soal 3 i mulai 10, dikurangi 3 terus, selama masih di atas 0
{
    let hitung = 0;
    for (let i = 10; i > 0; i -= 3) {
        hitung++;
    }
    console.log(hitung);
}

//!BELAJAR KONSEP 2: batas dan jumlah putaran

// Konsep soal 1 i dari 5 sampai 25, langkah 5
{
    let total = 0;
    for (let i = 5; i <= 25; i += 5) {
        total += i;
    }
    console.log(total);
}

// Konsep soal 2 i dari 1 sampai 10, langkah 2
{
    let hitung = 0;
    for (let i = 1; i <= 10; i += 2) {
        hitung++;
    }
    console.log(hitung);
}

// Konsep soal 3 i mulai 10, syaratnya i < 5
{
    let total = 0;
    for (let i = 10; i < 5; i++) {
        total += i;
    }
    console.log(total);
}

// Konsep soal 4 i dari 0 sampai 10, langkah 5
{
    let hitung = 0;
    for (let i = 0; i <= 10; i += 5) {
        hitung++;
    }
    console.log(hitung);
}

//!BELAJAR KONSEP 3: akumulasi nilai

// Konsep soal 1 i dari 3 turun ke 1, tiap putaran tambah i * i
{
    let total = 0;
    for (let i = 3; i >= 1; i--) {
        total += i * i;
    }
    console.log(total);
}

// Konsep soal 2 i dari 1 sampai 4, tiap putaran tambah i * 100
{
    let total = 0;
    for (let i = 1; i <= 4; i++) {
        total += i * 100;
    }
    console.log(total);
}

// Konsep soal 3 i dari 2 sampai 8, langkah 2, tiap putaran tambah i * 10
{
    let total = 0;
    for (let i = 2; i <= 8; i += 2) {
        total += i * 10;
    }
    console.log(total);
}
