//!BELAJAR KONSEP 1: argumen masuk, satu nilai keluar

// E1 Soal 1 fungsi paling dasar
{
    function kali(a, b) {
        return a * b;
    }

    const hasil = kali(6, 7);

    console.log(hasil);
}

// E2 Soal 2 modulus di dalam fungsi
{
    function sisa(bagi, pembagi) {
        return bagi % pembagi;
    }

    const x = sisa(17, 5);

    console.log(x);
}

// E3 Soal 3 fungsi memanggil fungsi, dipanggil dua kali
{
    function dua(x) {
        return x * 2;
    }

    function empat(x) {
        return dua(dua(x));
    }

    const y = empat(3);

    console.log(y);
}

//!BELAJAR KONSEP 2: apa yang KELUAR dari fungsi

// M1 Soal 4 fungsi tanpa return
{
    function hitung(x) {
        const hasil = x * 3;
    }

    const a = hitung(4);

    console.log(a);
}

// M2 Soal 5 console.log di dalam fungsi
{
    function tampil(x) {
        console.log(x + 10);
    }

    const b = tampil(5);

    console.log(b);
}

// M3 Soal 6 parameter tidak diisi
{
    function sapa(nama) {
        return "Halo, " + nama;
    }

    const c = sapa();

    console.log(c);
}

//!BELAJAR KONSEP 3: return menghentikan fungsi, parameter itu lokal

// H1 Soal 7 return menghentikan fungsi
{
    function cek(n) {
        if (n > 10) {
            return "besar";
        }
        return "kecil";
        console.log("selesai");
    }

    const a = cek(15);
    const b = cek(5);

    console.log(a);
    console.log(b);
}

// H2 Soal 2 parameter dikira variabel global
{
function tambahLima(x) {
return x + 5;
}

const hasil = tambahLima(10);

console.log(hasil);
// Jawaban: console.log(x) di luar fungsi -> ReferenceError: x is not defined
// x hanya ada di dalam fungsi, bukan undefined
}

//!GERBANG: EASY

// Easy Soal 9 dua fungsi, satu memanggil yang lain
{
    function kuadrat(n) {
        return n * n;
    }

    function kuadratLaluTambah(n) {
        return kuadrat(n) + 1;
    }

    console.log(kuadratLaluTambah(4));
}

// Easy Soal 10 fungsi dengan tiga parameter
{
    function rata3(a, b, c) {
        return (a + b + c) / 3;
    }

    console.log(rata3(3, 6, 9));
}

//!GERBANG: MEDIUM

// Medium Soal 11 return di tengah, kode setelahnya tidak jalan
{
    function cekUmur(umur) {
        if (umur < 17) {
            return "belum boleh";
        }
        console.log("sudah boleh");
        return "selesai";
    }

    console.log(cekUmur(20));
    console.log(cekUmur(10));
}

// Medium Soal 12 fungsi mengubah parameter di dalam
{
    let angka = 10;

    function ubah(n) {
        n = n + 5;
        return n;
    }

    console.log(ubah(angka));
    console.log(angka);
}

//!GERBANG: HARD

// Hard Soal 13 fungsi yang memanggil dirinya sendiri
{
    function faktorial(n) {
        if (n <= 1) {
            return 1;
        }
        return n * faktorial(n - 1);
    }

    console.log(faktorial(5));
}

// Hard Soal 14 return tanpa nilai, lalu dipakai di perhitungan
{
    function kosong() {
        return;
    }

    console.log(kosong() + 1);
}

//!GERBANG: WRITE

// Write tulis fungsi hitungDiskon(harga, persen) yang mengembalikan harga
function hitungDiskon(harga, persen) {
const potongan = harga * persen / 100;
return harga - potongan;
}
console.log(hitungDiskon(100000, 10));
console.log(hitungDiskon(50000, 20));
console.log(hitungDiskon(75000, 0));
// setelah dipotong persen.
// hitungDiskon(100000, 10) = 90000. hitungDiskon(50000, 20) = 40000.
// hitungDiskon(75000, 0) = 75000.

//!GERBANG: VERIFY

// Verify AI menulis ini untuk "hitung harga setelah diskon".
function hitungDiskonSalah(harga, persen) {
const potongan = harga * 20 / 100;
return harga - potongan;
}
console.log(hitungDiskonSalah(50000, 10));
console.log(hitungDiskonSalah(50000, 50));
console.log(hitungDiskonSalah(50000, 0));
// Outputnya benar untuk persen = 20, tapi ada yang salah
//!GERBANG: EXPLAIN

// Explain tulis komentar review untuk kode ini
function hitungRata(nilai1, nilai2, nilai3) {
    const jumlah = nilai1 + nilai2 + nilai3;
    const rata = jumlah / 3;
    return rata;
}
//
// Tugas:
// 1. Apa yang dilakukan fungsi ini?
// 2. Berapa hasil hitungRata(10, 20, 30)?
// 3. Satu hal yang membuatnya rapuh?
//
// Tulis komentarmu di Working Skills/Review/05_Komentar Fungsi.md
// Fungsi ini menjumlahkan tiga nilai lalu membaginya dengan 3 untuk mendapat rata-rata, jadi `hitungRata(10, 20, 30)` menghasilkan **20**.
// Yang rapuh ada di `const rata = jumlah / 3;` — angka `3` ditulis mati, jadi kalau nanti rata-rata dihitung dari 4 atau 5 nilai, baris ini tetap membagi 3 dan hasilnya salah tanpa error.
