//!BELAJAR KONSEP 1: if / else dan ternary

// Konsep soal 1 User punya saldo 150000, harga tiket 250000. Bisa bayar?

const saldo = 150000;
const hargaTiket = 250000;

if (saldo >= hargaTiket) {
  console.log("Pembayaran berhasil");
} else {
  console.log("Saldo tidak cukup");
}

// Konsep soal 2 Nilai 95, tentukan hurufnya.

const nilai = 95;

if (nilai >= 90) {
  console.log("A");
} else if (nilai >= 80) {
  console.log("B");
} else if (nilai >= 70) {
  console.log("C");
} else {
  console.log("D");
}

// Konsep soal 3 Nilai 85, tentukan hurufnya.

const nilai2 = 85;

if (nilai2 >= 90) {
  console.log("A");
} else if (nilai2 >= 80) {
  console.log("B");
} else {
  console.log("C");
}

// Konsep soal 4 Stok 0, tentukan labelnya pakai ternary.

const stok = 0;
const labelStok = stok > 0 ? "Tersedia" : "Habis";
console.log(labelStok);

// Konsep soal 5 Stok -5, tentukan labelnya pakai ternary.

const stokMinus = -5;
const labelStokMinus = stokMinus > 0 ? "Tersedia" : "Habis";
console.log(labelStokMinus);

//!BELAJAR KONSEP 2: switch

// Konsep soal 1 Role "user", tentukan aksesnya pakai switch.

const role = "user";

switch (role) {
  case "admin":
    console.log("Akses penuh");
    break;
  case "user":
    console.log("Akses terbatas");
    break;
  default:
    console.log("Akses tamu");
}

// Konsep soal 2 Level 2, tentukan aksesnya pakai switch.

const level = 2;
let akses = "";

switch (level) {
  case 1:
    akses = "pemula";
    break;
  case 2:
    akses = "menengah";
    break;
  case 3:
    akses = "lanjut";
    break;
}

console.log(akses);

// Konsep soal 3 Ada bug di mana, dan untuk input apa bug ini muncul?

const tier = "platinum";
let benefit = "";

switch (tier) {
  case "platinum":
    benefit = "semua fitur";
  case "gold":
    benefit = "fitur premium";
    break;
  default:
    benefit = "tidak ada";
}

console.log(benefit);

const tier2 = "platinum";
let benefit2 = "";

switch (tier2) {
  case "platinum":
    benefit2 = "semua fitur";
    break;
  case "gold":
    benefit2 = "fitur premium";
    break;
  default:
    benefit2 = "tidak ada";
}

console.log(benefit2);

// Konsep soal 4 Tulis switch dari nol. Status "member" dapat potongan 10,

const status = "member";
let potongan = 0;

switch (status) {
  case "vip":
    potongan = 25;
    break;
  case "member":
    potongan = 10;
    break;
  case "guest":
    potongan = 0;
    break;
}

console.log(potongan);

// Konsep soal 5 Ada bug di mana?

const role2 = "admin";

switch (role2) {
  case "admin":
    console.log("penuh");
  case "user":
    console.log("terbatas");
    break;
}

//!BELAJAR KONSEP 3: operator logika

// Konsep soal 1 Halaman login. email berisi teks, password berisi "".

const email = "yasin@mail.com";
const password = "";

if (email && password) {
  console.log("Masuk");
} else {
  console.log("Lengkapi dulu");
}

// Konsep soal 2 Dari kode di atas, sisi mana yang menentukan hasilnya, dan kenapa?

// Konsep soal 3 Kalau password diisi "123", apa yang berubah?

const email2 = "yasin@mail.com";
const password2 = "123";

if (email2 && password2) {
  console.log("Masuk");
} else {
  console.log("Lengkapi dulu");
}

// Konsep soal 4 kupon berisi "". Baris pertama mencetak apa?

const kupon = "";

console.log(kupon && "kupon dipakai");

// Konsep soal 5 Baris kedua mencetak apa?

console.log(kupon || "tanpa kupon");

