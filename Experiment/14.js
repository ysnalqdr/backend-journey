let saldo = 100;

function tarik(jumlah) {
    saldo = saldo - jumlah;
    return saldo;
}
console.log(tarik(30));
console.log(tarik(200));