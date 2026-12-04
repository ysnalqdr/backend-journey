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
    let rahasia = 42;
    return rahasia;
}

console.log(hitung());
console.log(rahasia);
