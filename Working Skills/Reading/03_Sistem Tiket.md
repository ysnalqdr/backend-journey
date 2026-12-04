# Reading 03 — Satu File Utuh

**Level:** 3
**Kemampuan:** menemukan satu informasi di file yang lebih panjang dari yang nyaman dibaca
**Dikerjakan:** -

---

## Kenapa level 3 ada

Dari **Dev Barometer Q2 2026**, celah paling mengejutkan yang dilaporkan junior:

> **Bekerja di codebase besar, legacy, atau tanpa dokumentasi — 20%**

Level 1 dan 2 hanya **20–50 baris**. Di kerja nyata, satu file bisa **200–2.000 baris**.

Dan engineer **tidak** membacanya semua. Yang dilakukan: **tahu ke mana harus melihat**.

---

## Beda dengan level 1 dan 2

| Level | Panjang        | Yang diminta                             |
|-------|----------------|------------------------------------------|
| 1     | 20–30 baris    | baca semua, jawab semuanya               |
| 2     | 30–50 baris    | telusuri alur data                       |
| **3** | **~120 baris** | **cari SATU jawaban, jangan baca semua** |

---

## Aturan main

| #   | Aturan                                                                     |
|-----|----------------------------------------------------------------------------|
| 1   | **Jangan jalankan** file dulu. Jawab dari membaca                          |
| 2   | **Jangan baca berurutan dari atas.** Cari dulu nama fungsi yang ditanyakan |
| 3   | Catat **menit** yang kamu habiskan                                         |
| 4   | Setelah menjawab, baru jalankan untuk memastikan                           |

---

## File

`Working Skills/Reading/reading_03.js` — sistem penjualan tiket, ~120 baris.

---

## Soal 1 — cari, jangan baca semua

Di file itu ada konstanta bernama `BATAS_DISKON`.

| #   | Pertanyaan                          |
|-----|-------------------------------------|
| 1a  | Nilainya berapa?                    |
| 1b  | Dipakai di fungsi mana?             |
| 1c  | Berapa **menit** kamu menemukannya? |

## Soal 2 — lacak satu nilai

`hitungTotal(cariTiket(3), 5)` dipanggil.

| #   | Pertanyaan     |
|-----|----------------|
| 2a  | `subtotal` = ? |
| 2b  | `diskon` = ?   |
| 2c  | `biaya` = ?    |
| 2d  | `total` = ?    |

## Soal 3 — fungsi mana yang mengubah data?

| #   | Pertanyaan                                      |
|-----|-------------------------------------------------|
| 3a  | Ada berapa fungsi di file ini? Sebutkan namanya |
| 3b  | Fungsi mana yang **mengubah** `dataTiket`?      |
| 3c  | Fungsi mana yang **hanya membaca**?             |

## Soal 4 — satu bug tersembunyi

Ada **satu** hal di file ini yang berbahaya, dan **tidak menghasilkan error**.

| #   | Pertanyaan                                                        |
|-----|-------------------------------------------------------------------|
| 4a  | Fungsi mana yang berbahaya?                                       |
| 4b  | Apa yang terjadi kalau dipanggil dua kali dengan tiket yang sama? |
| 4c  | Kenapa ini berbahaya di sistem nyata?                             |

## Soal 5 — yang tidak ada

| #   | Pertanyaan                                            |
|-----|-------------------------------------------------------|
| 5a  | Apakah `pesan()` memeriksa apakah `tiket` itu `null`? |
| 5b  | Apa yang terjadi kalau `cariTiket(99)` dipanggil?     |
| 5c  | Ini bug jenis apa?                                    |

---

## Setelah selesai

Bandingkan dengan `Working Skills/Kunci/Reading 03.md`.

---

## Yang diuji

| Kemampuan                                   | Soal |
|---------------------------------------------|------|
| mencari satu nama di file panjang           | 1    |
| melacak nilai lewat 3 fungsi                | 2    |
| memisahkan fungsi yang mengubah dan membaca | 3    |
| menemukan side effect tersembunyi           | 4    |
| menemukan yang **tidak ada**                | 5    |

---

## Catatan dari kerja nyata

Soal 1 mengukur hal yang tidak diukur latihan biasa: **berapa lama** kamu menemukan
sesuatu.

Engineer berpengalaman menemukan `BATAS_DISKON` dalam **10–20 detik** — karena dia
**mencari**, bukan membaca. Kalau kamu butuh 5 menit, artinya kamu membaca berurutan.

Itu bukan salah. Itu **cara yang bisa diperbaiki**.
