// A
const mobilA = { merk: "Toyota", tahun: 2020 };
console.log(mobilA);

// B
const mobilB = { merk : "Toyota", tahun : 2020 };
console.log(mobilB);

// C
const mobilC = { merk: "Toyota", tahun: 2020 };
console.log(mobilC);

// D
const mobilD = { "merk": "Toyota", "tahun": 2020 };
console.log(mobilD);

const hp = {
    merek: "Samsung",
    harga: 3000000,
    warna: ["hitam", "putih"]
};
console.log(hp.merek);
console.log(hp["harga"]);
console.log(hp.warna[1]);

const siswa = {
    nama: "Budi",
    umur: 19
};
siswa.umur= 20;
const label = "umur";
const x = "nama";
delete siswa.nama;
console.log(siswa[label]);
console.log(siswa[x]);
console.log(siswa.label);

const mobil = { merk: "Toyota" };
mobil.merk = "Honda";
console.log(mobil);


const t = {
    nama: "muhammad",
    umur: 21,
    kampus:{
        universitas: "BSI",
        lokasi: "Ciledug"
    },
    domisili:{
        asal: "jakarta",
        tinggal: "inpres"
    }
};

for (let x in t) {
    console.log(t[x]);
}

const nilai = { matematika: 90, fisika: 85, kimia: 78 };
let total = 0;

for (let k in nilai) {
    total += nilai.k;
}

console.log(total);


const y = {
    nama: "muhammad",
    umur: 21,
    kampus: { universitas: "BSI", lokasi: "Ciledug" },
    domisili: { asal: "jakarta", tinggal: "inpres" }
};

console.log("=== cara 1 ===");
console.log(y);

console.log("=== cara 2 ===");
for (let k in y) {
    console.log(k + " = " + y[k]);
}

const buah = ["apel", "jeruk", "mangga"];

for (let x of buah) {
    console.log(x);
}

const buah1 = ["apel", "jeruk", "mangga"];

for (let x in buah1) {
    console.log(x);
}

function infoBuku(buku) {
    if (buku.tahun === undefined) {
        return buku.judul + " (tahun tidak diketahui)";
    }
    return buku.judul + " (" + buku.tahun + ")";
}

const buku = {
    judul: "Js",
    tahun: 1980
};
const cetak = infoBuku(buku);
console.log(cetak);


// AI menulis ini untuk "ambil nama depan dari object user"
const user = {
    namaDepan: "Yasin",
    namaBelakang: "Al Qadri"
};

const nama = user.NamaDepan;

console.log("Halo, " + nama);
