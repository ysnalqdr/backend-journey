const tarifPerJam = "5000";
const durasiJam = "3";
const jenisKendaraan = "motor";
const memberParkir = true;

const tarif = Number(tarifPerJam); //5000
const durasi = parseInt(durasiJam); //3

const valid = !Number.isNaN(tarif) && !Number.isNaN(durasi) && durasi > 0;  //true

let diskon = 0;

if (jenisKendaraan === "motor") {
    diskon = 10; //10 
} else if (jenisKendaraan === "mobil") {
    diskon = 5;
}

if (memberParkir) {
    diskon = 20; //20
}

const subtotal = tarif * durasi; //5000 x 3 = 15000
const potongan = subtotal * diskon / 100; //15000 x 20 = 3000
const total = subtotal - potongan; //15000 - 3000 = 12000

const label = total > 20000 ? "parkir lama" : "parkir sebentar"; //parkir sebentar

console.log(`tarif    : ${tarif}`); //5000
console.log(`durasi   : ${durasi}`);//3
console.log(`valid    : ${valid}`); //true
console.log(`diskon   : ${diskon}`);//20
console.log(`subtotal : ${subtotal}`); //15000
console.log(`potongan : ${potongan}`);//3000
console.log(`total    : ${total}`); //12000
console.log(`label    : ${label}`); //parkir sebentar
