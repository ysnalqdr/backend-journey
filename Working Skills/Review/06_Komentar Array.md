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

## Soal B — `cariTerbesar` (percobaan 2)

```javascript
function cariTerbesar(daftar) {
    let terbesar = daftar[0];
    for (let i = 1; i < daftar.length; i++) {
        if (daftar[i] > terbesar) {
            terbesar = daftar[i];
        }
    }
    return terbesar;
}
```

### Komentarku

> Fungsi ini mencari nilai terbesar dengan menyimpan kandidat di `terbesar`, lalu
> membandingkan tiap elemen. Untuk `[3, 9, 4, 11, 7]` hasilnya **11**.
> Yang rapuh: `terbesar` dimulai dari `daftar[0]`. Kalau array kosong, `daftar[0]`
> adalah `undefined`, loop tidak jalan, dan fungsi mengembalikan **`undefined`** —
> bukan error.

### Penilaian

| #   | Pertanyaan         | Jawaban learner           |     |
|-----|--------------------|---------------------------|-----|
| 1   | Apa yang dilakukan | cari nilai tertinggi      | ✅   |
| 2   | Berapa hasil       | `11`                      | ✅   |
| 3   | Yang rapuh         | awalnya salah, lalu benar | ✅   |

Kesalahan pertama: learner mencari masalah di **pembanding** (`<` seharusnya `<=`),
padahal pembandingnya sudah benar. Masalahnya di **titik mulai**.

Learner juga sempat bertanya *"ini array daftarnya mana, gak ada isinya?"* — dia
mengira soalnya berubah. Yang berubah hanya **argumen yang dikirim**, bukan fungsinya.
Setelah dijelaskan dengan dua pemanggilan berdampingan (`[3,9,4,11,7]` dan `[]`),
learner paham dan menjawab `undefined` dengan benar.

---

## Pola yang muncul dua kali

| Fungsi         | Kalau array kosong            |
|----------------|-------------------------------|
| `hitungRata`   | `0 / 0` = **`NaN`**           |
| `cariTerbesar` | `daftar[0]` = **`undefined`** |

Dua-duanya **tidak error**. Dua-duanya menghasilkan nilai yang tidak bisa dipakai.
Itu yang membuat bug jenis ini berbahaya — tidak ada yang berbunyi.

---

## Cacat soal yang ditemukan learner

Soal VERIFY memakai kalimat *"berapa hasil sebenarnya"*. Kalimat itu ambigu — bisa
dibaca "hasil yang benar-benar terjadi" atau "hasil yang seharusnya".

Learner tertukar dua kali di kalimat yang sama (25 Nov dan 29 Nov). **Kalimat yang
benar:** *"apa yang tercetak kalau kode itu dijalankan?"*
