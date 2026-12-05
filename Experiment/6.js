const totalBelanja = 400000;
const kodeVoucher = "DISKON50";
const pelangganBaru = true;

let diskonPersen = 0;

if (kodeVoucher === "DISKON50") { //true
                                    //nama variabel diskonPersen diubah menjadi 50
                                    //semisal ada kodeVoucher lain misal DISKON10 maka diskonPersen = 10
                                    //jadi diskonPersen = 50
                                    //semisal ada kodeVoucher lain misal DISKON20 maka diskonPersen = 20
                                    //jadi diskonPersen = 50
                                    //jadi lebih baik ganti nama variabel diskonPersen menjadi diskonVoucher agar tidak tertimpa
    diskonPersen = 50; //50
}

if (pelangganBaru) {
    diskonPersen = 15; //15 // diskon 50% dihapus karena pelanggan baru 
                        // diskon 15% berlaku dan // diskon 50% tidak berlaku
                        //karna nama variabel diskonPersen diubah menjadi 15 tertimpa diskon 50% sebelumnya
                        //jadi diskonPersen = 15
                        //lebih baik ganti nama variabel diskonPersen menjadi diskonVoucher dan diskonPelangganBaru agar tidak tertimpa
}

const potongan = totalBelanja * diskonPersen / 100; //400000 x 15 = 60000 //di bagian ini diskonPersen = 15 karena pelanggan baru
                                                    //tapi kalo ada pelanggan baru dan kodeVoucher maka diskonPersen = 15 karena pelanggan baru
                                                    //jadi diskonPersen = 15 karna tertimpa diskon 50% sebelumnya
const totalBayar = totalBelanja - potongan; //400000 - 60000 = 340000

if (totalBayar < 0) {
    console.log("gratis"); 
} else {
    console.log("bayar", totalBayar); //bayar 340000
}
