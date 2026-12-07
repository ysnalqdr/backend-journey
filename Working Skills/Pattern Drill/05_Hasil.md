# Pattern Drill 05 — Hasil

**Dikerjakan:** 2026-11-23
**Skor:** **14/15**
**Fokus:** posisi baris — di dalam atau di luar kurung

---

## Kenapa drill ini dibuat

Dua kesalahan yang sama muncul di hari berbeda:

| #   | Kejadian     | Yang dikira                                  | Seharusnya                |
|-----|--------------|----------------------------------------------|---------------------------|
| 1   | nested loop  | `total += i` jalan sekali per putaran luar   | jalan tiap putaran dalam  |
| 2   | `reading-02` | `catatan++` di dalam `if` jalan tiap putaran | hanya kalau `if` benar    |
| 3   | `reading-02` | `const` dikira bisa berubah                  | `const` tidak bisa diubah |

Pola yang sama: **baris di dalam kurung dikira jalan di luar**, atau sebaliknya.

---

## Kunci yang dipakai

**Gambar kurungnya.** Tentukan dulu: baris ini ada di dalam `{ }` yang mana?

| Posisi         | Kapan jalan              |
|----------------|--------------------------|
| di dalam `for` | tiap putaran             |
| di dalam `if`  | hanya kalau syarat benar |
| di luar semua  | sekali saja              |

---

## Hasil

| Bagian    | Soal | Benar     |
|-----------|------|-----------|
| P1–P5     | 5    | **5/5**   |
| P6–P10    | 5    | **5/5**   |
| P11–P15   | 5    | **4/5**   |
| **Total** | 15   | **14/15** |

---

## Yang masih meleset

**P12** — `i !== 1` dibaca sebagai *"i sama dengan 2"*.

Kesalahannya: `!==` dibaca sebagai *"sama dengan"*, padahal artinya **"tidak sama
dengan"**.

| Tulis     | Arti                    |
|-----------|-------------------------|
| `i === 1` | sama dengan 1           |
| `i !== 1` | **tidak** sama dengan 1 |

---

## Dua pola yang sudah pulih

| #   | Pola                                            | Status    |
|-----|-------------------------------------------------|-----------|
| 1   | `const` dikira bisa berubah                     | **pulih** |
| 2   | baris di dalam kurung dikira jalan tiap putaran | **pulih** |

---

## Status

**14/15** · yang tersisa satu: `!==` dibaca sebagai `===`.

Perlu drill lanjutan khusus operator pembanding, atau cukup diuji ulang di re-check.

---

## Re-check 2026-12-07 — 15 dari 15

**Soal yang sama** (`pattern_drill_05.js`), dikerjakan ulang **tanpa melihat kunci**.
Jarak dari pengerjaan pertama: **14 hari**.

| Potongan | Kunci | Jawaban |     |
|----------|-------|---------|-----|
| P1       | 3     | 3       | ✅   |
| P2       | 1     | 1       | ✅   |
| P3       | 4     | 4       | ✅   |
| P4       | 0     | 0       | ✅   |
| P5       | 2     | 2       | ✅   |
| P6       | 6     | 6       | ✅   |
| P7       | 3     | 3       | ✅   |
| P8       | 2     | 2       | ✅   |
| P9       | 2     | 2       | ✅   |
| P10      | 0     | 0       | ✅   |
| P11      | 6     | 6       | ✅   |
| **P12**  | **4** | **4**   | ✅   |
| P13      | 4     | 4       | ✅   |
| P14      | 3     | 3       | ✅   |
| P15      | 6     | 6       | ✅   |

**Lulus bersih.** Interval re-check berikutnya: **4 hari** → 2026-12-11.

### Yang berubah dari 2026-11-23

Dulu **14/15** — satu salah, yaitu **P12**: `i !== 1` dibaca sebagai
"i sama dengan 2". Sekarang **benar**, dan tanpa ragu.

`i !== 1` artinya **i bukan 1** → i = 2 dan i = 3 → `total += 2` jalan dua kali → **4**.

### Tiga pola yang sekarang pulih

| Pola                                            | Kapan pulih    |
|-------------------------------------------------|----------------|
| `const` dikira bisa berubah                     | 2026-11-23     |
| baris di dalam kurung dikira jalan tiap putaran | 2026-11-23     |
| `i !== 1` dibaca "i sama dengan 2"              | **2026-12-07** |
