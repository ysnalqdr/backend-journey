// Dikerjakan 2026-12-01.
//
// Cara pakai: isi `jawab` untuk tiap soal, lalu jalankan.

//!GERBANG: EASY

// Soal 1 titik dan kurung siku
{
    const orang = { nama: "Yasin", umur: 20, kota: "Makassar" };

    console.log(orang.nama);
    console.log(orang["umur"]);
}

// Soal 2 object berisi array
{
    const siswa = { nama: "Budi", nilai: [80, 90, 75] };

    console.log(siswa.nilai[2]);
    console.log(siswa.nilai.length);
}

// Soal 3 object di dalam object
{
    const hp = { merek: "Samsung", spek: { ram: 8, storage: 128 } };

    console.log(hp.spek.ram);
    console.log(hp.ram === undefined ? "undefined" : hp.ram);
}

// Soal 4 ubah dan tambah
{
    const buku = { judul: "Bumi", halaman: 535 };
    buku.halaman = 600;
    buku.penulis = "Pram";

    console.log(buku);
    console.log(Object.keys(buku).length);
}

//!GERBANG: MEDIUM

// Soal 5 koma hilang
//   const siswa = { nama: "Budi" umur: 19 };
{
}

// Soal 6 salah ketik label
{
    const user = { nama: "Yasin", email: "yasin@mail.com" };
    const kontak = user.emali;
    const teks = "Kirim ke: " + kontak;

    console.log(teks);
    console.log(user.email);
}

// Soal 7 fungsi membaca, tidak mengubah
{
    const produk = { nama: "Laptop", harga: 8000000, stok: 5 };
    function hitungTotal(jumlah) {
        return produk.harga * jumlah;
    }

    console.log(hitungTotal(2));
    console.log(produk.stok - 2);
    console.log(produk.stok);
}

//!GERBANG: HARD

// Soal 8 object berisi array berisi object
{
    const kelas = {
        nama: "Informatika",
        mahasiswa: [
            { nama: "Budi", umur: 19 },
            { nama: "Ani", umur: 20 },
            { nama: "Cici", umur: 18 },
        ],
    };

    let total = 0;
    for (let i = 0; i < kelas.mahasiswa.length; i++) {
        total += kelas.mahasiswa[i].umur;
    }

    console.log(total);
    console.log(kelas.mahasiswa.length);
}

// Soal 9 loop pada object, hitung manual
{
    const nilai = { matematika: 90, fisika: 85, kimia: 78 };

    let total = 0;
    let jumlahMapel = 0;

    for (let mapel in nilai) {
        total += nilai[mapel];
        jumlahMapel++;
    }

    const rata = total / jumlahMapel;

    console.log(total);
    console.log(jumlahMapel);
    console.log(rata);
    const h2d = nilai.length === undefined ? "undefined" : nilai.length;
    console.log(h2d);
}

//!GERBANG: WRITE

// Soal 10 tulis fungsi infoBuku(buku) yang mengembalikan "judul (tahun)".
// Kalau tahun tidak ada, kembalikan "judul (tahun tidak diketahui)".

function infoBuku(buku) {
    if (buku.tahun === undefined) {
        return buku.judul + " (tahun tidak diketahui)";
    }
    return buku.judul + " (" + buku.tahun + ")";
}
console.log(infoBuku({ judul: "Bumi", tahun: 1980 }));
console.log(infoBuku({ judul: "Pulang" }));
console.log(infoBuku({ judul: "JS", tahun: 1920 }));

//!GERBANG: VERIFY

// Soal 11 AI menulis ini untuk "sapa user dengan nama depannya".
// Berapa yang tercetak, dan kenapa?

const user = { namaDepan: "Yasin", namaBelakang: "Al Qadri" };
const nama = user.NamaDepan;
console.log("Halo, " + nama);

// Soal 12 AI menulis ini untuk "jumlahkan semua nilai siswa".
// Berapa yang tercetak, dan kenapa?

const siswa = { budi: 80, ani: 90, cici: 75 };
let totalSiswa = 0;
for (let nama in siswa) {
    totalSiswa += siswa.nama;
}
console.log(totalSiswa);

//!GERBANG: EXPLAIN
console.log("Kode ini BENAR. Tulis komentar review.");

// Soal 13 tulis komentar review untuk kode ini
//   const pesanan = { barang: "Laptop", harga: 8000000, jumlah: 2 };
//   let total = pesanan.harga * pesanan.jumlah;
//   if (pesanan.diskon) {
//       total = total - pesanan.diskon;
//   }
//   console.log(total);

{
    const pesanan = { barang: "Laptop", harga: 8000000, jumlah: 2 };
    let total = pesanan.harga * pesanan.jumlah;

    console.log("EXPLAIN total tanpa diskon =", total);
    console.log("EXPLAIN kalau diskon = 10, total jadi:", total - 10);
    console.log("EXPLAIN padahal 10% dari total =", total * 10 / 100);
    console.log("EXPLAIN rapuh: diskon dipakai sebagai rupiah, padahal bisa persen");
}

console.log("E1: tulis komentarmu di Working Skills/Review/07_Komentar Object.md");