// Konsep soal 6 Kalau kupon diisi "HEMAT50", apa yang berubah di kedua baris?

const kupon2 = "HEMAT50";

console.log(kupon2 && "kupon dipakai");
console.log(kupon2 || "tanpa kupon");

//!BELAJAR KONSEP 4: nilai falsy

// Konsep soal 1 stok berisi 0. Baris pertama mencetak apa?

const stokToko = 0;

console.log(stokToko && "stok ada");

// Konsep soal 2 Baris kedua mencetak apa?

console.log(stokToko || "stok habis");

// Konsep soal 3 Mana yang benar dan mana yang menyesatkan?

const stokGudang = 0;

console.log(stokGudang || 100);
console.log(stokGudang ?? 100);

// Konsep soal 4 user bernilai null. Berapa baris tercetak, isinya apa?

const userA = null;

console.log("mulai");

if (userA && userA.nama === "Yasin") {
  console.log("selamat datang");
} else {
  console.log("belum login");
}

console.log("selesai");

// Konsep soal 5 Apakah user.nama === "Yasin" pernah dieksekusi?

// Konsep soal 6 Kalau user && dihapus, apa yang terjadi?

const userB = null;

console.log("mulai");

try {
  if (userB.nama === "Yasin") {
    console.log("selamat datang");
  } else {
    console.log("belum login");
  }
  console.log("selesai");
} catch (e) {
  console.log("ERROR:", e.message);
}

//!BELAJAR KONSEP 5: perbandingan

// Konsep soal 1 user berisi { nama: "" }. Berapa baris tercetak?

const userC = { nama: "" };

console.log("mulai");

if (userC && userC.nama) {
  console.log("selamat datang");
} else {
  console.log("nama belum diisi");
}

console.log("selesai");

// Konsep soal 2 user truthy, tapi kenapa masuk else? Bagian mana yang menentukan?

// Konsep soal 3 Kalau user.nama diisi "Yasin", apa yang berubah?

const userD = { nama: "Yasin" };

console.log("mulai");

if (userD && userD.nama) {
  console.log("selamat datang");
} else {
  console.log("nama belum diisi");
}

console.log("selesai");

console.log(userD && userD.nama);
console.log(typeof (userD && userD.nama));

// Konsep soal 4 user truthy, nama "Yasin". tampilan = user && user.nama.

const userE = { nama: "Yasin" };

const tampilanE = userE && userE.nama;
console.log(tampilanE);

// Konsep soal 5 typeof tampilan menghasilkan apa?

console.log(typeof tampilanE);

// Konsep soal 6 Kalau ditambah || "Tamu", apa yang berubah?

const tampilanF = userE && userE.nama || "Tamu";
console.log(tampilanF);

console.log(userE && "KANAN");
console.log("KIRI" && userE.nama);
console.log(0 && "KANAN");

const a = "apel";
const b = "";
const c = 0;

console.log(a && "jeruk");
console.log(b && "jeruk");
console.log(a || "jeruk");
console.log(c || "jeruk");

// Konsep soal 7 nama berisi "". tampil1 = nama || "Tamu". Isinya apa?

const namaKosong = "";

const tampil1 = namaKosong || "Tamu";
console.log(tampil1);

//!BELAJAR KONSEP 6: gabungan

// Konsep soal 1 tampil2 = nama ?? "Tamu". Isinya apa?

const tampil2 = namaKosong ?? "Tamu";
console.log(tampil2);

// Konsep soal 2 Mana yang lebih tepat untuk kasus ini?

const namaNull = null;
console.log(namaNull || "Tamu");
console.log(namaNull ?? "Tamu");

const umur = 0;
console.log(umur || 18);
console.log(umur ?? 18);

// Konsep soal 3 Tulis dari nol. Guard 3 tingkat: pesanan bisa null,

const pesanan = { user: { nama: "Yasin" } };

if (pesanan && pesanan.user && pesanan.user.nama) {
  console.log("diproses");
} else {
  console.log("ditolak");
}

const kasus = [
  { user: { nama: "Yasin" } },
  null,
  { user: null },
  { user: { nama: "" } },
  {}
];

