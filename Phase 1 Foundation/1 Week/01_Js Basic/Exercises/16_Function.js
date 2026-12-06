//!BELAJAR KONSEP 1: argumen masuk, satu nilai keluar

// Soal 1 fungsi paling dasar
function kali(a, b) {
    return a * b;
}
console.log(kali(6, 7));

// Soal 2 modulus di dalam fungsi
function sisa(bagi, pembagi) {
    return bagi % pembagi;
}
console.log(sisa(17, 5));

// Soal 3 fungsi memanggil fungsi, dipanggil dua kali
function dua(x) {
    return x * 2;
}
function empat(x) {
    return dua(dua(x));
}
console.log(empat(3));

//!BELAJAR KONSEP 2: apa yang KELUAR dari fungsi

// Soal 4 fungsi tanpa return
function hitung(x) {
    const hasil = x * 3;
}
console.log(hitung(4));

// Soal 5 console.log di dalam fungsi
function tampil(x) {
    console.log(x + 10);
}
console.log(tampil(5));

// Soal 6 parameter tidak diisi
function sapa(nama) {
    return "Halo, " + nama;
}
console.log(sapa());

//!BELAJAR KONSEP 3: return menghentikan fungsi, parameter itu lokal

// Soal 7 return menghentikan fungsi
function cek(n) {
    if (n > 10) {
        return "besar";
    }
    return "kecil";
    console.log("selesai");
}
console.log(cek(15));
console.log(cek(5));

// Soal 8 parameter dikira variabel global
function tambahLima(x) {
    return x + 5;
}
console.log(tambahLima(10));
try {
    console.log(x);
} catch (e) {
    console.log(e.message);
}

//!GERBANG: EASY

// Soal 9 dua fungsi, satu memanggil yang lain. Berapa hasilnya?
function kuadrat(n) {
    return n * n;
}
function kuadratLaluTambah(n) {
    return kuadrat(n) + 1;
}
console.log(kuadratLaluTambah(4));

// Soal 10 fungsi dengan tiga parameter
function rata3(a, b, c) {
    return (a + b + c) / 3;
}
console.log(rata3(3, 6, 9));

//!GERBANG: MEDIUM

// Soal 11 return di tengah, kode setelahnya tidak jalan. Berapa yang tercetak?
function cekUmur(umur) {
    if (umur < 17) {
        return "belum boleh";
    }
    console.log("sudah boleh");
    return "selesai";
}
console.log(cekUmur(20));
console.log(cekUmur(10));

// Soal 12 fungsi mengubah parameter di dalam. Apakah nilai luar berubah?
let angka = 10;
function ubah(n) {
    n = n + 5;
    return n;
}
console.log(ubah(angka));
console.log(angka);

//!GERBANG: HARD

// Soal 13 fungsi yang memanggil dirinya sendiri
function faktorial(n) {
    if (n <= 1) {
        return 1;
    }
    return n * faktorial(n - 1);
}
console.log(faktorial(5));

// Soal 14 return tanpa nilai, lalu dipakai di perhitungan
function kosong() {
    return;
}
console.log(kosong() + 1);

//!GERBANG: WRITE

// Soal 15 tulis fungsi hitungDiskon(harga, persen) yang mengembalikan harga
// setelah dipotong persen.
// hitungDiskon(100000, 10) = 90000.
// hitungDiskon(50000, 20) = 40000.
// hitungDiskon(75000, 0) = 75000.

function hitungDiskon(harga, persen) {
    const potongan = harga * persen / 100;
    return harga - potongan;
}
console.log(hitungDiskon(100000, 10));
console.log(hitungDiskon(50000, 20));
console.log(hitungDiskon(75000, 0));

//!GERBANG: VERIFY

// Soal 16 AI menulis ini untuk "hitung harga setelah diskon".
// Panggil dengan persen 10, 50, dan 0. Apa yang salah?

function hitungDiskonSalah(harga, persen) {
    const potongan = harga * 20 / 100;
    return harga - potongan;
}
console.log(hitungDiskonSalah(50000, 10));
console.log(hitungDiskonSalah(50000, 50));
console.log(hitungDiskonSalah(50000, 0));

//!GERBANG: EXPLAIN

// Soal 17 tulis komentar review untuk kode ini
// function hitungRata(nilai1, nilai2, nilai3) {
//     const jumlah = nilai1 + nilai2 + nilai3;
//     const rata = jumlah / 3;
//     return rata;
// }
// Tulis komentarmu di Working Skills/Review/05_Komentar Fungsi.md
