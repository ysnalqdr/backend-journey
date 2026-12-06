// 09_Challenge.js
// Hari 4 - soal dan jawaban
//
// PENTING: file ini TIDAK boleh dijalankan sebelum menjawab.

const sudahMenjawab = false;

if (!sudahMenjawab) {
    console.log("STOP. Jawab dulu semua soal di file ini.");
    console.log("Isi baris 'Jawab:' untuk soal 1 sampai 16, lalu");
    console.log("tulis kode untuk soal 17 sampai 21.");
    console.log("Baru ubah sudahMenjawab jadi true.");
} else {

    for (let i = 0; i < 4; i++) {
      console.log(i);
    }

    for (let i = 1; i <= 4; i++) {
      console.log(i);
    }

    let i3 = 5;

    while (i3 > 0) {
      console.log(i3);
      i3 -= 2;
    }

    let i4 = 10;

    while (i4 < 5) {
      console.log("jalan");
    }

    let i5 = 10;

    do {
      console.log("jalan");
    } while (i5 < 5);

    for (let i = 0; i < 5; i++) {
      if (i === 2) continue;
      if (i === 4) break;
      console.log(i);
    }

    for (let i = 1; i <= 2; i++) {
      for (let j = 1; j <= 2; j++) {
        console.log(i + "-" + j);
      }
    }

    for (let i = 0; i <= 3; i++) {
      console.log(i);
    }

    for (let i = 1; i <= 3; i++) {
      for (let j = 1; j <= 3; j++) {
        if (j === 2) break;
        console.log("i=" + i + " j=" + j);
      }
    }

    for (let i = 0; i < 10; i++) {
      if (i % 2 === 0) {
        console.log(i);
      }
    }

    for (let i = 0; i < 10; i++) {
      if (i % 2 !== 0) continue;
      console.log(i);
    }

    const daftarHarga = [50000, 75000, 120000];
    let totalHarga = 0;

    for (let i = 0; i < 3; i++) {
      totalHarga += daftarHarga[i];
    }

    console.log(totalHarga);

    for (let i = 3; i > 0; i--) {
      console.log(i * 2);
    }

    let total = 0;

    for (let i = 1; i <= 4; i++) {
      total += i;
    }

    console.log(total);

    let hitung = 0;

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (j === i) continue;
        hitung++;
      }
    }

    console.log(hitung);

}
