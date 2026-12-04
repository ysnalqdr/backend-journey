# Kunci — Kritis 01

**Diverifikasi dengan `node` 2026-12-04.**

---

## Soal 1 — dua laporan bertentangan

| #   | Jawaban                                                                            |
|-----|------------------------------------------------------------------------------------|
| 1a  | "diklik 5 kali, tidak ada apa-apa" — **tanpa bukti**                               |
| 1b  | "data tersimpan" — **bukti**, bisa diperiksa                                       |
| 1c  | **Tidak tentu.** Bisa jadi keduanya benar di kondisi berbeda                       |
| 1d  | kurang: browser apa, jam berapa, akun siapa, data apa, apakah ada error di console |

**Yang penting:** dua laporan yang **kelihatan** bertentangan sering bukan bertentangan.
Bisa jadi:

| Kemungkinan  | Penjelasan                                |
|--------------|-------------------------------------------|
| beda browser | A pakai Safari, B pakai Chrome            |
| beda data    | data A punya karakter khusus yang merusak |
| beda waktu   | server sedang down saat A mencoba         |
| beda akun    | akun A tidak punya izin simpan            |

**Kesalahan paling umum:** langsung percaya salah satu, lalu menutup laporan yang lain.

---

## Soal 2 — klaim tanpa bukti

| #   | Jawaban                                                                     |
|-----|-----------------------------------------------------------------------------|
| 2a  | "`for` lambat, `map` lebih cepat"                                           |
| 2b  | **tidak ada**                                                               |
| 2c  | Bisa — **ukur**. Jalankan dua versi dengan data yang sama, bandingkan waktu |
| 2d  | "lambat itu berapa milidetik?", "datanya berapa banyak?", "sudah diukur?"   |

**Yang perlu kamu tahu:** `map` **bukan** versi lebih cepat dari `for`. `map` membuat
array baru, dan itu **lebih banyak kerja**, bukan lebih sedikit.

Kalau ada yang bilang "`map` lebih cepat", yang benar kemungkinan: **lebih mudah
dibaca**, bukan lebih cepat.

| Klaim                    | Benar?                              |
|--------------------------|-------------------------------------|
| `map` lebih mudah dibaca | ✅ sering benar                      |
| `map` lebih cepat        | ❌ **tidak** — biasanya lebih lambat |

**Pelajaran:** "lebih modern" ≠ "lebih cepat". Itu dua klaim berbeda, dan yang kedua
butuh **pengukuran**.

---

## Soal 3 — yang tidak ada

**Output sebenarnya: `-50000`**

| #   | Jawaban                                                                        |
|-----|--------------------------------------------------------------------------------|
| 3a  | `-50000`                                                                       |
| 3b  | **tidak ada error**                                                            |
| 3c  | **tidak ada pemeriksaan** bahwa `persen` masuk akal (0–100)                    |
| 3d  | karena `150` itu mustahil untuk diskon, tapi fungsi menerimanya tanpa bertanya |

**Kenapa berbahaya:** kalau ini masuk ke struk, pelanggan melihat **harga negatif**.
Artinya toko **membayar** pelanggan.

Dan yang paling berbahaya: **tidak ada yang berbunyi**. Tidak error, tidak `NaN` —
cuma angka negatif.

**Perbaikan:**

```javascript
function hitungDiskon(harga, persen) {
    if (persen < 0 || persen > 100) {
        throw new Error("Persen diskon harus 0-100, dapat: " + persen);
    }
    return harga - (harga * persen / 100);
}
```

**Pelajaran:** yang paling berbahaya bukan kode yang salah — tapi **penjagaan yang
tidak ada**.

---

## Soal 4 — kapan berhenti

| #   | Jawaban                                                                            |
|-----|------------------------------------------------------------------------------------|
| 4a  | **tidak cukup**                                                                    |
| 4b  | minta: langkah reproduksi, angka stok awal, jumlah permintaan, waktu kejadian, log |
| 4c  | memperbaiki hal yang salah, atau memperbaiki sesuatu yang **bukan** bug            |

