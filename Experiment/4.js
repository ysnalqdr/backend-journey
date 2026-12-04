const data = { nama: "Yasin" };

{
    data.nama = "Budi";
}

console.log(data.nama);

if (true) {
    var a = 5;
}
    let b = 10;

console.log(a);
console.log(b);

function tes() {
    var x = 1;
    let y = 2;
    return y;
}

tes();
const p = tes();
console.log(p);

var nama = "Yasin";
var nama = "Budi";
console.log(nama);


const z = 30;
function angka(nomor) {
        return nomor + 10;
    }
    
let total = 0;
total = angka(total);
total = angka(total);
total = angka(total);
console.log(total);


function tambah(total, n) {
    return total + n;
}
let hasil = 0;
hasil = tambah(hasil, 5);
hasil = tambah(hasil, 3);
console.log(hasil);


function hitung() {
    var a = 1;
    let b = 2;
    const c = 3;
}

hitung();

console.log(a);
console.log(b);

let skor = 100;

function naikkan() {
    skor = skor + 10;
    let skor = 500;
    return skor;
}

console.log(naikkan());
console.log(skor);
