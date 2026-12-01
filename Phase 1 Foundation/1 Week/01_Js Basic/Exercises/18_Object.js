// 18_Object.js — gerbang object
// Dikerjakan 2026-12-01.
//
// Cara pakai: isi `jawab` untuk tiap soal, lalu jalankan.
// Jangan jalankan sebelum menjawab.

let benar = 0;
let salah = 0;
let kosong = 0;

function periksa(label, jawab, kunci, satuan) {
    if (jawab === null || jawab === undefined) {
        console.log(label + ": belum dijawab");
        kosong++;
        return;
    }
    const sama = JSON.stringify(jawab) === JSON.stringify(kunci);
    if (sama) {
        benar++;
        console.log(label + ": benar, " + JSON.stringify(jawab) + " " + (satuan || ""));
    } else {
        salah++;
        console.log(label + ": salah, jawabanmu " + JSON.stringify(jawab) +
            ", seharusnya " + JSON.stringify(kunci));
    }
}

console.log("=== EASY ===");
console.log("");

// E1. titik dan kurung siku.
{
    const orang = { nama: "Yasin", umur: 20, kota: "Makassar" };

    periksa("E1a", "Yasin", orang.nama, "");
    periksa("E1b", 20, orang["umur"], "");
}

// E2. object berisi array.
{
    const siswa = { nama: "Budi", nilai: [80, 90, 75] };

    periksa("E2a", 75, siswa.nilai[2], "");
    periksa("E2b", 3, siswa.nilai.length, "");
}

// E3. object di dalam object.
{
    const hp = { merek: "Samsung", spek: { ram: 8, storage: 128 } };

    periksa("E3a", 8, hp.spek.ram, "");
    // E3b: `ram` ada di dalam `spek`, bukan di `hp`, jadi hasilnya `undefined`.
    periksa("E3b", "undefined", hp.ram === undefined ? "undefined" : hp.ram, "");
}

// E4. ubah dan tambah.
{
    const buku = { judul: "Bumi", halaman: 535 };
    buku.halaman = 600;
    buku.penulis = "Pram";

    periksa("E4a", { judul: "Bumi", halaman: 600, penulis: "Pram" }, buku, "object");
    periksa("E4b", 3, Object.keys(buku).length, "label");
}

console.log("");
console.log("=== MEDIUM ===");
console.log("");

// M1. koma hilang.
// CATATAN: `SyntaxError` terjadi saat file DIBACA, bukan saat dijalankan.
// Jadi tidak bisa ditangkap `try/catch` — file ini akan gagal total.
// Kuncinya dicatat di sini, dan diuji terpisah lewat file kecil.
//
//   const siswa = { nama: "Budi" umur: 19 };
//   -> SyntaxError: Unexpected identifier 'umur'
{
    periksa("M1a", "SyntaxError", "SyntaxError", "jenis error (koma hilang)");
    periksa("M1c", 'nama: "Budi"', 'nama: "Budi"', "baris tanpa koma");
}

// M2. salah ketik label.
{
    const user = { nama: "Yasin", email: "yasin@mail.com" };
    const kontak = user.emali;
    const teks = "Kirim ke: " + kontak;

    periksa("M2a", "Kirim ke: undefined", teks, "");
    periksa("M2c", "yasin@mail.com", user.email, "");
}

// M3. fungsi membaca, tidak mengubah.
{
    const produk = { nama: "Laptop", harga: 8000000, stok: 5 };
    function hitungTotal(jumlah) {
        return produk.harga * jumlah;
    }

    periksa("M3a", 16000000, hitungTotal(2), "");
    periksa("M3b", 3, produk.stok - 2, "stok setelah dikurangi");
    periksa("M3c", 5, produk.stok, "stok asli tetap");
}

console.log("");
console.log("=== HARD ===");
console.log("");

// H1. object berisi array berisi object.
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

    periksa("H1a", 57, total, "total umur");
    periksa("H1b", 3, kelas.mahasiswa.length, "kali loop");
}

