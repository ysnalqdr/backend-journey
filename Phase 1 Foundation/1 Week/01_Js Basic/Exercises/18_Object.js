//!BELAJAR KONSEP 1: titik dan kurung siku

// E1 Soal 1 titik dan kurung siku
{
    const orang = { nama: "Yasin", umur: 20, kota: "Makassar" };

    console.log(orang.nama);
    console.log(orang["umur"]);
    // Jawaban:
}

// E2 Soal 2 object berisi array
{
    const siswa = { nama: "Budi", nilai: [80, 90, 75] };

    console.log(siswa.nilai[2]);
    console.log(siswa.nilai.length);
    // Jawaban:
}

// E3 Soal 3 object di dalam object
{
    const hp = { merek: "Samsung", spek: { ram: 8, storage: 128 } };

    console.log(hp.spek.ram);
    console.log(hp.ram);
    // Jawaban:
}

//!BELAJAR KONSEP 2: ubah, tambah, hapus

// M1 Soal 4 ubah dan tambah
{
    const buku = { judul: "Bumi", halaman: 600 };
    buku.penulis = "Pram";
    buku.halaman = 700;

    console.log(buku);
    console.log(Object.keys(buku).length);
    // Jawaban:
}

// M2 Soal 5 koma hilang
{
    // Tidak dijalankan, ini SyntaxError.
    // const siswa = {
    //     nama: "Budi"
    //     umur: 20
    // };
    // Jawaban:
}

// M3 Soal 6 salah ketik label
{
    const user = { nama: "Yasin", email: "yasin@mail.com" };
    const kontak = user.Email;

    console.log(kontak);
    // Jawaban:
}

//!BELAJAR KONSEP 3: fungsi membaca, tidak mengubah

// H1 Soal 7 object berisi array berisi object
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
    // Jawaban:
}

// H2 Soal 8 fungsi membaca, tidak mengubah
{
    const produk = { nama: "Laptop", harga: 8000000, stok: 5 };

    function hitungTotal(p) {
        return p.harga * p.stok;
    }

    console.log(hitungTotal(produk));
    console.log(produk.stok);
    // Jawaban:
}

//!GERBANG: EASY

// Easy Soal 9 object dengan tiga label, ambil dua
{
    const film = { judul: "Interstellar", tahun: 2014, sutradara: "Nolan" };

    console.log(film.judul);
    console.log(film["sutradara"]);
    // Jawaban:
}

// Easy Soal 10 label tidak ada
{
    const mobil = { merek: "Honda", tahun: 2020 };

    console.log(mobil.warna);
    // Jawaban:
}

//!GERBANG: MEDIUM

// Medium Soal 11 kenapa ini mencetak undefined?
{
    const siswa = { budi: 80, ani: 90, cici: 75 };
    let total = 0;

    for (let nama in siswa) {
        total += siswa.nama;
    }

    console.log(total);
    // Jawaban:
}

// Medium Soal 12 object di dalam array, loop dan jumlahkan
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
    // Jawaban:
}

//!GERBANG: HARD

// Hard Soal 13 hapus label, lalu hitung jumlah label
{
    const orang = { nama: "Yasin", umur: 21, kota: "Makassar" };
    delete orang.kota;

    console.log(orang);
    console.log(Object.keys(orang).length);
    // Jawaban:
}

// Hard Soal 14 bandingkan dua object
{
    const a = { nilai: 10 };
    const b = { nilai: 10 };

    console.log(a === b);
    console.log(a.nilai === b.nilai);
    // Jawaban:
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
// Jawaban:

//!GERBANG: VERIFY

// Verify AI menulis ini untuk "sapa user dengan nama depannya".
const user = { namaDepan: "Yasin", namaBelakang: "Al Qadri" };
const nama = user.NamaDepan;
console.log("Halo, " + nama);
// Berapa yang tercetak, dan kenapa?
// Jawaban:

//!GERBANG: EXPLAIN

// Explain tulis komentar review untuk kode ini
// const pesanan = { barang: "Laptop", harga: 8000000, jumlah: 2 };
// let total = pesanan.harga * pesanan.jumlah;
// if (pesanan.diskon) {
//     total = total - pesanan.diskon;
// }
// console.log(total);
// Tulis komentarmu di Working Skills/Review/07_Komentar Object.md
// Jawaban:
