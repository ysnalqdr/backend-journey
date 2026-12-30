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

//!BELAJAR KONSEP 6: closure

// Konsep soal 1 nama fungsi tanpa kurung adalah fungsinya sendiri.
// Apa jenis p6 dan berapa isi q6?
    function kaliDua6(angka6) {
        return angka6 * 2;
    }
    const p6 = kaliDua6;
    const q6 = kaliDua6(5);
    console.log(typeof p6);
    console.log(q6);

// Konsep soal 2 fungsi mengembalikan fungsi. Apa yang tercetak?
    function buatAngka6() {
        return function () {
            return 42;
        };
    }
    const ambil6 = buatAngka6();
    console.log(ambil6());

// Konsep soal 3 closure memegang variabel luar. Berapa tiga angkanya?
    function buatPenghitung6() {
        let hitung6 = 0;
        return function () {
            hitung6++;
            return hitung6;
        };
    }
    const tambah6 = buatPenghitung6();
    console.log(tambah6());
    console.log(tambah6());
    console.log(tambah6());

//!BELAJAR KONSEP 7: scope chain

// Konsep soal 1 kota7 di global dan provinsi7 di scope a7, dibaca dari b7
    const kota7 = "Makassar";

    function a7() {
        const provinsi7 = "Sulawesi Selatan";

        function b7() {
            console.log(kota7);
            console.log(provinsi7);
        }

        b7();
    }
    a7();

// Konsep soal 2 x7 di global dan x7 di a7b. Yang mana yang dipakai b7b?
    const x7 = 1;

    function a7b() {
        const x7 = 2;

        function b7b() {
            console.log(x7);
        }

        b7b();
    }
    a7b();

// Konsep soal 3 nama yang tidak ada di rantai. Apa yang tercetak?
    function a7c() {
        function b7c() {
            console.log(typeof rahasia7);
        }

        b7c();
    }
    a7c();

//!BELAJAR KONSEP 8: closure di dalam loop

// Konsep soal 1 var di dalam loop dengan setTimeout. Berapa tiga angkanya?
    for (var i8 = 1; i8 <= 3; i8++) {
        setTimeout(function () {
            console.log(i8);
        }, 100);
    }

// Konsep soal 2 let di dalam loop dengan setTimeout. Berapa tiga angkanya?
    for (let j8 = 1; j8 <= 3; j8++) {
        setTimeout(function () {
            console.log(j8);
        }, 100);
    }

// Konsep soal 3 var di dalam loop tanpa setTimeout. Berapa tiga angkanya?
    for (var k8 = 1; k8 <= 3; k8++) {
        console.log(k8);
    }

//!GERBANG: EASY

// Easy 1 satu blok berisi let pesanE1, lalu dicetak di dalam blok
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

// Easy 3 fungsi membaca variabel luar bernama kotaE3
    let kotaE3 = "Bandung";
    function tampilKotaE3() {
        console.log(kotaE3);
    }
    tampilKotaE3();

//!GERBANG: MEDIUM

// Medium 1 let di dalam fungsi membuat variabel baru, luar tidak berubah.
// Berapa dua angkanya?
    let totalM1 = 100;
    function ubahM1() {
        let totalM1 = 50;
        return totalM1;
    }
    console.log(ubahM1());
    console.log(totalM1);

// Medium 2 parameter menutupi variabel luar bernama sama. Berapa dua angkanya?
    let skorM2 = 10;
    function naikkanM2(skorM2) {
        return skorM2 + 5;
    }
    console.log(naikkanM2(100));
    console.log(skorM2);

// Medium 3 dua penghitung terpisah. Berapa tiga angkanya?
    function buatPenghitungM3() {
        let hitung = 0;
        return function () {
            hitung++;
            return hitung;
        };
    }
    const tambahA = buatPenghitungM3();
    const tambahB = buatPenghitungM3();
    console.log(tambahA());
    console.log(tambahA());
    console.log(tambahB());

//!GERBANG: HARD

// Hard 1 tulis fungsi yang mengubah variabel luar bernama hitunganH1.
// Setelah dipanggil 3 kali, hitunganH1 harus bernilai 3.
let hitunganH1 = 0;

function perhitunganh1 () {
    return function () {
        hitunganH1++;
        return hitunganH1
    }
}
const penambahan = perhitunganh1 ();
console.log(penambahan());
console.log(penambahan());
console.log(penambahan());

// Hard 2 tulis dua fungsi yang masing-masing punya variabel lokal
// bernama sama, lalu cetak hasil keduanya.
function kurang1 () {
    const pengurangan = 1;
    return pengurangan;
}
function kurang2 () {
    const pengurangan = 1;
    return pengurangan;
}
console.log(kurang1());
console.log(kurang2());

//!GERBANG: WRITE

// Write tulis fungsi buatAkun(nama) yang mengembalikan objek berisi
// nama dan status "aktif". Cetak hasilnya.
function buatAkun (nama) {
    const profil = {
        nama: nama,
        status: "aktif"
    };
    return profil;
};
console.log(buatAkun("yasin"));

//!GERBANG: VERIFY

// Verify kode ini jalan tanpa error, tapi hasilnya bukan angka yang masuk akal.
// Kode ini memakai daftar kosong sebagai pemicu.
function hitungRata(daftar) {
    if (daftar.length === 0) {
        return 0;
    }

    let total = 0;
    for (let i = 0; i < daftar.length; i++) {
        total += daftar[i];
    }

    return total / daftar.length;
}

