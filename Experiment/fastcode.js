const driver = "kadri";
const paket = "instan";
const jumlah = 5;
const jaraktempuh = 20;
const ongkos = 98000;

const valid = true;
if (driver === "kadri" && paket === "instan" && jumlah >=5 && jaraktempuh >=20 && ongkos >=98000 === valid) {
    console.log("kadri dapat ongkos 98K");
}

function hitungOngkosDriver(paket, jumlah, jaraktempuh) {
    let ongkos = 0;
    if (paket === "instan") {
        ongkos = 98000;
    }
    if (paket === "reguler") {
        ongkos = 75000;
    }
    return ongkos;
}   