# Review 07 — Komentar untuk Object yang Benar

**Level:** EXPLAIN
**Materi:** object, perkalian, satuan
**Dikerjakan:** 2026-12-01

---

## Kode yang dikomentari

```javascript
const pesanan = {
    barang: "Laptop",
    harga: 8000000,
    jumlah: 2
};

let total = pesanan.harga * pesanan.jumlah;

if (pesanan.diskon) {
    total = total - pesanan.diskon;
}

console.log(total);
```

Kode ini **BENAR** untuk data itu.

---

## Yang ditanyakan

| #   | Isi                                      |
|-----|------------------------------------------|
| 1   | Apa yang dilakukan kode ini              |
| 2   | Berapa `total` hasilnya                  |
| 3   | Satu hal yang membuat kode ini **rapuh** |

---

## Komentarku

> Kode ini mengalikan `harga` dengan `jumlah` untuk mendapat total, lalu memeriksa
> apakah ada `diskon`. Untuk data ini hasilnya **16000000**.
> Yang rapuh: `diskon` dipakai sebagai **angka rupiah** langsung, bukan sebagai
> **persen**. Kalau `diskon: 10` berarti 10%, kodenya memotong **Rp10**, bukan
> Rp1.600.000. Tidak ada error, cuma hasilnya salah.

---

## Kenapa ini penting

Ini bug yang **tidak muncul pada data sekarang**, karena `diskon` tidak ada sama sekali.

| Kalau                      | Hasil      | Error? |
|----------------------------|------------|--------|
| `diskon` tidak ada         | `16000000` | tidak  |
| `diskon: 0`                | `16000000` | tidak  |
| `diskon: 10` (maksud 10%)  | `15999990` | tidak  |
| `diskon: 10` (maksud Rp10) | `15999990` | tidak  |

Baris terakhir itu **kebetulan benar**. Tiga baris lainnya **salah tanpa suara**.

---

## Pola yang sama dengan `review-01`

21 November learner menemukan bug serupa di `01_Kode Review.md`:

```javascript
const potongan = harga * 20 / 100;    // <- 20 itu PERSEN
```

Waktu itu learner menyebut: *"seharusnya `harga * persen / 100`"*.

Sekarang bug yang sama, bentuk berbeda: **satuan tidak jelas, dan tidak ada yang memeriksa**.

---

## Catatan penilaian

| #   | Pertanyaan         | Jawaban learner                  |                    |
|-----|--------------------|----------------------------------|--------------------|
| 1   | Apa yang dilakukan | harga x jumlah, lalu diskon      | ✅                  |
| 2   | Berapa hasilnya    | `16000000`                       | ✅                  |
| 3   | Yang rapuh         | awalnya "label diskon tidak ada" | ✅ setelah dituntun |

**Kesalahan pertama learner:** dia menunjuk `if (pesanan.diskon)` karena labelnya tidak
ada. Padahal justru **itu yang membuat kode jalan** — `if (undefined)` = `false`, blok
dilewati.

**Pertanyaan yang membuka:** *"kalau `diskon` itu persen, apa yang terjadi?"*

Learner lalu menjawab `16000000 - 10 = 14400000` — dia menghitung **yang seharusnya**,
bukan **yang tertulis**. Setelah diminta menghitung literal, jawabannya `15999990`, dan
dia langsung melihat masalahnya.

**Pelajaran:** learner cenderung menjawab "hasil yang benar" padahal soal meminta "hasil
yang terjadi". Ini pola yang sama dengan soal VERIFY 25 Nov dan 29 Nov.

---

## Catatan gaya penulisan

Learner sempat menegur:

> *"cuma karena beda teks dan tampilan padahal isi dan semuanya sama saja, semua orang
> punya selera dan cara ngoding sendiri"*

**Benar** untuk proyek pribadi. **Tidak benar** untuk tugas berspesifikasi atau API yang
dipakai orang lain — di sana teks adalah **kontrak**, bukan selera.

Yang benar kalau spesifikasi terasa buruk: **bilang**, jangan diam-diam beda.
