// Dikerjakan 2026-11-25.
//
// Cara pakai: isi `jawab` untuk tiap soal, lalu jalankan.

//!GERBANG: EASY
console.log("Dua argumen masuk, satu nilai keluar.");

// Soal 1 fungsi paling dasar
{
    function kali(a, b) {
        return a * b;
    }

    const hasil = kali(6, 7);

    console.log(hasil);
}

// Soal 2 modulus di dalam fungsi
{
    function sisa(bagi, pembagi) {
        return bagi % pembagi;
    }

    const x = sisa(17, 5);

    console.log(x);
}

// Soal 3 fungsi memanggil fungsi, dipanggil dua kali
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

//!GERBANG: MEDIUM
console.log("Apa yang KELUAR dari fungsi, bukan apa yang dihitung.");

// Soal 4 fungsi tanpa return
{
    function hitung(x) {
        const hasil = x * 3;
    }

    const a = hitung(4);

    console.log(a === undefined ? "undefined" : a);
}

// Soal 5 console.log di dalam fungsi
{
    function tampil(x) {
        console.log(x + 10);
    }

    const b = tampil(5);

    console.log(b === undefined ? "undefined" : b);
}

// Soal 6 parameter tidak diisi
{
    function sapa(nama) {
        return "Halo, " + nama;
    }

    const c = sapa();

    console.log(c);
}

//!GERBANG: HARD
console.log("return menghentikan fungsi, dan parameter itu lokal.");

// Soal 7 return menghentikan fungsi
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
    console.log("H1c: 'selesai' tidak pernah tercetak, karena ada setelah return");
}

// Soal 8 parameter dikira variabel global
{
    function tambahLima(x) {
        return x + 5;
    }

    const hasil = tambahLima(10);

    console.log(hasil);
    console.log("H2b: console.log(x) di luar fungsi -> ReferenceError: x is not defined");
    console.log("     x hanya ada di dalam fungsi, bukan undefined");
}

//!GERBANG: WRITE

// Soal 9 tulis fungsi hitungDiskon(harga, persen) yang mengembalikan harga
// setelah dipotong persen.
// hitungDiskon(100000, 10) = 90000. hitungDiskon(50000, 20) = 40000.
// hitungDiskon(75000, 0) = 75000.

function hitungDiskon(harga, persen) {
    const potongan = harga * persen / 100;
    return harga - potongan;
}
console.log(hitungDiskon(100000, 10));
console.log(hitungDiskon(50000, 20));
console.log(hitungDiskon(75000, 0));

//!GERBANG: VERIFY

// Soal 10 AI menulis ini untuk "hitung harga setelah diskon".
// Outputnya benar untuk persen = 20. Tapi ada yang salah.
// Panggil dengan persen 10, 50, dan 0. Apa yang terjadi?

function hitungDiskonSalah(harga, persen) {
    const potongan = harga * 20 / 100;
    return harga - potongan;
}
console.log(hitungDiskonSalah(50000, 10));
console.log(hitungDiskonSalah(50000, 50));
console.log(hitungDiskonSalah(50000, 0));

//!GERBANG: EXPLAIN
console.log("Kode ini BENAR, tapi tetap harus dikomentari.");

// Soal 9 tulis komentar review untuk kode ini
//   function hitungRata(nilai1, nilai2, nilai3) {
//       const jumlah = nilai1 + nilai2 + nilai3;
//       const rata = jumlah / 3;
//       return rata;
//   }
//   2. Berapa hasilnya untuk hitungRata(10, 20, 30)

{
    function hitungRata(nilai1, nilai2, nilai3) {
        const jumlah = nilai1 + nilai2 + nilai3;
        const rata = jumlah / 3;
        return rata;
    }

    console.log("E1 hitungRata(10, 20, 30) =", hitungRata(10, 20, 30));
    console.log("E1 rapuh di: const rata = jumlah / 3;");
    console.log("   angka 3 ditulis mati. Kalau nilai jadi 4, baris ini tetap membagi 3.");
}

console.log("E1: tulis komentarmu di Working Skills/Review/05_Komentar Fungsi.md");
