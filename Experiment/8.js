function hargaSetelahDiskon(harga) {
    const potongan = harga * 20; // 100000 x 20 = 2000000
    return harga - potongan; // 100000 - 2000000 = -1900000
}
console.log(hargaSetelahDiskon(100000)); // -1900000



const keranjang = [15000, 8000, 12000]; // length 3

function total(daftar) {
    let jumlah = 0; //0
    for (let i = 0; i <= daftar.length; i++) {
        jumlah += daftar[i];
    }
    return jumlah;
}
console.log(total(keranjang));


const nilai = [80, 90, 70];
let totalNilai = 0;

for (let i = 0; i < nilai.length; i++) {
    totalNilai += nilai[i];
}
console.log(totalNilai / nilai.length);
