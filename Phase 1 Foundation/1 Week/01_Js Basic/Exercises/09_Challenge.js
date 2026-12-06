//!BELAJAR KONSEP 1: for dasar

// Konsep soal 1 i dari 0 sampai 3
{
    for (let i = 0; i < 4; i++) {
        console.log(i);
    }
}

// Konsep soal 2 i dari 1 sampai 4. Bedanya dengan soal 1?
{
    for (let i = 1; i <= 4; i++) {
        console.log(i);
    }
}

//!BELAJAR KONSEP 2: while dan do...while

// Konsep soal 1 while dengan langkah -2
{
    let i3 = 5;

    while (i3 > 0) {
        console.log(i3);
        i3 -= 2;
    }
}

// Konsep soal 2 while yang kondisinya salah sejak awal
{
    let i4 = 10;
    let jalan = 0;

    while (i4 < 5) {
        jalan++;
        console.log("jalan");
    }
    console.log(jalan);
}

// Konsep soal 3 do...while yang kondisinya salah sejak awal
{
    let i5 = 10;
    let jalan = 0;

    do {
        jalan++;
        console.log("jalan");
    } while (i5 < 5);
    console.log(jalan);
}

//!BELAJAR KONSEP 3: break dan continue

// Konsep soal 1 continue di i = 2, break di i = 4
{
    for (let i = 0; i < 5; i++) {
        if (i === 2) continue;
        if (i === 4) break;
        console.log(i);
    }
}

// Konsep soal 2 nested 2 x 2
{
    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 2; j++) {
            console.log(i + "-" + j);
        }
    }
}

// Konsep soal 3 i dari 0 sampai 3 dengan <=
{
    for (let i = 0; i <= 3; i++) {
        console.log(i);
    }
}

// Konsep soal 4 nested dengan break di loop dalam
{
    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            if (j === 2) break;
            console.log("i=" + i + " j=" + j);
        }
    }
}

//!BELAJAR KONSEP 4: if di dalam loop

// Konsep soal 1 cetak yang genap saja
{
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}

// Konsep soal 2 cara lain cetak yang genap
{
    for (let i = 0; i < 10; i++) {
        if (i % 2 !== 0) continue;
        console.log(i);
    }
}

//!BELAJAR KONSEP 5: loop pada array

// Konsep soal 1 jumlahkan semua harga
{
    const daftarHarga = [50000, 75000, 120000];
    let totalHarga = 0;

    for (let i = 0; i < 3; i++) {
        totalHarga += daftarHarga[i];
    }

    console.log(totalHarga);
}

// Konsep soal 2 loop mundur, tiap nilai dikali 2
{
    for (let i = 3; i > 0; i--) {
        console.log(i * 2);
    }
}

//!BELAJAR KONSEP 6: akumulasi

// Konsep soal 1 jumlahkan 1 sampai 4
{
    let total = 0;

    for (let i = 1; i <= 4; i++) {
        total += i;
    }

    console.log(total);
}

// Konsep soal 2 nested dengan continue saat j === i
{
    let hitung = 0;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (j === i) continue;
            hitung++;
        }
    }

    console.log(hitung);
}
