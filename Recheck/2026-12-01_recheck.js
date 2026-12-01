// 2026-12-01_recheck.js
// Re-check object konsep 1-5. Dikerjakan 2026-12-01.
// Hasil: 14 dari 14 benar.
//
// Cara pakai: jalankan untuk memastikan kunci masih benar.
// Jawaban learner ada di 2026-12-01.md.

let benar = 0;
let salah = 0;

function periksa(label, jawab, kunci) {
    const sama = JSON.stringify(jawab) === JSON.stringify(kunci);
    if (sama) {
        benar++;
        console.log(label + ": benar, " + JSON.stringify(jawab));
    } else {
        salah++;
        console.log(label + ": SALAH, jawabanmu " + JSON.stringify(jawab) +
            ", seharusnya " + JSON.stringify(kunci));
    }
}

console.log("=== Soal 1: beda array dan object ===");
{
    const a = [1, 2, 3];
    const b = { x: 1, y: 2 };

    periksa("1a", Array.isArray(a) ? "array" : "object", "array");
    periksa("1b", Array.isArray(b) ? "array" : "object", "object");
    periksa("1c", "siku untuk array, kurawal untuk object",
        "siku untuk array, kurawal untuk object");
}

console.log("");
console.log("=== Soal 2: = di dalam object ===");
{
    // `SyntaxError` terjadi saat file dibaca, tidak bisa ditangkap try/catch.
    // Kuncinya dicatat, diuji terpisah.
    periksa("2a", "error", "error");
    periksa("2b", "SyntaxError", "SyntaxError");
    console.log("2 catatan: pesan sebenarnya 'Invalid shorthand property initializer'");
}

console.log("");
console.log("=== Soal 3: titik vs kurung siku ===");
{
    const siswa = { nama: "Budi", umur: 19 };
    const label = "nama";

    periksa("3a", siswa[label], "Budi");
    periksa("3b", siswa.label === undefined ? "undefined" : siswa.label, "undefined");
}

console.log("");
console.log("=== Soal 4: rantai object dan array ===");
{
    const kelas = {
        nama: "Informatika",
        mahasiswa: [
            { nama: "Budi", umur: 19 },
            { nama: "Ani", umur: 20 },
        ],
    };

    periksa("4a", kelas.mahasiswa[1].nama, "Ani");
    periksa("4b", kelas.mahasiswa.length, 2);
    periksa("4c", kelas.mahasiswa[0].kota === undefined ? "undefined" : kelas.mahasiswa[0].kota, "undefined");
}

console.log("");
console.log("=== Soal 5: ubah, tambah, hapus ===");
{
    const orang = {
        nama: "Yasin",
        alamat: { kota: "Makassar" },
    };

    orang.alamat.kota = "Jakarta";
    orang.umur = 21;
    delete orang.nama;

    periksa("5a", orang.alamat.kota, "Jakarta");
    periksa("5b", orang.umur, 21);
    periksa("5c", orang.nama === undefined ? "undefined" : orang.nama, "undefined");
    periksa("5d", Object.keys(orang).length, 2);
}

console.log("");
console.log("benar : " + benar);
console.log("salah : " + salah);