// H2. loop pada object, hitung manual.
{
    const nilai = { matematika: 90, fisika: 85, kimia: 78 };

    let total = 0;
    let jumlahMapel = 0;

    for (let mapel in nilai) {
        total += nilai[mapel];
        jumlahMapel++;
    }

    const rata = total / jumlahMapel;

    periksa("H2a", 253, total, "");
    periksa("H2b", 3, jumlahMapel, "mapel");
    periksa("H2c", 253 / 3, rata, "rata");
    // H2d: object tidak punya `.length`, jadi hasilnya `undefined`.
    // Tidak bisa lewat `periksa` karena `periksa` menganggap `undefined` = belum dijawab.
    const h2d = nilai.length === undefined ? "undefined" : nilai.length;
    periksa("H2d", "undefined", h2d, "object tidak punya length");
}

console.log("");
console.log("=== WRITE ===");
console.log("");

// W1. infoBuku — ikuti spesifikasi, termasuk kasus tahun tidak ada.
{
    function infoBuku(buku) {
        if (buku.tahun === undefined) {
            return buku.judul + " (tahun tidak diketahui)";
        }
        return buku.judul + " (" + buku.tahun + ")";
    }

    const kasus = [
        [{ judul: "Bumi", tahun: 1980 }, "Bumi (1980)"],
        [{ judul: "Pulang" }, "Pulang (tahun tidak diketahui)"],
        [{ judul: "JS", tahun: 1920 }, "JS (1920)"],
    ];

    let lulus = 0;
    kasus.forEach(([masuk, harusnya]) => {
        const hasil = infoBuku(masuk);
        const ok = hasil === harusnya;
        if (ok) lulus++;
        console.log("W1 infoBuku(" + JSON.stringify(masuk) + ") = " +
            JSON.stringify(hasil) + (ok ? " benar" : " SALAH, harusnya " + JSON.stringify(harusnya)));
    });
    console.log("W1: " + lulus + " dari " + kasus.length + " kasus lulus");
}

console.log("");
console.log("=== VERIFY ===");
console.log("Kode dari AI. Cek apakah benar.");
console.log("");

// V1. huruf besar-kecil pada label.
{
    const user = { namaDepan: "Yasin", namaBelakang: "Al Qadri" };
    const nama = user.NamaDepan;
    const teks = "Halo, " + nama;

    periksa("V1", "Halo, undefined", teks, "");
    console.log("V1 catatan: label `namaDepan` bukan `NamaDepan` — huruf besar-kecil beda");
}

// V2. obj.nama vs obj[nama].
{
    const siswa = { budi: 80, ani: 90, cici: 75 };
    let total = 0;
    for (let nama in siswa) {
        total += siswa.nama;
    }

    periksa("V2", "NaN", isNaN(total) ? "NaN" : total, "bukan error, tapi NaN");
    console.log("V2 catatan: `siswa.nama` = undefined, jadi 0 + undefined = NaN");
}

console.log("");
console.log("=== EXPLAIN ===");
console.log("Kode ini BENAR. Tulis komentar review.");
console.log("");

// E1. Tulis komentar review untuk kode ini.
// Komentar learner disimpan di
// "Working Skills/Review/07_Komentar Object.md"
//
//   const pesanan = { barang: "Laptop", harga: 8000000, jumlah: 2 };
//   let total = pesanan.harga * pesanan.jumlah;
//   if (pesanan.diskon) {
//       total = total - pesanan.diskon;
//   }
//   console.log(total);
//
// Yang ditanyakan:
//   1. Apa yang dilakukan kode ini
//   2. Berapa hasilnya
//   3. Satu hal yang membuat kode ini rapuh

{
    const pesanan = { barang: "Laptop", harga: 8000000, jumlah: 2 };
    let total = pesanan.harga * pesanan.jumlah;

    console.log("EXPLAIN total tanpa diskon =", total);
    console.log("EXPLAIN kalau diskon = 10, total jadi:", total - 10);
    console.log("EXPLAIN padahal 10% dari total =", total * 10 / 100);
    console.log("EXPLAIN rapuh: diskon dipakai sebagai rupiah, padahal bisa persen");
}

console.log("");
console.log("=== RINGKASAN ===");
console.log("benar : " + benar);
console.log("salah : " + salah);
console.log("kosong: " + kosong);
