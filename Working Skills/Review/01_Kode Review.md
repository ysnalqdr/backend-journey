# Review 01 — Hitung Diskon Pesanan

**Level:** 1
**Aturan:** README #30

---

## Cara pakai

1. Baca `review_01.js`. **Jangan jalankan.**
2. Salin `Templates/CodeReview.md` ke `Trace.md`.
3. Periksa **berurutan**: Design → Functionality → Complexity → Tests → Naming → Style.
4. Setiap temuan diberi label `[blocking]` atau `[nit]`, **beserta alasan**.
5. Baru ubah `sudahReview` jadi `true` dan jalankan, untuk membuktikan temuanmu.

---

## Konteks

Catatan: soal ini semula memakai objek (`pesanan.total`), materi minggu 4.
Diganti jadi variabel biasa pada 2026-11-20 supaya sesuai aturan #58.
Kelima bug tidak berubah.

Kode ini menghitung harga akhir pesanan tiket. Ada dua sumber diskon: kode promo dan status member.

Kode ini sudah berjalan di produksi dua minggu. Tidak ada laporan bug.

---

## Kode

```javascript
const totalPesanan = 300000;
const kodePromo = "HEMAT";
const member = false;

let diskonPersen = 0;

if (kodePromo === "HEMAT") {
    diskonPersen = 10;
}

if (member) {
    diskonPersen = 20;
}

const potongan = totalPesanan * diskonPersen / 100;
const hargaAkhir = totalPesanan - potongan;

if (hargaAkhir < 0) {
    console.log("gratis");
} else {
    console.log("bayar", hargaAkhir);
}
```

---

## Ada 5 masalah

**Design**
- Jumlah: 2
- Petunjuk: (1) dua sumber diskon — bagaimana seharusnya keduanya berhubungan? (2) ada nilai promo yang tidak ditangani sama sekali

**Functionality**
- Jumlah: 1
- Petunjuk: satu nilai yang seharusnya dibatasi, tapi tidak

**Naming**
- Jumlah: 2
- Petunjuk: (1) satu variabel menyimpan `true`/`false`, tapi namanya tidak memberi tahu itu
  (2) satu nama tidak menyebut satuannya, padahal ada dua satuan berbeda di kode ini


**Yang BUKAN masalah** — jangan ditandai, nanti dihitung salah:

- `pesanan` sebagai nama objek — sudah jelas
- `console.log` untuk output — sesuai konteks, ini skrip sederhana
- `const` pada `potongan` dan `hargaAkhir` — sudah benar
- pengecekan `hargaAkhir < 0` — perlu, walaupun tidak akan pernah terjadi dengan data ini

---

## Re-check 2026-12-05 — soal berbeda

Re-check pertama (5 Des) memakai kode berbeda: voucher `DISKON50`, `pelangganBaru`, total
`400000`. Empat masalah, tiga di antaranya **ketiadaan**.

**Percobaan 1:** learner menemukan **1 dari 4** (yang ditimpa). Tiga terlewat karena
semuanya berbentuk "tidak ada": tidak ada `else`, tidak ada `if` pembatas, tidak ada kata
satuan.

Assistant lalu mengarang soal tambahan (`bayar()`) — **learner menolak**, dan itu benar.
Soal yang tidak ada di repo tidak bisa diverifikasi. Dicatat sebagai INSTAN ke-11.

**Percobaan 2:** kembali ke soal **asli** dari file ini. Learner mencari sendiri di
`Experiment/6.js` dan menjawab ulang. Hasil:

| #   | Masalah                               |     |
|-----|---------------------------------------|-----|
| 1   | `diskonPersen` ditimpa                | ✅   |
| 2   | voucher lain tidak ditangani          | ✅   |
| 3   | `diskonPersen` tidak dibatasi         | ✅   |
| 4   | `potongan` -> `potonganRupiah`        | ✅   |
| 5   | `pelangganBaru` -> `adaPelangganBaru` | ✅   |

**Lulus 5 dari 5.**

**Yang menarik dari percobaan 2:** saat ditanya `diskonPersen = 150`, learner awalnya
menjawab `potongan = 60000` dan `totalBayar = 340000` — memakai angka `15` dari kode
sebelumnya, bukan `150`. Tapi dia menjawab `gratis` untuk output, dan **dua jawabannya
bertentangan**. Setelah diminta menghitung ulang, hasilnya `600000` dan `-200000`.

Pelajaran: jawaban yang saling bertentangan adalah **petunjuk** bahwa ada yang salah —
dan learner menemukannya sendiri setelah ditanya, bukan diberi tahu.

**Re-check berikutnya:** 2026-12-09

---

## Format jawaban

```
[blocking] baris X: <temuan>
Alasan: <kenapa ini masalah, akibatnya apa>

[nit] baris Y: <temuan>
Alasan: <kenapa>
```

---

## Komentarku

> **[blocking] baris 11-13** — `diskonPersen` ditimpa. HEMAT + member bayar 240000,
> sama dengan member saja, jadi kode promo HEMAT tidak berguna. Seharusnya 210000
> kalau dua diskon ditambahkan. Kode harus memilih aturan (ditambah, diambil terbesar,
> atau tidak digabung); sekarang hanya kebetulan mengambil yang terakhir ditulis.
>
> **[blocking] baris 7-9** — promo selain `"HEMAT"` tidak dikenali, `diskonPersen`
> tetap 0 dan pembeli bayar penuh 300000. Tidak ada error, tidak ada log, jadi tidak
> ada yang tahu promo itu gagal.
>
> **[blocking] baris 15** — `diskonPersen` tidak dibatasi 0-100. Kalau berisi 150,
> `potongan` jadi 450000, `hargaAkhir` jadi -150000, lalu tercetak `gratis` —
> data rusak berubah jadi pesanan gratis tanpa satu pun error.
>
> **[nit] baris 15** — `potongan` tidak menyebut satuannya. `diskonPersen` jelas
> memakai persen, `potongan` bisa rupiah atau persen. Usulan: `potonganRupiah`.

Dikerjakan 2026-11-21.

**False positive:** sempat menandai `console.log("gratis")` dan mengusulkan ganti nama
`totalPesanan`. Keduanya sudah dinyatakan bukan masalah di soal. Yang pertama
diperbaiki sendiri; yang kedua tetap terjadi.

**Cacat soal yang ditemukan 2026-11-21, sudah diperbaiki:** kunci N1 semula menyebut
`totalPesanan` vs `hargaAkhir` sebagai masalah, padahal daftar bukan-masalah menyebut
`totalPesanan` sudah jelas. N1 diganti jadi `member` yang boolean tapi dinamai kata benda.
Tidak ada lagi yang bertentangan.

---

## Setelah menulis komentar

1. Ubah `sudahReview` jadi `true`
2. `node review_01.js`
3. Bandingkan temuanmu dengan `Kunci/Review 01.md`

---

## Yang diuji

| Kemampuan                                     | Lapisan       |
|-----------------------------------------------|---------------|
| melihat dua diskon saling menimpa             | Design        |
| menemukan kondisi yang tidak pernah benar     | Design        |
| melihat nilai yang tidak dibatasi             | Functionality |
| membedakan nama menyesatkan dari nama panjang | Naming        |
| **tidak** menandai hal yang benar sebagai bug | Semua         |
