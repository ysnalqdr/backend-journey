// Lalu jalankan: node 15_Nested.js

//!GERBANG: EASY
console.log("Loop dalam jalan penuh setiap kali loop luar jalan satu kali.");

// Soal 1 hitung total putaran
{
    let hitung = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 5; j++) {
            hitung++;
        }
    }

    console.log(hitung);
}

// Soal 2 isi array
{
    const deret = [];

    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 2; j++) {
            deret.push(i * 10 + j);
        }
    }

    console.log(deret);
}

// Soal 3 batas loop dalam memakai i
{
    let total = 0;

    for (let i = 1; i <= 4; i++) {
        for (let j = 1; j <= i; j++) {
            total += i;
        }
    }

    console.log(total);
}

//!GERBANG: MEDIUM

// Soal 4 break di loop dalam, loop luar tetap jalan
{
    const deret = [];

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            if (j > i) break;
            deret.push("" + i + j);
        }
    }

    console.log(deret);
}

// Soal 5 break yang memakai hasil kali
{
    let total = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            if (i * j === 6) break;
            total += i * j;
        }
    }

    console.log(total);
}

// Soal 6 variabel penampung di dalam loop dalam
{
    let total = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 2; j++) {
            let total = i * j;
        }
    }

    console.log(total);
}

//!GERBANG: HARD
console.log("Nested loop digabung dengan ternary, continue, dan akumulasi.");

// Soal 7 continue di loop dalam
{
    let total = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            if (j === i) continue;
            total += i * j;
        }
    }

    console.log(total);
}

// Soal 8 ternary di loop dalam
{
    const deret = [];

    for (let i = 1; i <= 2; i++) {
        for (let j = 1; j <= 3; j++) {
            deret.push(j % 2 === 0 ? i + "-genap" : i + "-ganjil");
        }
    }

    console.log(deret);
}

//!GERBANG: WRITE

// Soal 9 tulis dua loop bersarang yang menghasilkan array pola segitiga
//     Untuk n = 3 hasilnya ["*1", "**2", "***3"].
//     Untuk n = 1 hasilnya ["*1"].
//     Untuk n = 0 hasilnya [].

{
    const n = 3;
    const hasil = [];

    for (let i = 1; i <= n; i++) {
        let bintang = "";
        for (let j = 1; j <= i; j++) {
            bintang += "*";
        }
        hasil.push(bintang + i);
    }

    console.log("W1 hasil untuk n = 3: " + JSON.stringify(hasil));

    const uji = [
        [3, ["*1", "**2", "***3"]],
        [1, ["*1"]],
        [0, []],
        [4, ["*1", "**2", "***3", "****4"]],
    ];
    let lulus = 0;

    for (const [masuk, harap] of uji) {
        const keluar = [];
        for (let i = 1; i <= masuk; i++) {
            let b = "";
            for (let j = 1; j <= i; j++) b += "*";
            keluar.push(b + i);
        }
        if (JSON.stringify(keluar) === JSON.stringify(harap)) lulus++;
    }

    if (lulus === uji.length) {
        console.log("W1: benar, lulus " + lulus + " dari " + uji.length + " kasus");
    } else {
        console.log("W1: salah, lulus " + lulus + " dari " + uji.length + " kasus");
    }
}

//!GERBANG: VERIFY

// Soal 10 aI menulis ini untuk "hitung total putaran nested 3 x 4"
//   let hitung = 0;
//   for (let i = 1; i <= 3; i++) {
//       for (let j = 1; j <= 4; j++) {
//           hitung++;
//       }
//   }
//   console.log(hitung);

{

}

//!GERBANG: EXPLAIN

// Soal 11 tulis komentar review untuk kode ini
//   const hasil = [];
//   for (let i = 1; i <= 3; i++) {
//       for (let j = 1; j <= 3; j++) {
//           hasil.push(i + "-" + j);
//       }
//   }

console.log("E1: tulis komentarmu di Working Skills/Review/03_Komentar Nested.md");
