function hitungDiskon(harga, persen) {
    return harga - (harga * persen / 100);
}

console.log(hitungDiskon(100000, 150));