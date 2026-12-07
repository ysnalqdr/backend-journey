//!BELAJAR KONSEP 1: scope itu apa

// Konsep soal 1 ada dua variabel bernama nilai1. Yang di luar blok berisi apa?
    let nilai1 = 7;
    {
        let nilai1 = 3;
    }
    console.log(nilai1);

// Konsep soal 2 tanpa let di dalam blok, nilai2 jadi berapa?
    let nilai2 = 7;
    {
        nilai2 = 3;
    }
    console.log(nilai2);

// Konsep soal 3 blok berisi let, lalu dibaca di luar. Apa yang tercetak?
    {
        let nilai3 = 3;
    }
    console.log(typeof nilai3);

//!BELAJAR KONSEP 2: var vs let

// Konsep soal 1 var di dalam blok kurawal. Berapa yang tercetak?
    {
        var varBlok = 5;
    }
    console.log(varBlok);

// Konsep soal 2 var di dalam fungsi, lalu dibaca di luar. Apa yang tercetak?
    function tesVar() {
        var varFungsi = 5;
    }
    tesVar();
    console.log(typeof varFungsi);

// Konsep soal 3 dua var dengan nama sama di satu ruang. namaVar berisi apa?
    var namaVar = "A";
    var namaVar = "B";
    console.log(namaVar);

//!BELAJAR KONSEP 3: baca dari dalam

// Konsep soal 1 fungsi membaca variabel luar saat dipanggil.
// Berapa baris, dan isinya apa?
    let kota3 = "Makassar";
    function alamat() {
        console.log("Kota: " + kota3);
    }
    alamat();
    kota3 = "Jakarta";
    alamat();

// Konsep soal 2 fungsi mengubah variabel luar. Berapa total3?
    let total3 = 0;
    function tambah(n) {
        total3 = total3 + n;
    }
    tambah(5);
    tambah(3);
    console.log(total3);

// Konsep soal 3 fungsi tidak menyentuh variabel luar. Berapa dua angkanya?
    let skor3 = 10;
    function naikkan(nilai) {
        return nilai + 5;
    }
    const hasil3 = naikkan(skor3);
    console.log(hasil3);
    console.log(skor3);

//!BELAJAR KONSEP 4: tidak bisa dari luar

// Konsep soal 1 return mengirim isi keluar, lemarinya hilang.
// a) hasilHitung berapa? b) typeof nilaiDalam apa?
    function hitung4() {
        const nilaiDalam = 10;
        return nilaiDalam;
    }
    const hasilHitung = hitung4();
    console.log(hasilHitung);
    console.log(typeof nilaiDalam);

// Konsep soal 2 parameter juga variabel lokal. Apa yang tercetak?
    function kali4(angka4) {
        return angka4 * 2;
    }
    kali4(5);
    console.log(typeof angka4);

// Konsep soal 3 dua fungsi, nama variabel sama. Berapa dua angkanya?
    function satu4() {
        let nilai4 = 100;
        return nilai4;
    }
    function dua4() {
        let nilai4 = 200;
        return nilai4;
    }
    console.log(satu4());
    console.log(dua4());

//!BELAJAR KONSEP 5: shadowing

// Konsep soal 1 dua variabel bernama total5, satu luar satu dalam fungsi.
// Berapa dua angkanya?
    let total5 = 100;
    function hitung5() {
        let total5 = 50;
        return total5;
    }
    console.log(hitung5());
    console.log(total5);

// Konsep soal 2 parameter menutupi variabel luar bernama sama.
// Berapa dua angkanya?
    let angka5 = 10;
    function tambahLima(angka5) {
        return angka5 + 5;
    }
    console.log(tambahLima(100));
    console.log(angka5);

// Konsep soal 3 tanpa let di dalam fungsi, memakai variabel luar.
// Berapa skor5?
    let skor5 = 10;
    function tambahSkor5() {
        skor5 = skor5 + 5;
    }
    tambahSkor5();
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
