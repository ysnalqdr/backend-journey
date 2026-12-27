# Trace — Week 01

Satu alur per minggu, dilacak manual. Template: `Working Skills/Templates/CodeReading.md`.

**Minggu:** 1
**Alur:** Daftar event (read-only, tanpa auth)
**Level:** 1

---

## Senin — Reading 01

File: `Working Skills/Reading/reading_01.js`

| #   | Pertanyaan          | Dugaanku            | Kenyataan                      | Cocok?   |
|-----|---------------------|---------------------|--------------------------------|----------|
| 1   | Apa yang masuk?     | 3 string, 1 boolean | sama                           | ya       |
| 2   | Apa yang keluar?    | 8 nilai             | sama                           | ya       |
| 3   | Kalau input salah?  | `valid` = `true`    | `valid` = `false`              | tidak    |
| 4   | Baris paling rapuh? | "bisa berantakan"   | promo baru diabaikan diam-diam | setengah |
| 5   | Nama yang diganti?  | `harga`, `jumlah`   | benar, kunci tidak menyebutnya | ya       |

### Re-check 27 Des — pemanasan

| #   | Pertanyaan          | Dugaanku                  | Kenyataan         | Cocok? |
|-----|---------------------|---------------------------|-------------------|--------|
| 1   | Apa yang masuk?     | 4 string, dari form       | 1 boolean + login | tidak  |
| 2   | Apa yang keluar?    | 8 nilai                   | sama              | ya     |
| 3   | Kalau input salah?  | `NaN`                     | `NaN`, `valid` 0  | ya     |
| 4   | Baris paling rapuh? | promo baru + tertimpa     | sama              | ya     |
| 5   | Nama yang diganti?  | `diskon` → `diskonPersen` | `hargaTiket`      | tidak  |

**Yang meleset:**
- `!Number.isNaN(0)` dijawab `false`. `!` (logical NOT) terlewat. Kejadian ke-2.
- Pertanyaan 4 dijawab perasaan, bukan alasan
- `valid` dihitung lalu tidak dipakai, terlewat saat membaca

**Yang masih tidak kupahami:**
- Asal data: form web vs sesi login. Semua dari form selalu string.

Hasil lengkap: `Working Skills/Reading/01_Hasil.md`

---

## Selasa — Review 01

File: `Working Skills/Review/review_01.js`

| Lapisan       | Temuan | Label |
|---------------|--------|-------|
| Design        |        |       |
| Functionality |        |       |
| Complexity    |        |       |
| Naming        |        |       |
| Style         |        |       |

**Jumlah temuan:** ___ dari 6

**Yang terlewat:**

---

## Rabu — Docs 01

File: `Working Skills/Docs/01_Cari Sendiri di MDN.md`

| Tugas | Ketemu? | Menit |
|-------|---------|-------|
| 1     |         |       |
| 2     |         |       |
| 3     |         |       |
| 4     |         |       |
| 5     |         |       |

**Dokumentasi paling membingungkan:**

---

## Kamis — Kode sendiri direview

File: `Exercises/09_Challenge.js` (pilihan soal E)

**Komentar yang kuterima:**

| #   | Label | Komentar | Setuju? |
|-----|-------|----------|---------|
| 1   |       |          |         |
| 2   |       |          |         |

**Yang kutolak, dan alasannya:**

---

## Jumat — Weekly review

**Bug ditemukan minggu ini:**

| #   | Judul | Akar masalah | Sudah diperbaiki? |
|-----|-------|--------------|-------------------|
| 1   |       |              |                   |

**Konsep yang naik status:**

**Konsep yang turun status:**

**Satu hal yang akan kuceritakan di interview dari minggu ini:**