**Kenapa ini soal tersulit:** karena jawaban "tidak cukup" terasa seperti **gagal**.

Tapi ini yang dilakukan engineer berpengalaman:

| Pemula                          | Berpengalaman                             |
|---------------------------------|-------------------------------------------|
| terima tugas, langsung kerjakan | tanya dulu sampai jelas                   |
| hasilnya sering salah sasaran   | hasilnya tepat sekali                     |
| terlihat cepat                  | terlihat lambat, tapi **tidak mengulang** |

**Yang harus diminta, minimal tiga:**

1. Langkah persis sampai stok minus
2. Angka: stok awal berapa, permintaan berapa
3. Apakah bisa diulang, atau sekali saja
4. Log atau screenshot
5. Versi aplikasi / waktu kejadian

**Pelajaran:** bertanya bukan tanda tidak mampu. Bertanya adalah **bagian dari
pekerjaan**.

---

## Soal 5 — angka yang menipu

| #   | Jawaban                                                                                 |
|-----|-----------------------------------------------------------------------------------------|
| 5a  | `(50 - 30) / 50 × 100` = **40%** — benar                                                |
| 5b  | **tidak bisa dipertahankan**                                                            |
| 5c  | fitur yang dirilis juga turun **75%**, jadi lebih sedikit kode baru = lebih sedikit bug |
| 5d  | bug per fitur, jumlah baris kode, jumlah test, tingkat keparahan bug                    |

**Hitungan yang membongkar klaim:**

|                   | Lalu    | Kini    |
|-------------------|---------|---------|
| Bug               | 50      | 30      |
| Fitur             | 20      | 5       |
| **Bug per fitur** | **2,5** | **6,0** |

**Bug per fitur naik 2,4 kali lipat.**

Artinya: bug turun **bukan** karena kualitas naik, tapi karena **pekerjaannya jauh lebih
sedikit**.

| Yang diklaim         | Yang sebenarnya                          |
|----------------------|------------------------------------------|
| "Bug turun 40%"      | benar, tapi menyesatkan                  |
| "Kualitas meningkat" | **salah** — kualitas per fitur **turun** |

**Pelajaran:** persentase tanpa **pembagi** bisa menipu. Selalu tanya:
**"turun dibanding apa?"**

---

## Ringkas

| Soal | Kebiasaan yang diuji                              |
|------|---------------------------------------------------|
| 1    | dua laporan bertentangan belum tentu bertentangan |
| 2    | klaim butuh pengukuran, bukan keyakinan           |
| 3    | yang paling berbahaya adalah yang **tidak ada**   |
| 4    | tahu kapan berhenti dan bertanya                  |
| 5    | persentase tanpa pembagi menipu                   |

---

## Yang harus dibawa dari blok ini

| #   | Pelajaran                                                                 |
|-----|---------------------------------------------------------------------------|
| 1   | **Bukti** ≠ **laporan**. Laporan itu klaim; bukti itu yang bisa diperiksa |
| 2   | "Lebih modern" ≠ "lebih cepat". Yang kedua butuh angka                    |
| 3   | Bug paling berbahaya adalah **penjagaan yang tidak ada**                  |
| 4   | Bertanya dulu bukan lambat — itu mencegah pekerjaan diulang               |
| 5   | Selalu tanya **"dibanding apa?"** saat melihat persentase                 |

---

## Penilaian

| Soal | Nilai                                                             |
|------|-------------------------------------------------------------------|
| 1    | memisahkan bukti, sebut minimal 2 info yang kurang                |
| 2    | menolak klaim, sebut cara membuktikannya                          |
| 3    | menyebut **penjagaan yang tidak ada**, bukan cuma "hasil negatif" |
| 4    | berani menjawab "tidak cukup" + sebut 3 yang diminta              |
| 5    | menghitung bug per fitur, bukan cuma persentase                   |

**Lulus kalau 4 dari 5 benar.**

**Soal 4 wajib benar** — itu inti blok ini. Kalau kamu tetap mengerjakan tanpa bertanya,
kemampuan yang diuji belum ada, sebagus apa pun jawaban lainnya.
