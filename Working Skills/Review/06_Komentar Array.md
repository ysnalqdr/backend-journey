# Review 06 — Komentar untuk Array yang Benar

**Level:** EXPLAIN
**Materi:** array, loop, `.length`
**Dikerjakan:** 2026-11-29

---

## Kode yang dikomentari

```javascript
const nilai = [80, 90, 70];

let total = 0;

for (let i = 0; i < nilai.length; i++) {
    total += nilai[i];
}

const rata = total / nilai.length;
```

Kode ini **BENAR** untuk data itu.

---

## Yang ditanyakan

| #   | Isi                                                            |
|-----|----------------------------------------------------------------|
| 1   | Apa yang dilakukan kode ini                                    |
| 2   | Berapa `rata` hasilnya                                         |
| 3   | Satu hal yang membuat kode ini **rapuh** kalau datanya berubah |

---

## Komentarku

> Kode ini menjumlahkan semua isi `nilai` lalu membaginya dengan jumlah elemen,
> jadi untuk `[80, 90, 70]` hasilnya **80**.
> Yang rapuh: kalau `nilai` kosong, `total` tetap `0` dan `nilai.length` juga `0`,
> sehingga `0 / 0` menghasilkan **`NaN`** — bukan error, tapi angka yang tidak bisa dipakai.

---

## Kenapa ini penting

Ini bug yang **tidak muncul pada data sekarang**. Kode benar untuk array berisi,
tapi rusak untuk array kosong.

Dan seperti `review-01`: **jalan tanpa error, hasilnya salah.**

---

## Catatan penilaian

Percobaan pertama: nomor 2 dijawab `76` (seharusnya `80`), nomor 3 dijawab
`undefined` (seharusnya `NaN`). Setelah ditanya berantai — `length` untuk array
kosong, berapa kali loop jalan, `total` jadi berapa, lalu `0 / 0` — learner
menjawab ketiganya benar tanpa diberi jawaban.

Satu hal yang perlu dicatat: learner sempat menjawab `0 / 0 = 0`. Setelah diminta
menjalankannya, jawabannya `NaN`. Itu bukti bahwa **menjalankan** lebih dipercaya
daripada **menebak**.

---

## Cacat soal yang ditemukan learner

Soal VERIFY memakai kalimat *"berapa hasil sebenarnya"*. Kalimat itu ambigu — bisa
dibaca "hasil yang benar-benar terjadi" atau "hasil yang seharusnya".

Learner tertukar dua kali di kalimat yang sama (25 Nov dan 29 Nov). **Kalimat yang
benar:** *"apa yang tercetak kalau kode itu dijalankan?"*
