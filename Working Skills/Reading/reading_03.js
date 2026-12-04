// reading_03.js
// Baca kode asing, level 3: satu file utuh ~120 baris.
//
// BEDA dengan level 1 dan 2: di sini kamu TIDAK diminta membaca semuanya.
// Yang diminta: menemukan SATU informasi di dalam file yang lebih panjang
// dari yang nyaman dibaca sekaligus.
//
// Itu yang dilakukan engineer setiap hari: bukan membaca semua, tapi
// tahu ke mana harus melihat.
//
// Soal ada di "Working Skills/Reading/03_Sistem Tiket.md".
// JANGAN dibaca sebelum menjawab.

const dataTiket = [
    { id: 1, acara: "Konser A", harga: 150000, stok: 40, terjual: 12 },
    { id: 2, acara: "Seminar B", harga: 75000, stok: 100, terjual: 100 },
    { id: 3, acara: "Workshop C", harga: 250000, stok: 20, terjual: 5 },
];

const BATAS_DISKON = 3;
const PERSEN_DISKON = 10;
const BIAYA_LAYANAN = 5000;

function stokTersisa(tiket) {
    return tiket.stok - tiket.terjual;
}

function bisaDibeli(tiket, jumlah) {
    if (jumlah <= 0) {
        return false;
    }
    if (stokTersisa(tiket) < jumlah) {
        return false;
    }
    return true;
}

function hitungSubtotal(tiket, jumlah) {
    return tiket.harga * jumlah;
}

function hitungDiskon(subtotal, jumlah) {
    if (jumlah >= BATAS_DISKON) {
        return subtotal * PERSEN_DISKON / 100;
    }
    return 0;
}

function hitungTotal(tiket, jumlah) {
    const subtotal = hitungSubtotal(tiket, jumlah);
    const diskon = hitungDiskon(subtotal, jumlah);
    const biaya = BIAYA_LAYANAN * jumlah;
    return subtotal - diskon + biaya;
}

function cariTiket(id) {
    for (let i = 0; i < dataTiket.length; i++) {
        if (dataTiket[i].id === id) {
            return dataTiket[i];
        }
    }
    return null;
}

function catatPenjualan(tiket, jumlah) {
    tiket.terjual = tiket.terjual + jumlah;
}

function pesan(tiket, jumlah) {
    if (!bisaDibeli(tiket, jumlah)) {
        const sisa = stokTersisa(tiket);
        if (jumlah <= 0) {
            return "Jumlah harus lebih dari 0";
        }
        return "Stok tidak cukup. Sisa " + sisa + " tiket";
    }

    const total = hitungTotal(tiket, jumlah);
    catatPenjualan(tiket, jumlah);

    return "Pesanan berhasil: " + jumlah + " tiket " + tiket.acara +
        ", total Rp" + total;
}

function laporan() {
    console.log("=== LAPORAN TIKET ===");

    let totalPendapatan = 0;

    for (let i = 0; i < dataTiket.length; i++) {
        const tiket = dataTiket[i];
        const sisa = stokTersisa(tiket);
        const pendapatan = tiket.harga * tiket.terjual;

        totalPendapatan += pendapatan;

        console.log(
            tiket.acara +
            " | terjual " + tiket.terjual +
            " | sisa " + sisa +
            " | pendapatan Rp" + pendapatan
        );
    }

    console.log("TOTAL PENDAPATAN: Rp" + totalPendapatan);
}

// ---------- jalankan ----------

console.log(pesan(cariTiket(1), 2));
console.log(pesan(cariTiket(2), 1));
console.log(pesan(cariTiket(3), 5));
console.log("");
laporan();
