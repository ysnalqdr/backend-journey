# Kritis 01 — Berpikir Kritis

**Level:** 1
**Kemampuan:** menilai klaim, memisahkan bukti dari asumsi, menolak yang tidak bisa dibuktikan
**Dikerjakan:** 2026-12-31 (Soal 1: 2026-12-28)

---

## Kenapa blok ini ada

Dari **Dev Barometer Q2 2026** (1.569 developer, 77 negara):

| Temuan                            | Angka                       |
|-----------------------------------|-----------------------------|
| Senior: kemampuan paling **tidak  | **critical thinking — 52%** |
| Skor irreplaceability (dari 11 ke | **4,11 / 5 — tertinggi**    |
| Junior: kemampuan paling penting  | **48%**                     |
| ...dibanding kemampuan AI tools   | **18%**                     |
| Senior: yang paling **hilang** da | **23,4%**                   |

**48% vs 18%.** Critical thinking hampir **tiga kali** lebih penting dari kemampuan AI.

Dan di sistem ini, selama 33 hari, kemampuan itu **tidak punya blok sama sekali**.

---

## Yang diuji

Bukan "apakah kamu pintar". Yang diuji **empat kebiasaan**:

| #   | Kebiasaan                                               |
|-----|---------------------------------------------------------|
| 1   | Memisahkan **bukti** dari **asumsi**                    |
| 2   | Menolak klaim yang tidak bisa dibuktikan                |
| 3   | Mencari **apa yang tidak ada**, bukan cuma apa yang ada |
| 4   | Tahu kapan **tidak cukup informasi** untuk menjawab     |

---

## Aturan main

1. Setiap soal punya **informasi yang tidak lengkap** — itu disengaja
2. Kalau tidak cukup, jawab **"tidak bisa ditentukan"** + sebut apa yang kurang
3. Menebak **lebih buruk** daripada menolak menjawab
4. Wajib sebut **alasannya**, bukan cuma jawabannya

---

## Soal 1 — dua laporan bertentangan

Dua orang melaporkan bug yang sama:

> **Laporan A:** "Tombol simpan tidak berfungsi sama sekali. Aku klik 5 kali, tidak ada apa-apa."
>
> **Laporan B:** "Tombol simpan berfungsi. Aku baru coba, data tersimpan."

| #   | Pertanyaan                                                         |
|-----|--------------------------------------------------------------------|
| 1a  | Apa **bukti** yang diberikan laporan A?                            |
| 1b  | Apa **bukti** yang diberikan laporan B?                            |
| 1c  | Apakah dua laporan ini benar-benar bertentangan?                   |
| 1d  | Informasi apa yang **kurang** untuk memutuskan? Sebut minimal dua. |

---

## Soal 2 — klaim tanpa bukti

Seorang teman berkata:

> "Kode ini lambat karena pakai `for` loop. Kalau diganti `map`, jadi lebih cepat."

| #   | Pertanyaan                                                   |     |
|-----|--------------------------------------------------------------|-----|
| 2a  | Apa klaimnya?                                                |     |
| 2b  | Apa buktinya?                                                |     |
| 2c  | Apakah klaim ini bisa dibuktikan? Kalau bisa, **bagaimana**? |     |
| 2d  | Apa yang seharusnya ditanyakan sebelum menerima klaim ini?   |     |

---

## Soal 3 — yang tidak ada

```javascript
function hitungDiskon(harga, persen) {
    return harga - (harga * persen / 100);
}

console.log(hitungDiskon(100000, 150));
```

| #   | Pertanyaan                            |
|-----|---------------------------------------|
| 3a  | Apa yang tercetak?                    |
| 3b  | Apakah ada error?                     |
| 3c  | Apa yang **tidak ada** di fungsi ini? |
| 3d  | Kenapa ketiadaan itu berbahaya?       |

---

## Soal 4 — kapan berhenti

Kamu disuruh memperbaiki bug: *"kadang stok jadi minus"*.

Yang kamu punya: **satu** laporan user, tanpa langkah reproduksi, tanpa angka.

| #   | Pertanyaan                                                       |
|-----|------------------------------------------------------------------|
| 4a  | Cukupkah informasi ini untuk memperbaiki bug?                    |
| 4b  | Kalau tidak, apa yang harus kamu minta dulu? Sebut minimal tiga. |
| 4c  | Kalau kamu tetap memperbaiki sekarang, apa risikonya?            |

---

## Soal 5 — angka yang menipu

Sebuah laporan internal berkata:

> "Bug menurun 40% bulan ini. Kualitas kode meningkat."

Data yang ada:

| Bulan | Bug dilaporkan | Fitur dirilis |
|-------|----------------|---------------|
| Lalu  | 50             | 20            |
| Kini  | 30             | 5             |

| #   | Pertanyaan                                                     |
|-----|----------------------------------------------------------------|
| 5a  | Benarkah bug menurun 40%? Hitung.                              |
| 5b  | Apakah kesimpulan "kualitas meningkat" bisa dipertahankan?     |
| 5c  | Apa penjelasan lain yang **sama masuk akal**-nya?              |
| 5d  | Data apa yang **kurang** untuk membuktikan kualitas meningkat? |

---

## Setelah selesai

Bandingkan dengan `Working Skills/Kunci/Kritis 01.md`.

**Hasil:** `Working Skills/Kritis/01_Hasil.md` — jawaban per soal, yang meleset, dan
jatuh tempo re-check.

---

## Yang diuji

| Kemampuan                          | Soal |
|------------------------------------|------|
| memisahkan bukti dari asumsi       | 1    |
| menolak klaim tanpa bukti          | 2    |
| mencari yang tidak ada             | 3    |
| tahu kapan berhenti                | 4    |
| angka tidak sama dengan kesimpulan | 5    |

---

## Catatan dari kerja nyata

Soal **4** adalah yang paling sulit, dan yang paling sering dilanggar.

Engineer pemula menerima tugas tidak lengkap lalu **langsung mengerjakan**. Hasilnya:
memperbaiki hal yang salah, atau memperbaiki sesuatu yang bukan bug.

Engineer berpengalaman **bertanya dulu**. Dan itu bukan lambat — itu **mencegah
pekerjaan yang harus diulang**.

Senior di survei itu menyebut kemampuan yang paling hilang dari junior:
**memecah masalah sendiri (23,4%)**. Bertanya dengan tepat adalah bagian dari itu.
