//!BELAJAR KONSEP 1: scope itu apa

// Konsep soal 1 ada dua variabel bernama nilai. Yang di luar blok berisi apa?
    let nilai = 7;
    {
        let nilai = 3;
    }
    console.log(nilai);

// Konsep soal 2 tanpa let di dalam blok, nilai jadi berapa?
    let nilai2 = 7;
    {
        nilai2 = 3;
    }
    console.log(nilai2);

// Konsep soal 3 blok berisi let, lalu dibaca di luar. Apa yang terjadi?
    let nilai3 = 3;
    console.log(nilai3);

//!BELAJAR KONSEP 2: var vs let

// Konsep soal 1 var di dalam blok kurawal. Berapa yang tercetak?
    {
        var a = 5;
    }
    console.log(a);

// Konsep soal 2 var di dalam fungsi, dibaca di luar. Apa yang terjadi?
// function tes() {
//     var a = 5;
// }
// tes();
// console.log(a);

// Konsep soal 3 dua var dengan nama sama di satu ruang. nama berisi apa?
    var nama = "A";
    var nama = "B";
    console.log(nama);

//!BELAJAR KONSEP 3: baca dari dalam

// Konsep soal 1 fungsi membaca variabel luar saat dipanggil.
// Berapa baris, isinya apa?
    let kota = "Makassar";
    function alamat() {
        console.log("Kota: " + kota);
    }
    alamat();
    kota = "Jakarta";
    alamat();

// Konsep soal 2 fungsi mengubah variabel luar. Berapa totalnya?
    let total = 0;
    function tambah(n) {
        total = total + n;
    }
    tambah(5);
    tambah(3);
    console.log(total);

// Konsep soal 3 fungsi tidak menyentuh variabel luar. Berapa dua angkanya?
    let skor = 10;
    function naikkan(nilai) {
        return nilai + 5;
    }
    const hasil = naikkan(skor);
    console.log(hasil);
    console.log(skor);

//!BELAJAR KONSEP 4: tidak bisa dari luar

// Konsep soal 1 return mengirim isi keluar, tapi lemarinya hilang.
// a) console.log(hasilHitung) mencetak apa?
// b) console.log(nilai) mencetak apa?
    function hitung() {
        const nilai = 10;
        return nilai;
    }
    const hasilHitung = hitung();
    console.log(hasilHitung);
    // console.log(nilai);

// Konsep soal 2 parameter juga variabel lokal. Apa yang terjadi?
// function kali(angka) {
//     return angka * 2;
// }
// kali(5);
// console.log(angka);

// Konsep soal 3 dua fungsi, nama variabel sama. Berapa dua angkanya?
    function satu() {
        let nilai = 100;
        return nilai;
    }
    function dua() {
        let nilai = 200;
        return nilai;
    }
    console.log(satu());
    console.log(dua());

//!BELAJAR KONSEP 5: shadowing dan TDZ

// Konsep soal 1 dua variabel bernama total, satu luar satu dalam fungsi.
// Berapa dua angkanya?
    let total5 = 100;
    function hitung5() {
        let total5 = 50;
        return total5;
    }
    console.log(hitung5());
    console.log(total5);

// Konsep soal 2 total dibaca sebelum let total. Apa yang terjadi?
// let total6 = 100;
// function hitung6() {
//     console.log(total6);
//     let total6 = 50;
// }
// hitung6();

// Konsep soal 3 tanpa let di dalam fungsi, memakai variabel luar.
// Berapa skornya?
    let skor5 = 10;
    function tambahSkor() {
        skor5 = skor5 + 5;
    }
    tambahSkor();
    console.log(skor5);

//!GERBANG: EASY

// BELUM DIISI — lanjut malam ini.

//!GERBANG: MEDIUM

// BELUM DIISI — lanjut malam ini.

//!GERBANG: HARD

// BELUM DIISI — lanjut malam ini.

//!GERBANG: WRITE

// BELUM DIISI — lanjut malam ini.

//!GERBANG: VERIFY

// BELUM DIISI — lanjut malam ini.

//!GERBANG: EXPLAIN

// BELUM DIISI — lanjut malam ini.
