//!BELAJAR KONSEP 1: titik dan kurung siku

// Konsep soal 1 titik dan kurung siku
{
    const orang = { nama: "Yasin", umur: 20, kota: "Makassar" };

    console.log(orang.nama);
    console.log(orang["umur"]);
}

// Konsep soal 2 object berisi array
{
    const siswa = { nama: "Budi", nilai: [80, 90, 75] };

    console.log(siswa.nilai[2]);
    console.log(siswa.nilai.length);
}

// Konsep soal 3 object di dalam object
{
    const hp = { merek: "Samsung", spek: { ram: 8, storage: 128 } };

    console.log(hp.spek.ram);
    console.log(hp.ram);
}

//!BELAJAR KONSEP 2: ubah, tambah, hapus

// Konsep soal 1 ubah dan tambah
{
    const buku = { judul: "Bumi", halaman: 600 };
    buku.penulis = "Pram";
    buku.halaman = 700;

    console.log(buku);
    console.log(Object.keys(buku).length);
}

// Konsep soal 2 koma hilang
{
    // Tidak dijalankan, ini SyntaxError.
    // const siswa = {
    //     nama: "Budi"
    //     umur: 20
    // };
}

// Konsep soal 3 salah ketik label
{
    const user = { nama: "Yasin", email: "yasin@mail.com" };
    const kontak = user.Email;

    console.log(kontak);
}

//!BELAJAR KONSEP 3: fungsi membaca, tidak mengubah

// Konsep soal 1 object berisi array berisi object
{
    const kelas = {
        mahasiswa: [
            { nama: "Budi", kota: "Jakarta" },
            { nama: "Ani", kota: "Bandung" },
        ],
    };

    console.log(kelas.mahasiswa[1].nama);
    console.log(kelas.mahasiswa.length);
    console.log(kelas.mahasiswa[0].kota);
}

// Konsep soal 2 fungsi membaca, tidak mengubah
{
    const produk = { nama: "Laptop", harga: 8000000, stok: 5 };

    function hitungTotal(p) {
        return p.harga * p.stok;
    }

    console.log(hitungTotal(produk));
    console.log(produk.stok);
}

//!GERBANG: EASY

// Easy 1 object dengan tiga label, ambil dua
{
    const film = { judul: "Interstellar", tahun: 2014, sutradara: "Nolan" };

    console.log(film.judul);
    console.log(film["sutradara"]);
}

// Easy 2 label tidak ada
{
    const mobil = { merek: "Honda", tahun: 2020 };

    console.log(mobil.warna);
}

//!GERBANG: MEDIUM

// Medium 1 kenapa ini mencetak undefined?
{
    const siswa = { budi: 80, ani: 90, cici: 75 };
    let total = 0;

    for (let nama in siswa) {
        total += siswa.nama;
    }

    console.log(total);
}

// Medium 2 object di dalam array, loop dan jumlahkan
{
    const nilai = [
        { nama: "Budi", nilai: 80 },
        { nama: "Ani", nilai: 90 },
    ];
    let total = 0;

    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i].nilai;
    }

    console.log(total);
}

//!GERBANG: HARD

// Hard 1 hapus label, lalu hitung jumlah label
{
    const orang = { nama: "Yasin", umur: 21, kota: "Makassar" };
    delete orang.kota;

    console.log(orang);
    console.log(Object.keys(orang).length);
}

// Hard 2 bandingkan dua object
{
    const a = { nilai: 10 };
    const b = { nilai: 10 };

    console.log(a === b);
    console.log(a.nilai === b.nilai);
}

//!GERBANG: WRITE

// Write tulis fungsi infoBuku(buku) yang mengembalikan "judul (tahun)"
function infoBuku(buku) {
    if (buku.tahun === undefined) {
        return buku.judul + " (tahun tidak diketahui)";
    }
    return buku.judul + " (" + buku.tahun + ")";
}
console.log(infoBuku({ judul: "Bumi", tahun: 1980 }));
console.log(infoBuku({ judul: "Pulang" }));
// Kalau tahun tidak ada, kembalikan "judul (tahun tidak diketahui)".

//!GERBANG: VERIFY

// Verify 1 AI menulis ini untuk "sapa user dengan nama depannya".
const user = { namaDepan: "Yasin", namaBelakang: "Al Qadri" };
const nama = user.NamaDepan;
console.log("Halo, " + nama);
// Berapa yang tercetak, dan kenapa?

// Verify 2 AI menulis ini untuk "jumlahkan semua nilai siswa".
const siswa = { budi: 80, ani: 90, cici: 75 };
let totalSiswa = 0;
for (let nama in siswa) {
    totalSiswa += siswa.nama;
}
console.log(totalSiswa);
// Berapa yang tercetak, dan kenapa?

//!GERBANG: EXPLAIN

// Explain tulis komentar review untuk kode ini
const pesanan = { barang: "Laptop", harga: 8000000, jumlah: 2 };
let total = pesanan.harga * pesanan.jumlah;
if (pesanan.diskon) {
    total = total - pesanan.diskon;
}
//
// Tugas:
// 1. Berapa totalnya?
// 2. Apa yang terjadi kalau diskon berisi 10?
// 3. Kenapa hasilnya salah padahal tidak error?
//
// Kode ini mengalikan `harga` dengan `jumlah` untuk mendapat total, lalu memeriksa apakah ada `diskon`.
// Untuk data ini hasilnya **16000000**.
// Yang rapuh: `diskon` dipakai sebagai **angka rupiah** langsung, bukan sebagai **persen**.
// Kalau `diskon: 10` berarti 10%, kodenya memotong **Rp10**, bukan Rp1.600.000.
// Tidak ada error, cuma hasilnya salah.
