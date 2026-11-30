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


const y = {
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

for (let domisili in y) {
    console.log(y.domisili.asal);
}
