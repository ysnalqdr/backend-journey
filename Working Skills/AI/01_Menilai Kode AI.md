# AI 01 — Menilai Kode dari AI

**Level:** 1
**Kemampuan:** menilai kode AI secara kritis
**Dikerjakan:** 2026-12-06
**Hasil:** lulus 5 dari 5

---

## Kenapa blok ini ada

Dari **Dev Barometer Q2 2026** (1.569 developer, 77 negara):

| Temuan                                                               | Angka   |
|----------------------------------------------------------------------|---------|
| Junior bilang AI **meningkatkan** pemahaman mereka                   | **85%** |
| Senior bilang junior **benar-benar paham** kode AI yang mereka kirim | **16%** |
| Junior yang menyebut "menilai kode AI kritis" sebagai celah terbesar | **18%** |

Jurang **85% vs 16%**. Itu 69 poin.

Artinya: kode AI **kelihatan benar**. Kalau kamu tidak bisa membacanya sendiri, kamu
tidak akan tahu bedanya.

---

## Yang diuji

Bukan "apakah AI salah". AI sering benar.

Yang diuji: **apakah kamu bisa menemukan kapan dia salah, padahal kodenya rapi.**

---

## Aturan main

| #   | Aturan                                                                |
|-----|-----------------------------------------------------------------------|
| 1   | Setiap potongan kode **kelihatan benar** — tidak ada yang jelas rusak |
| 2   | Jawab dari **membaca**, bukan menjalankan                             |
| 3   | Setelah menjawab, **baru** jalankan untuk memastikan                  |
| 4   | Wajib sebut **baris** dan **akibatnya**, bukan cuma "ada bug"         |

---

## Soal 1 — harga setelah diskon

```javascript
// AI: "menghitung harga setelah diskon 20%"
function hargaSetelahDiskon(harga) {
    const potongan = harga * 20;
    return harga - potongan;
}

console.log(hargaSetelahDiskon(100000));
```

| #   | Pertanyaan                                                    |
|-----|---------------------------------------------------------------|
| 1a  | AI bilang hasilnya `80000`. Apa yang **sebenarnya** tercetak? |
| 1b  | Baris mana yang salah?                                        |
| 1c  | Kenapa? Sebut **satuannya**.                                  |
| 1d  | Tulis versi benarnya                                          |

---

## Soal 2 — total belanja

```javascript
// AI: "menjumlahkan semua harga di keranjang"
const keranjang = [15000, 8000, 12000];

function total(daftar) {
    let jumlah = 0;
    for (let i = 0; i <= daftar.length; i++) {
        jumlah += daftar[i];
    }
    return jumlah;
}

console.log(total(keranjang));
```

| #   | Pertanyaan                      |
|-----|---------------------------------|
| 2a  | Apa yang tercetak?              |
| 2b  | Baris mana yang salah?          |
| 2c  | Kenapa? Sebut **nama bug**-nya. |
| 2d  | Tulis versi benarnya            |

---

## Soal 3 — cek stok

```javascript
// AI: "kalau stok habis, kembalikan pesan"
const stok = 0;

if (stok) {
    console.log("Stok habis");
} else {
    console.log("Stok tersedia");
}
```

| #   | Pertanyaan                                              |
|-----|---------------------------------------------------------|
| 3a  | Apa yang tercetak?                                      |
| 3b  | Apakah itu yang dimaksud?                               |
| 3c  | Kenapa? Sebut istilahnya untuk nilai `0` di dalam `if`. |
| 3d  | Tulis versi benarnya                                    |

---

## Soal 4 — data user

```javascript
// AI: "ambil nama user dari database"
const user = {
    id: 1,
    profil: {
        nama: "Yasin",
        email: "yasin@mail.com"
    }
};

console.log(user.nama);
console.log(user.profil.nama);
```

