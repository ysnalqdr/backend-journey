function hitungRata(daftar) {
    if (daftar.length === 0) {
        return 0;
    }

    let total = 0;
    for (let i = 0; i < daftar.length; i++) {
        total += daftar[i];
    }

    return total / daftar.length;
}

console.log(hitungRata([10, 20, 30]));
console.log(hitungRata([]));         