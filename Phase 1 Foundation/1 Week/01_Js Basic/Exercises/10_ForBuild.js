// 10_ForBuild.js — membangun ulang dasar for loop
// Ganti null dengan jawabanmu, LALU jalankan: node 10_ForBuild.js

let benar = 0;
let salah = 0;
let kosong = 0;

function periksa(label, jawab, kunci, satuan) {
    if (jawab === null || jawab === undefined) {
        console.log(label + ": belum dijawab");
        kosong++;
        return;
    }
    if (jawab === kunci) {
        benar++;
        console.log(label + ": benar, " + kunci + " " + (satuan || ""));
    } else {
        salah++;
        console.log(label + ": salah, jawabanmu " + jawab + ", seharusnya " + kunci);
    }
}

console.log("=== A. Bentuk perubahan ===");

// A1. i mulai 2, dikali 2 terus, selama masih di bawah 20. Berapa putaran?
{
    let hitung = 0;
    for (let i = 2; i < 20; i *= 2) {
        hitung++;
    }
    const jawab = null;
    periksa("A1", jawab, hitung, "putaran");
}

// A2. Sama, tapi mulai dari 5 dan batasnya 100. Berapa putaran?
{
    let hitung = 0;
    for (let i = 5; i < 100; i *= 2) {
        hitung++;
    }
    const jawab = null;
    periksa("A2", jawab, hitung, "putaran");
}

// A3. i mulai 10, dikurangi 3 terus, selama masih di atas 0.
{
    let hitung = 0;
    for (let i = 10; i > 0; i -= 3) {
        hitung++;
    }
    const jawab = null;
    periksa("A3", jawab, hitung, "putaran");
}

console.log("");
console.log("=== B. Batas dan jumlah putaran ===");

// B1. i dari 5 sampai 25, langkah 5. Berapa totalnya?
{
    let total = 0;
    for (let i = 5; i <= 25; i += 5) {
        total += i;
    }
    const jawab = null;
    periksa("B1", jawab, total, "total");
}

// B2. i dari 1 sampai 10, langkah 2. Berapa putaran?
{
    let hitung = 0;
    for (let i = 1; i <= 10; i += 2) {
        hitung++;
    }
    const jawab = null;
    periksa("B2", jawab, hitung, "putaran");
}

// B3. i mulai 10, syaratnya i < 5. Berapa totalnya?
{
    let total = 0;
    for (let i = 10; i < 5; i++) {
        total += i;
    }
    const jawab = null;
    periksa("B3", jawab, total, "total");
}

// B4. i dari 0 sampai 10, langkah 5. Berapa putaran?
{
    let hitung = 0;
    for (let i = 0; i <= 10; i += 5) {
        hitung++;
    }
    const jawab = null;
    periksa("B4", jawab, hitung, "putaran");
}

console.log("");
console.log("=== C. Akumulasi nilai ===");

// C1. i dari 3 turun ke 1, tiap putaran tambah i * i. Berapa totalnya?
{
    let total = 0;
    for (let i = 3; i >= 1; i--) {
        total += i * i;
    }
    const jawab = null;
    periksa("C1", jawab, total, "total");
}

// C2. i dari 1 sampai 4, tiap putaran tambah i * 100.
{
    let total = 0;
    for (let i = 1; i <= 4; i++) {
        total += i * 100;
    }
    const jawab = null;
    periksa("C2", jawab, total, "total");
}

// C3. i dari 2 sampai 8, langkah 2, tiap putaran tambah i * 10.
{
    let total = 0;
    for (let i = 2; i <= 8; i += 2) {
        total += i * 10;
    }
    const jawab = null;
    periksa("C3", jawab, total, "total");
}

console.log("");
console.log("benar : " + benar);
console.log("salah : " + salah);
console.log("kosong: " + kosong);
