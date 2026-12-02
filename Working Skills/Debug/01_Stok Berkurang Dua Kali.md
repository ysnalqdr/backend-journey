# Debug 01 — Stok Berkurang Dua Kali

**Level:** 1
**Aturan:** README #32 (bug report) dan #34 (debugging 4 langkah)
**Dikerjakan:** 2026-12-02
**Hasil:** lulus — lima langkah, satu perbaikan, tanpa melihat kunci

---

## Situasi

Laporan dari user, ditulis apa adanya:

> "Aku klik tombol bayar, kagetnya stok tiket langsung berkurang dua, padahal aku cuma beli satu. Uangku kepotong sekali sih."

Kamu diminta menangani.

---

## Langkah 1 — Bug report

### Judul

> Stok berkurang 2 kali saat membeli 1 tiket

### Langkah reproduksi

> User membuka halaman utama, memilih kategori barang, lalu memilih tiket dengan jumlah 1
> saja. Setelah itu melakukan payment. Terakhir pengecekan stok di page admin.

### Harapan

> User membeli 1 tiket di berbagai katalog, stok akan berkurang 1 sesuai dengan jumlah
> tiket yang dibeli.

### Kenyataan

> User membeli 1 tiket di berbagai katalog, namun stok berkurang 2. Tapi yang dibayarkan
> oleh user tetap 1 tiket, bukan double payment.

### Dugaan penyebab

> Stok tiket berkurang 2 karena stok tiket dan jumlah beli dimulai dari 1 bukan 0.
> Dugaan ini berdasarkan report dan analogi.

**Catatan:** dugaan ini **tidak terbukti** — dan itu wajar. Dugaan awal boleh salah, yang
penting ditandai sebagai dugaan. Setelah kode dibaca, ternyata penyebabnya bukan
"mulai dari 1", tapi **baris pengurangan yang ditulis dua kali**.

**Satu hal yang membuat laporan ini kuat:** learner memisahkan *"stok berkurang 2"* dari
*"uang terpotong 1"*. Pemisahan itu yang mempersempit pencarian ke bagian stok, bukan
bagian pembayaran.

---

## Langkah 2 — Baca kode

Dibaca setelah laporan selesai.

---

## Langkah 3 — Telusuri

### 3a. Reproduce

```
pesanan dibuat, stok sekarang: 9
notifikasi terkirim
stok akhir: 8
stok seharusnya: 9
```

Perilaku di laporan user **muncul**: stok berkurang 2 padahal beli 1.

### 3b. Locate

Ada **dua** baris yang mengurangi stok:

```
21:        stok = stok - jumlahBeli;
26:        stok = stok - jumlahBeli;
```

Baris **26** yang membuatnya berkurang dua kali.

### 3c. Root cause

**Gejala:** ada dua pengurangan.

**Akar masalah:** tidak ada yang **memeriksa** bahwa stok akhir harus sama dengan
`stokAwal - jumlahBeli`. Kode dibiarkan menyimpan angka apa pun.

Jawaban learner saat ditanya apakah baris 26 perlu ada:

> "Notifikasi itu cuma log yang bisa dilihat langsung. Kalau baris itu dihapus, tidak ada
> fungsi yang hilang. **B — hapus.**"

Artinya learner memisahkan **gejala** (dua pengurangan) dari **keputusan** (baris itu
kelebihan, bukan salah isi). Itu pembedaan yang penting: kalau dia memilih "ganti isinya",
dia akan menambah kode yang tidak perlu.

**Penyebab yang paling mungkin:** baris 26 adalah **salinan** dari baris 21. Kode yang
sama ditulis dua kali, dan tidak ada yang memeriksa hasil akhirnya.

### 3d. Verifikasi

Setelah baris 26 dihapus:

```
pesanan dibuat, stok sekarang: 9
notifikasi terkirim
stok akhir: 9
stok seharusnya: 9
```

`stok akhir` = `stok seharusnya` = **9**. Dugaan terbukti.

---

## Langkah 4 — Perbaiki

Satu perubahan saja: **hapus baris 26**. Tidak ada yang lain diubah.

```javascript
if (stok >= jumlahBeli) {
    stok = stok - jumlahBeli;
    console.log("pesanan dibuat, stok sekarang:", stok);

    console.log("notifikasi terkirim");

}
```

---

## Langkah 5 — Cegah terulang

Learner menjawab:

> "Karena tidak terlihat error di kodenya, dan baru terlihat error ketika ada report
> ketika sudah berjalan sistemnya."

**Benar.** Dan itu artinya pengujian yang dipakai harus **membandingkan angka**, bukan
mencari error.

Yang bisa menangkap bug ini:

| Cara             | Bentuk                                                        |
|------------------|---------------------------------------------------------------|
| assertion        | `if (stok !== stokAwal - jumlahBeli) throw ...`               |
| tes otomatis     | `assertEquals(9, beli(10, 1))`                                |
| invariant di log | `console.log("stok seharusnya:", ...)` — ini yang ada di file |

Baris `console.log("stok seharusnya:", stokAwal - jumlahBeli)` itu **sudah** invariant.
Kalau learner menjalankan kode sebelum percaya, bug langsung kelihatan: `8` vs `9`.

---

## Yang diuji

| Kemampuan                                    | Langkah |                    |
|----------------------------------------------|---------|--------------------|
| menulis laporan dari informasi tidak lengkap | 1       | ✅                  |
| memisahkan gejala dari akar masalah          | 3c      | ✅ setelah dituntun |
| membuktikan dugaan, bukan menebak            | 3d      | ✅                  |
| memperbaiki minimal, bukan melebar           | 4       | ✅ satu baris       |
| berpikir tentang pencegahan                  | 5       | ✅                  |

---

## Catatan penilaian

**Yang benar sejak awal:**

- Laporan ditulis **lengkap lima bagian** — termasuk bagian **Kenyataan** yang awalnya
  terlewat, dan setelah diminta diisi justru jadi bagian terkuat.
- Menemukan **dua baris** pengurangan tanpa ditunjuk.
- Menghitung `stok akhir = 8` dan `stok seharusnya = 9` dengan benar.
- Perbaikan **satu baris**, tidak melebar.

**Yang perlu dituntun:**

| #   | Kesalahan                        | Penanganan                           |
|-----|----------------------------------|--------------------------------------|
| 1   | Bagian **Kenyataan** tidak diisi | diminta mengisi, jawabannya kuat     |
| 2   | Nomor baris disebut `5` dan `8`  | kode yang ditampilkan tidak bernomor |
| 3   | Dugaan "mulai dari 1 bukan 0"    | ditanya kenapa uang tidak dobel      |
| 4   | Baris 26 dikira isinya salah     | ditanya "kalau perlu, tulis apa?"    |

**Pelajaran yang dibawa learner:**

> "Aku ingin mencari variabel yang nilainya sama, lalu menelusuri semua isinya."

Itu namanya **tracing**, dan itu cara yang sah. Yang ditambahkan di sesi ini: **bandingkan
hasil dengan yang seharusnya** lebih cepat daripada menelusuri semua isi — karena satu
perbandingan langsung menunjuk ada/tidaknya bug.

---

## Bug jenis apa

**Jenis 1 — jalan tanpa error, hasilnya salah.**

|               |           |
|---------------|-----------|
| Error?        | tidak ada |
| Kode terbaca? | ya, wajar |
| Hasilnya?     | salah     |

Tidak ada yang berbunyi. Yang menangkapnya hanya perbandingan angka.
