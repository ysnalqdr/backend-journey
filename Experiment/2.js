const nama = [1, 2, 3]
function absen(nama) {
let totalAbsen = 0; 
for ( let i = 0; i < nama.length; i++) {
totalAbsen += nama[i]; //1+2+3
}
return totalAbsen;
}
console.log(absen(nama));
console.log(0 / 0);


function cariTerbesar(daftar) {
    let terbesar = daftar[0];
    for (let i = 1; i < daftar.length; i++) {
        if (daftar[i] > terbesar) {
            terbesar = daftar[i];
        }
    }
    return terbesar;
}

console.log(cariTerbesar([]));