| #   | Pertanyaan                                                        |
|-----|-------------------------------------------------------------------|
| 4a  | Baris pertama mencetak apa?                                       |
| 4b  | Baris kedua mencetak apa?                                         |
| 4c  | Kalau baris pertama dipakai di API, apa yang dikirim ke pengguna? |
| 4d  | Kenapa ini berbahaya, padahal tidak error?                        |

---

## Soal 5 — hitung rata-rata

```javascript
// AI: "menghitung rata-rata nilai"
const nilai = [80, 90, 70];

function rataRata(daftar) {
    let total = 0;
    for (let i = 0; i < daftar.length; i++) {
        total += daftar[i];
    }
    return total / daftar.length;
}

console.log(rataRata(nilai));
console.log(rataRata([]));
```

| #   | Pertanyaan                  |
|-----|-----------------------------|
| 5a  | Baris pertama mencetak apa? |
| 5b  | Baris kedua mencetak apa?   |
| 5c  | Apakah ini error?           |
| 5d  | Kenapa ini berbahaya?       |

---

## Setelah selesai

Bandingkan dengan `Working Skills/Kunci/AI 01.md`.

---

## Yang diuji

| Kemampuan                  | Soal |
|----------------------------|------|
| menemukan salah satuan     | 1    |
| menemukan off-by-one       | 2    |
| menemukan bug truthy/falsy | 3    |
| menemukan jalur data salah | 4    |
| menemukan kasus batas      | 5    |

---

## Catatan dari kerja nyata

Lima soal ini adalah **lima bug yang paling sering lolos** dari kode AI, karena semuanya
**jalan tanpa error**.

AI tidak menulis kode yang rusak. AI menulis kode yang **kelihatan benar**.
Yang membedakan engineer dari penyalin adalah bisa melihat bedanya.

---

## Hasil 2026-12-06

| Soal | Bug          | Jawaban learner                 |                     |
|------|--------------|---------------------------------|---------------------|
| 1    | salah satuan | `-1900000`, tunjuk `harga * 20` | ✅                   |
| 2    | off-by-one   | `NaN`, tunjuk `i <= length`     | ✅ setelah dikoreksi |
| 3    | falsy        | `Stok tersedia`, sebut "falsy"  | ✅                   |
| 4    | jalur data   | `undefined`, tunjuk `user.nama` | ✅                   |
| 5    | kasus batas  | `80` dan `NaN`                  | ✅ setelah dikoreksi |

### Yang meleset

**Soal 2a:** dijawab `Infinity`. Seharusnya `NaN`. Learner sudah tahu `0 + undefined`
= `NaN` dari dua sesi sebelumnya, tapi di sini lupa. `Infinity` muncul dari **pembagian**
dengan nol, bukan penjumlahan.

**Soal 5a:** dijawab `120`. Seharusnya `80`. Learner menghitung `240 / 2`, bukan `240 / 3`.
Dan **`80` sudah pernah dia jawab benar** untuk soal yang sama pada 29 November.

**Soal 5d:** learner menjawab *"hanya memanggil fungsinya saja tidak dengan parameternya"* —
padahal kodenya memanggil dengan parameter. **Dia membaca kode yang tidak ada di layar.**

### Kenapa kejadian terakhir itu penting

Itu **persis** yang diuji blok ini. Bukan "bisa menghitung" — tapi **apakah kamu membaca
kode yang benar-benar ada**, bukan yang kamu kira ada.

AI menulis kode yang kelihatan benar. Yang membedakan engineer dari penyalin: bisa
membaca **apa yang tertulis**, bukan **apa yang diharapkan tertulis**.

### Pertanyaan penutup yang membuktikan paham

```javascript
const nilai = [80, 90, 70];
let total = 0;
for (let i = 0; i < nilai.length; i++) total += nilai[i];
console.log(total / nilai.length);
```

Dijawab `240`, `3`, `80` — **tiga-tiganya benar**, dan learner memeriksa balik dengan
perkalian (`80 × 3 = 240`).

**Re-check berikutnya:** 2026-12-10
