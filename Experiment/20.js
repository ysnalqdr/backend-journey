function buatPenyimpan(nilai) {
    return function (argumen) {
        return nilai + argumen;
    };
}

const simpan = buatPenyimpan(10);
console.log(simpan(5));
