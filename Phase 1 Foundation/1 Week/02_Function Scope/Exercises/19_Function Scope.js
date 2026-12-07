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

// Easy 1 tulis satu blok berisi let pesanE1, lalu cetak pesanE1 di dalam blok
    {
        let pesanE1 = "halo";
        console.log(pesanE1);
    }

// Easy 2 variabel bernama angkaE2 di dua blok terpisah. Cetak keduanya.
    {
        let angkaE2 = 1;
        console.log(angkaE2);
    }
    {
        let angkaE2 = 2;
        console.log(angkaE2);
    }

// Easy 3 fungsi yang mencetak variabel luar bernama kotaE3
    let kotaE3 = "Bandung";
    function tampilKota() {
        console.log(kotaE3);
    }
    tampilKota();

//!GERBANG: MEDIUM

// Medium 1 kode ini mencetak 0, padahal seharusnya 50. Cari sebabnya.
    let totalM1 = 0;
    function tambahM1(n) {
        let totalM1 = n;
    }
    tambahM1(50);
    console.log(totalM1);

// Medium 2 kode ini mencetak Bandung, padahal seharusnya Jakarta.
// Cari sebabnya.
    let kotaM2 = "Bandung";
    function gantiKota() {
        let kotaM2 = "Jakarta";
    }
    gantiKota();
    console.log(kotaM2);

//!GERBANG: HARD

// Hard 1 tulis fungsi yang mengubah variabel luar bernama hitunganH1.
// Setelah dipanggil 3 kali, hitunganH1 harus bernilai 3.
    let hitunganH1 = 0;

// tulis kodemu di bawah ini



// Hard 2 tulis dua fungsi yang masing-masing punya variabel lokal
// bernama sama, lalu cetak hasil keduanya.

// tulis kodemu di bawah ini



//!GERBANG: WRITE

// Write tulis fungsi buatAkun(nama) yang mengembalikan objek berisi
// nama dan status "aktif". Cetak hasilnya.

// tulis kodemu di bawah ini



//!GERBANG: VERIFY

// Verify AI menulis ini untuk "jumlahkan semua harga di daftar".
// Kode ini jalan, tapi hasilnya bukan angka yang benar.
    function jumlahHargaSalah(daftar) {
        let total = 0;
        for (let i = 0; i <= daftar.length; i++) {
            total += daftar[i];
        }
        return total;
    }
    console.log(jumlahHargaSalah([10000, 20000]));
//
// Tugas:
// 1. Apa yang tercetak?
// 2. Baris mana yang salah?
// 3. Kenapa baris itu salah?
// Jawaban:

//!GERBANG: EXPLAIN

// Explain tulis komentar review untuk kode ini
    let saldo = 100;
    function tarik(jumlah) {
        saldo = saldo - jumlah;
        return saldo;
    }
    console.log(tarik(30));
//
// Tugas:
// 1. Apa yang dilakukan fungsi ini?
// 2. Berapa hasil tarik(30)?
// 3. Satu hal yang membuatnya rapuh?
// Jawaban:
