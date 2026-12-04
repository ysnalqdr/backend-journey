// working_skills.js
// Menagih blok Working Skills yang belum dikerjakan.
//
// Aturan 41: setiap sesi wajib satu blok Working Skills.
// Skrip ini membaca status.json, lalu:
//   - menampilkan blok mana yang harus dikerjakan sekarang
//   - memperingatkan blok yang tertunda lebih dari 7 hari
//   - keluar dengan kode 1 kalau semua blok masih belum, supaya tidak bisa diabaikan
//
// Cara pakai:
//   node working_skills.js            tampilkan tagihan
//   node working_skills.js --selesai <id>   tandai satu blok selesai
//   node working_skills.js --json     keluaran mesin

const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "Working Skills/status.json");
const BATAS_HARI = 7;

function baca() {
    return JSON.parse(fs.readFileSync(FILE, "utf8"));
}

function simpan(data) {
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + "\n");
}

function hariSejak(tanggal) {
    if (!tanggal) return null;
    const lalu = new Date(tanggal + "T00:00:00");
    const kini = new Date();
    kini.setHours(0, 0, 0, 0);
    return Math.round((kini - lalu) / 86400000);
}

function urutPrioritas(blok) {
    // belum dulu, lalu sedang, lalu selesai. Di dalamnya, yang paling lama tidak disentuh duluan.
    const bobot = { belum: 0, sedang: 1, selesai: 2 };
    return [...blok].sort((a, b) => {
        const beda = (bobot[a.status] ?? 9) - (bobot[b.status] ?? 9);
        if (beda !== 0) return -beda;
        const ta = a.terakhir ? new Date(a.terakhir).getTime() : 0;
        const tb = b.terakhir ? new Date(b.terakhir).getTime() : 0;
        return ta - tb;
    });
}

// Blok yang sudah lewat tanggal re-check.
// Ditambahkan 2026-12-04: sebelumnya blok berstatus "selesai" tidak pernah ditagih lagi.
// Akibatnya "8 dari 8 selesai" jadi klaim tanpa bukti — reading-01 sudah 19 hari
// tidak disentuh dan tidak ada yang memberi tahu. Konsep punya REVIEW_QUEUE; blok
// Working Skills sebelumnya tidak punya padanannya.
function lewatRecheck(blok) {
    const hari = new Date();
    hari.setHours(0, 0, 0, 0);

    return blok
        .filter((b) => b.status === "selesai" && b.recheck_berikut)
        .map((b) => {
            const t = new Date(b.recheck_berikut + "T00:00:00");
            return { ...b, lewat: Math.round((hari - t) / 86400000) };
        })
        .filter((b) => b.lewat >= 0)
        .sort((a, b) => b.lewat - a.lewat);
}

const arg = process.argv.slice(2);

if (arg[0] === "--selesai") {
    const id = arg[1];
    if (!id) {
        console.log("Sebutkan id bloknya. Contoh: node working_skills.js --selesai reading-02");
        process.exit(1);
    }

    const data = baca();
    const blok = data.blok.find((b) => b.id === id);

    if (!blok) {
        console.log("Blok dengan id \"" + id + "\" tidak ada.");
        console.log("Id yang tersedia: " + data.blok.map((b) => b.id).join(", "));
        process.exit(1);
    }

    const hari = new Date().toISOString().slice(0, 10);
    blok.status = "selesai";
    blok.terakhir = hari;

    // re-check berikutnya = hari ini + 4 hari (sama seperti aturan #38 untuk konsep)
    const berikut = new Date();
    berikut.setDate(berikut.getDate() + 4);
    blok.recheck_berikut = berikut.toISOString().slice(0, 10);

    simpan(data);

    console.log("Ditandai selesai: " + blok.nama + " (" + hari + ")");
    console.log("Re-check berikutnya: " + blok.recheck_berikut);
    const sisa = data.blok.filter((b) => b.status !== "selesai");
    console.log(sisa.length ? "Sisa " + sisa.length + " blok." : "Semua blok selesai.");
    process.exit(0);
}

