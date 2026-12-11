function tarikC(saldoSekarang, jumlah) {
    if (saldoSekarang < jumlah) return saldoSekarang;
    return saldoSekarang - jumlah;
}

console.log(tarikC(100, 30));
console.log(tarikC(100, 30));

function luar () {
    const isi = 21;
    function dalam () {
        console.log(isi);
    }
    dalam ();
}
luar ();

function buatPenghitung() {
    let hitung = 0;
    return function () {
        hitung++;
        return hitung;
    };
}
const t = buatPenghitung();
console.log(t());
console.log(t());
console.log(t());


function kali(faktor) {
    return function (angka) {
        return angka * faktor;
    };
}
const kaliTiga = kali(3);
console.log(kaliTiga(10));


