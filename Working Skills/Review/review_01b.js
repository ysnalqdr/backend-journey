// review_01b.js
// Re-check untuk review-01. Soal BERBEDA dari review_01.js.
// JANGAN dijalankan sebelum menulis komentar di 10_Recheck Review.md.

const sudahReview = false;

if (!sudahReview) {
    console.log("STOP. Tulis komentar dulu di 10_Recheck Review.md.");
} else {
    const hargaBarang = 75000;
    const jumlahBarang = 3;
    const kodeKupon = "GRATISONGKIR";
    const isPelangganSetia = true;

    let diskon = 0;

    if (kodeKupon === "GRATISONGKIR") {
        diskon = 20;
    }

    if (isPelangganSetia) {
        diskon = 10;
    }

    const potongan = hargaBarang * jumlahBarang * diskon / 100;
    const total = hargaBarang * jumlahBarang - potongan;

    console.log("total", total);
}
