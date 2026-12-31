# Kritis 01 — Berpikir Kritis

**Tanggal:** 2026-12-31 (Soal 1: 2026-12-28)
**Level:** 1
**Blok Working Skills:** `kritis-01` — selesai
**Hasil:** 5 dari 5 — **lulus**

---

## Hasil per soal

| Soal | Hasil                          |
|------|--------------------------------|
| 1    | benar 4 dari 4                 |
| 2    | benar setelah dituntun         |
| 3    | benar setelah dituntun         |
| 4    | benar — **wajib benar, lulus** |
| 5    | benar 3 dari 4                 |

---

## Soal 1 — dua laporan bertentangan

| #   | Jawab                                | Cocok    |
|-----|--------------------------------------|----------|
| 1a  | hasil percobaan sendiri, klik 5 kali | setengah |
| 1b  | mencoba sendiri, data tersimpan      | ya       |
| 1c  | tidak tentu — bisa keduanya benar    | ya       |
| 1d  | tombol, data, jam, browser, tampilan | ya       |

**Yang kutemukan sendiri:** *"button simpan yang mana nih?"* — pertanyaan yang membongkar
bahwa laporan A tidak menyebut tombol spesifik.

---

## Soal 2 — klaim tanpa bukti

| #   | Jawab                             | Cocok          |
|-----|-----------------------------------|----------------|
| 2a  | "pakai map jadi lebih cepat"      | ya             |
| 2b  | tidak ada bukti, klaim sepihak    | ya             |
| 2c  | "tidak terlihat bedanya" → diukur | tidak, lalu ya |
| 2d  | data apa, jumlah, sudah di-test   | ya             |

**Yang meleset:** 2c — dijawab "tidak terlihat perbedaannya", bukan "diukur".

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

| #   | Jawab                                    | Cocok          |
|-----|------------------------------------------|----------------|
| 3a  | `-50000`                                 | ya             |
| 3b  | tidak ada error                          | ya             |
| 3c  | "output negatif" → tidak ada pemeriksaan | tidak, lalu ya |
| 3d  | tidak berbunyi kalau tidak dibaca        | ya             |

**Yang meleset:** 3c — disebut **akibatnya** (output negatif), bukan **sebabnya**
(pemeriksaan yang tidak ada).

**Catatanku sendiri:** *"diskon bisa berbentuk persen atau angka rupiah"* — nama `persen`
mengandaikan satuan yang tidak dijaga kode.

---

## Soal 4 — kapan berhenti

| #   | Jawab                                  | Cocok          |
|-----|----------------------------------------|----------------|
| 4a  | tidak cukup, harus dibuktikan dulu     | ya             |
| 4b  | screenshot, data, waktu, log server    | ya             |
| 4c  | "scalability" → memperbaiki yang salah | tidak, lalu ya |

**Yang kutemukan sendiri:** **log server** — sumber bukti yang tidak bisa dibantah user.

**Yang diajarkan:** `if (stok < 0) stok = 0` hanya menutupi gejala. Panggilan ganda tetap
terjadi — dan bugnya jadi tidak kelihatan.

---

## Soal 5 — angka yang menipu

| #   | Jawab                          | Cocok          |
|-----|--------------------------------|----------------|
| 5a  | 40%, tapi rasio fitur beda     | ya             |
| 5b  | tidak, 30 bug / 5 fitur        | ya             |
| 5c  | "kode rapuh" → fitur turun 75% | tidak, lalu ya |
| 5d  | rasio bug sebagai pembanding   | ya             |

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

| #   | Pelajaran                                    |
|-----|----------------------------------------------|
| 1   | **Bukti** bukan **laporan**                  |
| 2   | "Lebih modern" bukan "lebih cepat"           |
| 3   | Yang berbahaya: **penjagaan yang tidak ada** |
| 4   | Bertanya dulu mencegah pekerjaan diulang     |
| 5   | Selalu tanya **"dibanding apa?"**            |

---

## Jatuh tempo berikutnya

**Re-check: 2027-01-04** — soal BERBEDA, bukan soal yang sama.
