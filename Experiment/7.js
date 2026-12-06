const bensinAwal = 12;
const batasHemat = 5;

let bensin = bensinAwal; //12, 10, 7, 3
let hariKehabisan = 0;
let totalTerpakai = 0;

for (let i = 1; i <= 5; i++) {
    const kebutuhan = i + 1; //2, 3, 4, 5

    if (bensin <= 0) {
        break;  //hari 5 bensin = 0 maka keluar dari loop
    }

    if (kebutuhan > bensin) { //hari 4 kebutuhan = 5 > bensin(3) = 3 maka masuk ke if
        totalTerpakai += bensin; //totalTerpakai = 9 + 3 = 12
        bensin = 0; //bensin = 0
        hariKehabisan = i; //hariKehabisan = 4
        continue; //lanjut ke hari berikutnya
    }

    bensin -= kebutuhan; //12 - 2 = 10, 10 - 3 = 7, 7 - 4 = 3
    totalTerpakai += kebutuhan; //0 + 2 = 2, 2 + 3 = 5, 5 + 4 = 9

    if (bensin < batasHemat) {                                    //batasHemat = 5, bensin = 10 maka lanjut ke hari berikutnya
        console.log(`hari ${i}: bensin menipis, sisa ${bensin}`); 
                                                                  //hari 3 bensin menipis, sisa 3
                                                                  //kirim peringatan ke user
    }
}

console.log(`bensin akhir  : ${bensin}`); //bensin akhir = 0
console.log(`total terpakai: ${totalTerpakai}`); //total terpakai = 12
console.log(`hari habis    : ${hariKehabisan}`); //hari habis = 4
