let stok = 5;
let saldo = 100000;
const harga = 60000;

function beli(jumlah) {
    if (saldo >= harga * jumlah) {
        saldo = saldo - harga * jumlah;
        stok = stok - jumlah;
        return "berhasil";
    } else {
        return "saldo kurang";
    }
}
console.log(beli(1));
console.log("stok:", stok);
console.log("saldo:", saldo);
console.log(beli(2));
console.log("stok:", stok);
console.log("saldo:", saldo);