console.log(hitungRata([10, 20, 30]));
console.log(hitungRata([]));
//
// Tugas:
// 1. Apa yang tercetak?
// 2. Baris mana yang salah?
// 3. Kenapa baris itu salah?
// Jawaban:
// 1. Sebelum diperbaiki tercetak NaN, karena total 0 dibagi daftar.length 0.
// 2. return total / daftar.length; tidak dijaga saat daftar kosong.
// 3. 0 / 0 menghasilkan NaN. Perbaikannya: periksa daftar.length === 0 di awal
//    dan kembalikan 0 sebelum pembagian.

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
// 1. Fungsi ini mengurangi saldo sebanyak jumlah yang ditarik, lalu
//    mengembalikan saldo terbaru. Saldo yang diubah adalah variabel luar.
// 2. 70.
// 3. Fungsi ini tidak memeriksa apakah saldo cukup. Setelah tarik(30), saldo 70;
//    kalau tarik(200) dipanggil, saldo jadi -130 dan saldo negatif tidak wajar.

// ============================================================
// GERBANG KONSEP 7-8
// ============================================================

//!GERBANG: EASY

// Easy 7-1 variabel luar dibaca dari fungsi dalam dua tingkat. Apa yang tercetak?
    const warnaE1 = "merah";

    function luarE1() {
        function dalamE1() {
            console.log(warnaE1);
        }

        dalamE1();
    }
    luarE1();

// Easy 7-2 nama sama di dua scope. Yang mana yang dipakai?
    const nilaiE2 = 10;

    function cekE2() {
        const nilaiE2 = 20;

        function bacaE2() {
            console.log(nilaiE2);
        }

        bacaE2();
    }
    cekE2();

//!GERBANG: MEDIUM

// Medium 7-1 tiga tingkat scope. Apa yang tercetak?
    const satuM1 = "A";

    function lapisM1() {
        const duaM1 = "B";

        function dalamM1() {
            const tigaM1 = "C";
            console.log(satuM1, duaM1, tigaM1);
        }

        dalamM1();
    }
    lapisM1();

// Medium 8-1 var di dalam loop dengan setTimeout. Berapa tiga angkanya?
    for (var iM2 = 1; iM2 <= 3; iM2++) {
        setTimeout(function () {
            console.log(iM2);
        }, 100);
    }

//!GERBANG: HARD

// Hard 7-1 shadowing di tengah rantai. Yang mana yang dipakai dalamH7?
    const xH7 = "global";

    function luarH7() {
        const xH7 = "luar";

        function tengahH7() {
            function dalamH7() {
                console.log(xH7);
            }
            dalamH7();
        }

        tengahH7();
    }

    luarH7();

// Hard 7-2 closure yang membaca dua tingkat di atas. Apa yang tercetak?
    function buatH7() {
        const pesanH7 = "halo";

        return function () {
            function dalamH7() {
                console.log(pesanH7);
            }
            dalamH7();
        };
    }

    const fH7 = buatH7();
    fH7();

// Hard 8-1 let di dalam loop dengan setTimeout. Berapa tiga angkanya?
    for (let iH1 = 1; iH1 <= 3; iH1++) {
        setTimeout(function () {
            console.log(iH1);
        }, 100);
    }

// Hard 8-2 fungsi di dalam loop memakai var. Berapa dua angkanya?
    const kaliH2 = [];

    for (var mH2 = 1; mH2 <= 2; mH2++) {
        kaliH2.push(function () {
            return mH2 * 10;
        });
    }
    console.log(kaliH2[0]());
    console.log(kaliH2[1]());

//!GERBANG: WRITE

// Write tulis fungsi yang mengembalikan fungsi.
// Fungsi yang dikembalikan menyebut variabel dari dua tingkat di atasnya.
// Cetak hasilnya.
    function buatPesanW7() {
        const pesanW7 = "dari luar";

        return function () {
            function dalamW7() {
                return pesanW7;
            }
            return dalamW7();
        };
    }
    const ambilW7 = buatPesanW7();
    console.log(ambilW7());

// Write tulis fungsi buatPenyimpan(nilai) yang mengembalikan fungsi.
// Fungsi yang dikembalikan menambah nilai itu dengan argumennya.
// Cetak hasilnya untuk nilai 10 dan argumen 5.
    function buatPenyimpan(nilai) {
        return function (tambah) {
            return nilai + tambah;
        };
    }
    const simpanW = buatPenyimpan(10);
    console.log(simpanW(5));

//!GERBANG: VERIFY

// Verify kode ini jalan tanpa error, tapi hasilnya bukan yang dimaksud.
// Maksudnya: tiga fungsi berbeda, masing-masing mencetak 1, 2, 3.
    const tigaFungsi = [];

    for (var iV = 1; iV <= 3; iV++) {
        tigaFungsi.push(function () {
            return iV;
        });
    }

    console.log(tigaFungsi[0]());
    console.log(tigaFungsi[1]());
    console.log(tigaFungsi[2]());
//
// Tugas:
// 1. Apa yang tercetak?
// 2. Kenapa bukan 1, 2, 3?
// 3. Satu kata kunci yang harus diganti supaya jadi 1, 2, 3?
// Jawaban:

//!GERBANG: EXPLAIN

// Explain tulis komentar review untuk kode ini
    function buatSalam(pembuka) {
        return function (nama) {
            return pembuka + ", " + nama;
        };
    }

    const salam = buatSalam("Halo");
    console.log(salam("Yasin"));
//
// Tugas:
// 1. Apa yang dilakukan fungsi ini?
// 2. Apa yang tercetak?
// 3. Satu hal yang membuatnya rapuh?
// Jawaban:
