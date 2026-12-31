# Kritis 01 — Berpikir Kritis

**Tanggal:** 2026-12-31 (Soal 1: 2026-12-28)
**Level:** 1
**Blok Working Skills:** `kritis-01` — selesai
**Hasil:** 5 dari 5 — **lulus**

---

## Hasil per soal

| Soal | Kebiasaan yang diuji                              | Hasil                          |
|------|---------------------------------------------------|--------------------------------|
| 1    | dua laporan bertentangan belum tentu bertentangan | benar 4 dari 4                 |
| 2    | klaim butuh pengukuran, bukan keyakinan           | benar setelah dituntun         |
| 3    | yang paling berbahaya adalah yang **tidak ada**   | benar setelah dituntun         |
| 4    | tahu kapan berhenti dan bertanya                  | benar — **wajib benar, lulus** |
| 5    | persentase tanpa pembagi menipu                   | benar 3 dari 4                 |

---

## Soal 1 — dua laporan bertentangan

| #   | Jawabanku                                                                 | Kunci                                   | Cocok    |
|-----|---------------------------------------------------------------------------|-----------------------------------------|----------|
| 1a  | bukti laporan A: hasil percobaan sendiri — klik 5 kali, tidak ada apa-apa | tanpa bukti                             | setengah |
| 1b  | bukti laporan B: mencoba sendiri, data tersimpan                          | bukti, bisa diperiksa                   | ya       |
| 1c  | tidak tentu — bisa keduanya benar                                         | tidak tentu                             | ya       |
| 1d  | kurang: tombol yang mana, data apa, jam berapa, browser, tampilan         | browser, jam, akun, data, error console | ya       |

**Yang kutemukan sendiri:** *"button simpan yang mana nih?"* — pertanyaan yang membongkar
bahwa laporan A tidak menyebut tombol spesifik.

---

## Soal 2 — klaim tanpa bukti

| #   | Jawabanku                                        | Kunci                                              | Cocok          |
|-----|--------------------------------------------------|----------------------------------------------------|----------------|
| 2a  | "pakai map jadi lebih cepat"                     | "`for` lambat, `map` lebih cepat"                  | ya             |
| 2b  | **tidak ada bukti** — hanya klaim sepihak        | tidak ada                                          | ya             |
| 2c  | "tidak terlihat perbedaan waktunya" → **diukur** | bisa — ukur, data sama, bandingkan waktu           | tidak, lalu ya |
| 2d  | data apa, jumlah data, sudah di-test             | berapa milidetik, berapa banyak data, sudah diukur | ya             |

**Yang meleset:** 2c — aku menjawab "tidak terlihat perbedaannya", bukan "diukur".

**Pengukuran yang dilakukan** (data 1 juta elemen):

```
for: 40.77ms
map: 62.256ms
```

**`map` 1,5x lebih lambat** — karena membuat array baru.

| Klaim                    | Benar?    |
|--------------------------|-----------|
| `map` lebih mudah dibaca | ya        |
| `map` lebih cepat        | **tidak** |

---

## Soal 3 — yang tidak ada

| #   | Jawabanku                                                   | Kunci                                          | Cocok          |
|-----|-------------------------------------------------------------|------------------------------------------------|----------------|
| 3a  | `-50000`                                                    | `-50000`                                       | ya             |
| 3b  | tidak ada error                                             | tidak ada error                                | ya             |
| 3c  | "harga atau output negatif" → **tidak ada pemeriksaan**     | tidak ada pemeriksaan `persen` 0–100           | tidak, lalu ya |
| 3d  | tidak ada error — tidak terlihat kalau tidak dibaca kodenya | `150` mustahil, fungsi menerima tanpa bertanya | ya             |

**Yang meleset:** 3c — aku menyebut **akibatnya** (output negatif), bukan **sebabnya**
(pemeriksaan yang tidak ada).

**Catatanku sendiri:** *"diskon bisa berbentuk persen atau angka rupiah"* — nama `persen`
mengandaikan satuan yang tidak dijaga kode.

---

## Soal 4 — kapan berhenti

| #   | Jawabanku                                                         | Kunci                                 | Cocok          |
|-----|-------------------------------------------------------------------|---------------------------------------|----------------|
| 4a  | tidak cukup — harus dibuktikan dulu ke user                       | tidak cukup                           | ya             |
| 4b  | screenshot, data user, **waktu kejadian**, **log server**         | langkah, angka, waktu, log            | ya             |
| 4c  | "masalah scalability" → **memperbaiki yang salah / menutupi bug** | memperbaiki yang salah atau bukan bug | tidak, lalu ya |

**Yang kutemukan sendiri:** **log server** — sumber bukti yang tidak bisa dibantah user.

**Yang diajarkan:** `if (stok < 0) stok = 0` hanya menutupi gejala. Panggilan ganda tetap
terjadi — dan bugnya jadi tidak kelihatan.

---

## Soal 5 — angka yang menipu

| #   | Jawabanku                               | Kunci                                      | Cocok          |
|-----|-----------------------------------------|--------------------------------------------|----------------|
| 5a  | 40% — benar, tapi rasio fitur berbeda   | 40%                                        | ya             |
| 5b  | tidak — 30 bug / 5 fitur rasionya besar | tidak bisa dipertahankan                   | ya             |
| 5c  | "kodenya rapuh" → **fitur turun 75%**   | fitur turun 75%                            | tidak, lalu ya |
| 5d  | rasio bug sebagai pembanding            | bug per fitur, baris kode, test, keparahan | ya             |

**Hitungan yang kubuat sendiri:**

|                   | Lalu    | Kini    |
|-------------------|---------|---------|
| Bug               | 50      | 30      |
| Fitur             | 20      | **5**   |
| **Bug per fitur** | **2,5** | **6,0** |

**Bug per fitur naik 2,4 kali.**

**Koreksi:** fitur turun **75%** (20 → 5), bukan 70%.

---

## Yang meleset

**1. Menjawab akibat, bukan sebab.**

Soal 3c — dijawab "output negatif". Yang ditanya: apa yang **tidak ada**.
Jawabannya: **pemeriksaan**.

**2. Menjawab dengan perasaan, bukan angka.**

Soal 2c — dijawab "tidak terlihat perbedaan waktunya". Yang ditanya: **bagaimana
membuktikan**. Jawabannya: **diukur** — dan hasilnya `map` lebih lambat.

**3. Menjawab risiko dengan hal lain.**

Soal 4c — dijawab "masalah scalability". Yang ditanya: apa risiko memperbaiki tanpa bukti.
Jawabannya: **memperbaiki hal yang salah** — atau menutupi bug.

---

## Yang masih tidak kupahami

**Kenapa `map` lebih lambat** — belum kujelaskan sendiri mekanismenya.

Yang kutahu: `map` membuat array baru. Yang belum: kapan `map` tetap pilihan yang benar
meski lebih lambat.

---

## Yang harus dibawa dari blok ini

| #   | Pelajaran                                                                     |
|-----|-------------------------------------------------------------------------------|
| 1   | **Bukti** bukan **laporan**. Laporan itu klaim; bukti itu yang bisa diperiksa |
| 2   | "Lebih modern" bukan "lebih cepat". Yang kedua butuh angka                    |
| 3   | Bug paling berbahaya adalah **penjagaan yang tidak ada**                      |
| 4   | Bertanya dulu bukan lambat — itu mencegah pekerjaan diulang                   |
| 5   | Selalu tanya **"dibanding apa?"** saat melihat persentase                     |

---

## Jatuh tempo berikutnya

**Re-check: 2027-01-04** — soal BERBEDA, bukan soal yang sama.
