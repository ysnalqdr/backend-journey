# Kunci — Reading 03

**Diverifikasi dengan `node` 2026-12-04.**

---

## Soal 1 — cari, jangan baca semua

| #   | Jawaban            |
|-----|--------------------|
| 1a  | `BATAS_DISKON = 3` |
| 1b  | `hitungDiskon()`   |
| 1c  | ukur sendiri       |

**Yang diukur:** berapa lama. Engineer berpengalaman menemukan dalam **10–20 detik**
karena dia **mencari** (`Ctrl+F` atau lihat daftar fungsi), bukan membaca berurutan.

| Waktu      | Artinya                      |
|------------|------------------------------|
| < 30 detik | sudah mencari, bukan membaca |
| 1–2 menit  | membaca sebagian             |
| > 3 menit  | membaca berurutan dari atas  |

Tidak ada yang salah dengan lambat. Yang penting **tahu** mana cara yang dipakai.

---

## Soal 2 — lacak satu nilai

`hitungTotal(cariTiket(3), 5)`

| #   | Jawaban                                                              |
|-----|----------------------------------------------------------------------|
| 2a  | `subtotal` = `250000 * 5` = **`1250000`**                            |
| 2b  | `diskon` = jumlah `5 >= 3`, jadi `1250000 * 10 / 100` = **`125000`** |
| 2c  | `biaya` = `5000 * 5` = **`25000`**                                   |
| 2d  | `total` = `1250000 - 125000 + 25000` = **`1150000`**                 |

**Cocok dengan output asli:** `total Rp1150000`.

---

## Soal 3 — fungsi mana yang mengubah data?

**Ada 9 fungsi:**

```
stokTersisa, bisaDibeli, hitungSubtotal, hitungDiskon,
hitungTotal, cariTiket, catatPenjualan, pesan, laporan
```

| #   | Jawaban                                           |
|-----|---------------------------------------------------|
| 3a  | 9 fungsi                                          |
| 3b  | **`catatPenjualan()`** — mengubah `tiket.terjual` |
| 3c  | 8 sisanya hanya membaca atau menghitung           |

**Cara menemukan:** cari tanda `=` yang mengubah object. Di file ini hanya ada satu:

```javascript
function catatPenjualan(tiket, jumlah) {
    tiket.terjual = tiket.terjual + jumlah;    // <- satu-satunya yang mengubah
}
```

---

## Soal 4 — satu bug tersembunyi

| #   | Jawaban                                                                     |
|-----|-----------------------------------------------------------------------------|
| 4a  | **`pesan()`** — karena dia memanggil `catatPenjualan()`                     |
| 4b  | tiket yang sama terjual **dua kali**, stok berkurang dua kali               |
| 4c  | karena **tidak ada yang memeriksa** apakah pesanan ini sudah pernah dicatat |

**Kenapa berbahaya:**

```javascript
pesan(cariTiket(1), 2);    // terjual jadi 14
pesan(cariTiket(1), 2);    // terjual jadi 16
```

Dua kali panggil = empat tiket terjual, padahal mungkin itu **satu** pesanan yang
tombolnya diklik dua kali.

**Ini persis bug `debug-01`** — stok berkurang dua kali untuk satu pembelian. Bedanya di
sini penyebabnya bukan baris ganda, tapi **fungsi yang mengubah data dipanggil berulang**.

**Nama istilahnya:** fungsi `pesan()` punya **side effect**. Dia bukan pure function.
Dan side effect tanpa penjagaan = bug yang berulang.

**Perbaikan yang mungkin:**

| Cara           | Bentuk                                                            |
|----------------|-------------------------------------------------------------------|
| pisahkan       | `pesan()` hanya menghitung, `catatPenjualan()` dipanggil terpisah |
| idempoten      | beri `idPesanan`, tolak kalau sudah pernah dicatat                |
| validasi ulang | periksa stok **setelah** mengurangi, bukan sebelum                |

---

## Soal 5 — yang tidak ada

| #   | Jawaban                                                      |
|-----|--------------------------------------------------------------|
| 5a  | **tidak**                                                    |
| 5b  | `TypeError: Cannot read properties of null (reading 'stok')` |
| 5c  | **jenis 6** — `null` / `undefined` tidak ditangani           |

**Kode yang bermasalah:**

```javascript
function pesan(tiket, jumlah) {
    if (!bisaDibeli(tiket, jumlah)) {    // <- tiket bisa null di sini
```

`cariTiket(99)` mengembalikan `null`. Lalu `bisaDibeli(null, 1)` memanggil
`stokTersisa(null)` yang membaca `null.stok` → **TypeError**.

**Perbaikan:**

```javascript
function pesan(tiket, jumlah) {
    if (tiket === null) {
        return "Tiket tidak ditemukan";
    }
    if (!bisaDibeli(tiket, jumlah)) {
        ...
```

---

## Ringkas

| Soal | Yang diuji              | Jawaban                                 |
|------|-------------------------|-----------------------------------------|
| 1    | mencari, bukan membaca  | `BATAS_DISKON = 3`, di `hitungDiskon()` |
| 2    | lacak lewat 3 fungsi    | `1150000`                               |
| 3    | pisahkan ubah dan baca  | 9 fungsi, 1 mengubah                    |
| 4    | side effect tersembunyi | `pesan()` memanggil `catatPenjualan()`  |
| 5    | yang tidak ada          | tidak ada cek `null` → `TypeError`      |

---

## Yang harus dibawa dari blok ini

| #   | Pelajaran                                                                      |
|-----|--------------------------------------------------------------------------------|
| 1   | Di file panjang, **cari** dulu — jangan baca berurutan                         |
| 2   | Yang mengubah data biasanya **satu fungsi**, dan itu yang paling berbahaya     |
| 3   | Bug paling berbahaya adalah yang **tidak ada kodenya** — penjagaan yang hilang |
| 4   | Side effect + dipanggil berulang = bug yang sama seperti `debug-01`            |

---

## Penilaian

| Soal | Nilai                                            |
|------|--------------------------------------------------|
| 1    | menemukan + waktu                                |
| 2    | 4 angka benar                                    |
| 3    | 9 fungsi, 1 pengubah                             |
| 4    | menunjuk `pesan()` **dan** menjelaskan akibatnya |
| 5    | `TypeError`, jenis 6                             |

**Lulus kalau 4 dari 5 benar**, dan soal 4 wajib benar — itu inti blok ini.