const data = baca();
const semua = data.blok;
const belum = semua.filter((b) => b.status === "belum");
const sedang = semua.filter((b) => b.status === "sedang");
const selesai = semua.filter((b) => b.status === "selesai");

if (arg[0] === "--json") {
    console.log(JSON.stringify({ belum: belum.length, sedang: sedang.length, selesai: selesai.length, semua }, null, 2));
    process.exit(0);
}

console.log("================================================================");
console.log("  WORKING SKILLS — TAGIHAN SESI INI");
console.log("================================================================");
console.log("");

console.log("  Selesai : " + selesai.length + " dari " + semua.length);
console.log("  Belum   : " + belum.length);
console.log("  Sedang  : " + sedang.length);
console.log("");

// re-check yang sudah lewat — blok selesai yang kemampuannya mungkin sudah hilang
const telat = lewatRecheck(semua);

if (telat.length) {
    console.log("  RE-CHECK TERLEWAT (" + telat.length + " blok)");
    console.log("  Blok ini sudah selesai, tapi sudah lewat tanggal re-check.");
    console.log("  Uji ulang dengan soal BERBEDA. Kalau lupa, statusnya turun.");
    console.log("");
    telat.forEach((b) => {
        console.log("    ! " + b.id.padEnd(14) + b.nama);
        console.log("      recheck " + b.recheck_berikut + "  (" + b.lewat + " hari lewat)");
    });
    console.log("");
}

// peringatan blok yang tertunda
const tertunda = semua
    .filter((b) => b.status !== "selesai" && b.terakhir)
    .map((b) => ({ ...b, umur: hariSejak(b.terakhir) }))
    .filter((b) => b.umur !== null && b.umur > BATAS_HARI);

if (tertunda.length) {
    console.log("  TERTUNDA LEBIH DARI " + BATAS_HARI + " HARI");
    tertunda.forEach((b) => console.log("    ! " + b.nama + " (" + b.umur + " hari)"));
    console.log("");
}

if (belum.length === 0 && sedang.length === 0) {
    console.log("  Semua blok sudah selesai.");

    if (telat.length) {
        console.log("  Tapi " + telat.length + " blok sudah lewat re-check — kerjakan itu dulu.");
        console.log("");
        console.log("    node working_skills.js --selesai " + telat[0].id + "   (setelah diuji ulang)");
        console.log("");
        process.exit(1);
    }

    console.log("  Semua re-check juga masih dalam tanggal.");
    console.log("  Buat blok baru, atau naikkan level soal yang sudah ada.");
    console.log("");
    process.exit(0);
}

const antre = urutPrioritas([...belum, ...sedang]);

console.log("  KERJAKAN SATU BLOK INI SEKARANG");
console.log("");
const utama = antre[0];
console.log("    id       : " + utama.id);
console.log("    nama     : " + utama.nama);
console.log("    soal     : " + utama.soal);
console.log("    kunci    : " + utama.kunci);
console.log("    kemampuan: " + utama.kemampuan.join(", "));
console.log("    catatan  : " + utama.catatan);
console.log("");

if (antre.length > 1) {
    console.log("  Berikutnya, kalau yang di atas sudah:");
    antre.slice(1, 4).forEach((b) => console.log("    - " + b.id + "  " + b.nama));
    console.log("");
}

console.log("  Setelah selesai, tandai:");
console.log("    node working_skills.js --selesai " + utama.id);
console.log("");

// aturan 41: setiap sesi wajib satu blok Working Skills.
// Hook pre-commit memakai exit 1 untuk menolak commit, jadi blok yang belum
// dikerjakan sesi ini harus membuat skrip ini keluar dengan kode 1.
const hariIni = new Date().toISOString().slice(0, 10);
const dikerjakanHariIni = semua.filter((b) => b.terakhir === hariIni).length;

if (dikerjakanHariIni === 0) {
    console.log("  BELUM ADA blok Working Skills yang dikerjakan hari ini.");
    console.log("  Aturan #41: setiap sesi wajib satu blok.");
    console.log("");
    console.log("  Kerjakan: " + utama.id + "  " + utama.nama);
    console.log("  Lalu tandai: node working_skills.js --selesai " + utama.id);
    console.log("");
    process.exit(1);
}

process.exit(0);
