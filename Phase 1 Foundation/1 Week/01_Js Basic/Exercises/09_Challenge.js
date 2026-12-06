//!BELAJAR KONSEP 1: for dasar

// Soal 1 i dari 0 sampai 3
{
    for (let i = 0; i < 4; i++) {
        console.log(i);
    }
    // Jawaban:
}

// Soal 2 i dari 1 sampai 4. Bedanya dengan soal 1?
{
    for (let i = 1; i <= 4; i++) {
        console.log(i);
    }
    // Jawaban:
}

//!BELAJAR KONSEP 2: while dan do...while

// Soal 3 while dengan langkah -2
{
    let i3 = 5;

    while (i3 > 0) {
        console.log(i3);
        i3 -= 2;
    }
    // Jawaban:
}

// Soal 4 while yang kondisinya salah sejak awal
{
    let i4 = 10;
    let jalan = 0;

    while (i4 < 5) {
        jalan++;
        console.log("jalan");
    }
    console.log(jalan);
    // Jawaban:
}

// Soal 5 do...while yang kondisinya salah sejak awal
{
    let i5 = 10;
    let jalan = 0;

    do {
        jalan++;
        console.log("jalan");
    } while (i5 < 5);
    console.log(jalan);
    // Jawaban:
}

//!BELAJAR KONSEP 3: break dan continue

// Soal 6 continue di i = 2, break di i = 4
{
    for (let i = 0; i < 5; i++) {
        if (i === 2) continue;
        if (i === 4) break;
        console.log(i);
    }
    // Jawaban:
}

// Soal 7 nested 2 x 2
{
    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 2; j++) {
            console.log(i + "-" + j);
        }
    }
    // Jawaban:
}

// Soal 8 i dari 0 sampai 3 dengan <=
{
    for (let i = 0; i <= 3; i++) {
        console.log(i);
    }
    // Jawaban:
}

// Soal 9 nested dengan break di loop dalam
{
    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            if (j === 2) break;
            console.log("i=" + i + " j=" + j);
        }
    }
    // Jawaban:
}

//!BELAJAR KONSEP 4: if di dalam loop

// Soal 10 cetak yang genap saja
{
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
    // Jawaban:
}

// Soal 11 cara lain cetak yang genap
{
    for (let i = 0; i < 10; i++) {
        if (i % 2 !== 0) continue;
        console.log(i);
    }
    // Jawaban:
}

//!BELAJAR KONSEP 5: loop pada array

// Soal 12 jumlahkan semua harga
{
    const daftarHarga = [50000, 75000, 120000];
    let totalHarga = 0;

    for (let i = 0; i < 3; i++) {
        totalHarga += daftarHarga[i];
    }

    console.log(totalHarga);
    // Jawaban:
}

// Soal 13 loop mundur, tiap nilai dikali 2
{
    for (let i = 3; i > 0; i--) {
        console.log(i * 2);
    }
    // Jawaban:
}

//!BELAJAR KONSEP 6: akumulasi

// Soal 14 jumlahkan 1 sampai 4
{
    let total = 0;

    for (let i = 1; i <= 4; i++) {
        total += i;
    }

    console.log(total);
    // Jawaban:
}

// Soal 15 nested dengan continue saat j === i
{
    let hitung = 0;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (j === i) continue;
            hitung++;
        }
    }

    console.log(hitung);
    // Jawaban:
}