for (const p of kasus) {
  const hasil = p && p.user && p.user.nama ? "diproses" : "ditolak";
  console.log(hasil);
}

// Konsep soal 4 belumDibaca = 3. Apa hasil !x dan !!x?

const belumDibaca = 3;

console.log(!belumDibaca);
console.log(!!belumDibaca);

// Konsep soal 5 stok = 0. Apa hasil !stok, dan kenapa if jalan?

const stokNol = 0;

console.log(!stokNol);

if (!stokNol) {
  console.log("Stok habis");
}

// Konsep soal 6 Kalau stok = 5, apakah "Stok habis" tetap tercetak?

const stokLima = 5;

console.log(!stokLima);

if (!stokLima) {
  console.log("Stok habis");
} else {
  console.log("Stok tersedia");
}

// Konsep soal 7 Ada bug di mana?

const namaForm = "";

if (!namaForm) {
  console.log("Nama wajib diisi");
}

// Konsep soal 8 Ada bug di mana?

const stokTokoB = 10;
const stokNolB = 0;

const tersedia = !!stokTokoB;

console.log(tersedia);

if (tersedia) {
  console.log("Kirim email restock");
}

// Konsep soal 9 jumlah = 5, adaPesanan = !jumlah. Apa isinya, dan bug di mana?

const jumlahPesanan = 5;
const adaPesanan = !!jumlahPesanan;

console.log(adaPesanan);

if (adaPesanan) {
  console.log("Ada pesanan");
} else {
  console.log("Belum ada pesanan");
}

// Konsep soal 10 Gabung ! dengan &&.

const sudahLogin = true;
const punyaTiket = false;

if (sudahLogin && !punyaTiket) {
  console.log("Silakan beli tiket");
} else if (sudahLogin && punyaTiket) {
  console.log("Silakan masuk");
} else {
  console.log("Silakan login");
}

//!BELAJAR KONSEP 7: bug nyata

// Konsep soal 1 Prioritas ! vs &&.

const x = true;
const y = false;

console.log(!x && y);
console.log(!(x && y));

// Konsep soal 2 Tulis dari nol: tiga cabang pakai !

const user = { nama: "Yasin" };

if (user && user.nama) {
  console.log("selamat datang, " + user.nama);
} else if (user && !user.nama) {
  console.log("nama belum diisi");
} else {
  console.log("belum login");
}

// Konsep soal 3 diskonA = 0, diskonB = null. Empat baris: || dan ??.

const diskonA = 0;
const diskonB = null;

console.log(diskonA || 10);
console.log(diskonA ?? 10);
console.log(diskonB || 10);
console.log(diskonB ?? 10);

// Konsep soal 4 Ada bug di mana?

const namaKosong2 = "";

console.log(namaKosong2 ?? "Tamu");
console.log(namaKosong2 || "Tamu");

// Konsep soal 5 limitDariClient = 0. limit pakai ??, lalu ternary.

const limitDariClient = 0;
const limitDefault = 10;

const limit = limitDariClient ?? limitDefault;
const pesanLimit = limit > 0 ? "pakai limit " + limit : "limit tidak valid";

console.log(limit);
console.log(pesanLimit);

const limitDariClientNull = null;
const limitNull = limitDariClientNull ?? limitDefault;
console.log(limitNull);

// Konsep soal 6 jumlahNotif = 0, pengaturan = null. Rantai ?? lalu ||.

const jumlahNotif = 0;
const pengaturan = null;

const nilaiA = jumlahNotif ?? 5;
const nilaiB = pengaturan ?? "default";
const nilaiC = nilaiA || nilaiB;

console.log(nilaiA);
console.log(nilaiB);
console.log(nilaiC);

// Konsep soal 7 Tulis dari nol. limit null -> 10, diskon 0 harus tetap 0.

const limitDariDb = null;
const diskonDariDb = 0;

const limitDb = limitDariDb ?? 10;
const diskonDb = diskonDariDb ?? 0;

console.log(limitDb);
console.log(diskonDb);
