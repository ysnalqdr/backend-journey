//!BELAJAR KONSEP 1: konversi string ke angka

// Soal 1 konversi harga
{
    const stokString = "250000";
    const stokNumber = Number(stokString);

    console.log(typeof stokString);
    console.log(typeof stokNumber);

    console.log(stokNumber + 150);
    console.log(stokString + 150);
    // Jawaban:
}

//!BELAJAR KONSEP 2: hitung total dengan pajak

// Soal 2 hitung total
{
    const hargaTiket = "250000";
    const jumlahBeli = 3;
    const hargaNumber = Number(hargaTiket);
    const subtotal = hargaNumber * jumlahBeli;
    const pajakPersen = 10;
    const pajak = subtotal * (pajakPersen / 100);
    const total = subtotal + pajak;

    console.log(`Total Harga Tiket: Rp. ${total}`);
    // Jawaban:
}

//!BELAJAR KONSEP 3: Number vs parseInt

// Soal 3 beda Number dan parseInt
{
    console.log(Number("250000abc"));
    console.log(parseInt("250000abc"));
    // Jawaban:
}

//!BELAJAR KONSEP 4: NaN

// Soal 4 cek NaN
{
    const gagal = Number("BukanAngka");

    console.log(gagal);
    console.log(Number.isNaN(gagal));
    console.log(typeof gagal);
    // Jawaban:
}

//!BELAJAR KONSEP 5: falsy dan truthy

// Soal 5 falsy
{
    console.log("0         :", Boolean(0));
    console.log('""        :', Boolean(""));
    console.log('" "       :', Boolean(" "));
    console.log("[]        :", Boolean([]));
    console.log("{}        :", Boolean({}));
    console.log('"false"   :', Boolean("false"));
    console.log("null      :", Boolean(null));
    console.log("undefined :", Boolean(undefined));
    // Jawaban:
}

//!BELAJAR KONSEP 6: jebakan operator +

// Soal 6 jebakan +
{
    const a = "5";
    const b = 3;

    console.log(a + b);
    console.log(Number(a) + b);
    // Jawaban:
}
