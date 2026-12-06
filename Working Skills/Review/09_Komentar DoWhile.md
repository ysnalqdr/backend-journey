# Komentar Do While — 09

**Level:** EXPLAIN
**Sumber:** `Exercises/14_DoWhile.js` level EXPLAIN
**Dikerjakan:** -

---

## Kode yang harus dikomentari

```javascript
let i = 1;
do {
    console.log(i);
    i += 2;
} while (i <= 6);
```

---

## Tugas

Tulis komentar review. **Maksimal 3 kalimat.**

Komentarmu wajib menyebut tiga hal:

| #   | Yang wajib disebut                                     |
|-----|--------------------------------------------------------|
| 1   | Apa yang dicetak, berapa baris                         |
| 2   | Kenapa `do...while` di sini berbeda dari `while` biasa |
| 3   | Kapan kode ini akan berbahaya                          |

**Dinilai:** apakah orang lain bisa memahami kode ini **hanya** dari komentarmu.

---

## Jawaban

-

---

## Penilaian

-

---

## Kenapa soal ini ada

`do...while` memeriksa kondisi **setelah** badan jalan. Artinya badan **selalu
jalan minimal satu kali**, walaupun kondisinya salah sejak awal.

Itu beda dengan `while`, yang bisa jalan **nol kali**.

Dan itu sumber bug: kalau kamu mengira `while` dan `do...while` sama, kamu akan
mendapat satu putaran yang tidak kamu harapkan.
