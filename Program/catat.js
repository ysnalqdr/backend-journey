// catat.js — pencatat pengeluaran harian
//
// Cara pakai:
//   node Program/catat.js tambah makan 15000
//   node Program/catat.js tambah transport 8000
//   node Program/catat.js lihat
//
// Data disimpan di Program/data.json
//
// Dibuat 2026-12-04. Memakai materi yang sudah dipelajari sampai Day 7:
// variabel, if, for, fungsi, array, object, scope, JSON.

const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "data.json");

// ---------- baca dan simpan ----------

function bacaData() {
    if (!fs.existsSync(FILE)) {
        return [];
    }
    const isi = fs.readFileSync(FILE, "utf8");
    if (isi.trim() === "") {
        return [];
    }
    return JSON.parse(isi);
}

function simpanData(daftar) {
    fs.writeFileSync(FILE, JSON.stringify(daftar, null, 2), "utf8");
}

// ---------- hitung ----------

function totalPengeluaran(daftar) {
    let total = 0;
    for (let i = 0; i < daftar.length; i++) {
        total += daftar[i].jumlah;
    }
    return total;
}

function totalPerKategori(daftar) {
    const hasil = {};

    for (let i = 0; i < daftar.length; i++) {
        const nama = daftar[i].nama;
        if (hasil[nama] === undefined) {
            hasil[nama] = 0;
        }
        hasil[nama] += daftar[i].jumlah;
    }

    return hasil;
}

// ---------- format ----------

function rupiah(angka) {
    let teks = String(angka);
    let hasil = "";
    let hitung = 0;

    for (let i = teks.length - 1; i >= 0; i--) {
        hasil = teks[i] + hasil;
        hitung++;
        if (hitung % 3 === 0 && i !== 0) {
            hasil = "." + hasil;
        }
    }

    return "Rp" + hasil;
}

// ---------- perintah ----------

function perintahTambah(daftar, nama, jumlah) {
    if (nama === undefined || jumlah === undefined) {
        console.log("Kurang lengkap. Contoh: node Program/catat.js tambah makan 15000");
        return;
    }

    const angka = Number(jumlah);

    if (Number.isNaN(angka)) {
        console.log('Jumlah harus angka. Kamu menulis: "' + jumlah + '"');
        return;
    }

    if (angka <= 0) {
        console.log("Jumlah harus lebih dari 0.");
        return;
    }

    daftar.push({ nama: nama, jumlah: angka });
    simpanData(daftar);

    console.log("Tercatat: " + nama + " " + rupiah(angka));
    console.log("Total hari ini: " + rupiah(totalPengeluaran(daftar)));
}

function perintahLihat(daftar) {
    if (daftar.length === 0) {
        console.log("Belum ada pengeluaran.");
        console.log("Tambah dengan: node Program/catat.js tambah makan 15000");
        return;
    }

    console.log("=== Pengeluaran ===");
    for (let i = 0; i < daftar.length; i++) {
        console.log("  " + (i + 1) + ". " + daftar[i].nama + "  " + rupiah(daftar[i].jumlah));
    }

    console.log("");
    console.log("=== Per kategori ===");
    const perKategori = totalPerKategori(daftar);

    for (let nama in perKategori) {
        console.log("  " + nama + ": " + rupiah(perKategori[nama]));
    }

    console.log("");
    console.log("TOTAL: " + rupiah(totalPengeluaran(daftar)));
}

function perintahHapus(daftar, nomor) {
    const urutan = Number(nomor);

    if (Number.isNaN(urutan) || urutan < 1 || urutan > daftar.length) {
        console.log("Nomor tidak ada. Lihat dulu dengan: node Program/catat.js lihat");
        return;
    }

    const dibuang = daftar[urutan - 1];
    daftar.splice(urutan - 1, 1);
    simpanData(daftar);

    console.log("Dihapus: " + dibuang.nama + " " + rupiah(dibuang.jumlah));
}

function tampilkanBantuan() {
    console.log("Pencatat pengeluaran harian");
    console.log("");
    console.log("  node Program/catat.js tambah <nama> <jumlah>");
    console.log("  node Program/catat.js lihat");
    console.log("  node Program/catat.js hapus <nomor>");
    console.log("");
    console.log("Contoh:");
    console.log("  node Program/catat.js tambah makan 15000");
}

// ---------- jalankan ----------

function main() {
    const perintah = process.argv[2];
    const daftar = bacaData();

    if (perintah === "tambah") {
        perintahTambah(daftar, process.argv[3], process.argv[4]);
    } else if (perintah === "lihat") {
        perintahLihat(daftar);
    } else if (perintah === "hapus") {
        perintahHapus(daftar, process.argv[3]);
    } else {
        tampilkanBantuan();
    }
}

main();
