const belanja = [15000, 20000, 25000];

function totalBelanja(daftar) {
    let total = 0;
    for (let i = 0; i < daftar.length; i++) {
        total += daftar[i];
    }
    return total;
}

console.log(totalBelanja(belanja));

//Hard 1
let hitunganH1 = 0;

function perhitunganh1 () {
return function () {
    hitunganH1++;
    return hitunganH1
}
}
const penambahan = perhitunganh1 ();
console.log(penambahan());
console.log(penambahan());
console.log(penambahan());

//Hard 2
function kurang1 () {
    const pengurangan = 1;
    return pengurangan;
}
function kurang2 () {
    const pengurangan = 1;
    return pengurangan;
}
console.log(kurang1());
console.log(kurang2());