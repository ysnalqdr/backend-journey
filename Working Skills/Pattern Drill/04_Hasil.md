# Pattern Drill 04 — Hasil

**Dikerjakan:** 2026-11-18
**Skor:** **20/20**
**Fokus:** memisahkan jenis bug 1 (off-by-one) dari jenis 5 (batas tidak diperiksa)

---

## Kenapa drill ini dibuat

Learner salah di nomor 13 dan 19 pada drill 03: tidak bisa memisahkan dua jenis bug
yang mirip.

| Jenis | Nama                  | Ciri                                    |
|-------|-----------------------|-----------------------------------------|
| 1     | off-by-one            | ada `[i]`, batasnya salah satu          |
| 5     | batas tidak diperiksa | tidak ada `[i]`, input tidak divalidasi |

---

## Kunci yang dipakai

**Tanya satu hal: "ada `[i]` di kode ini?"**

| Jawaban         | Jenis       |
|-----------------|-------------|
| ada `[i]`       | **jenis 1** |
| tidak ada `[i]` | **jenis 5** |

---

## Hasil

| Bagian    | Hasil     |
|-----------|-----------|
| Jenis 1   | **8/8**   |
| Jenis 5   | **4/4**   |
| Campuran  | **8/8**   |
| **Total** | **20/20** |

---

## Perubahan yang membuat lulus

Sebelumnya pertanyaannya: *"apakah ada yang rusak?"* — itu terlalu terbuka, learner
menebak.

Sesudahnya: *"apakah hasilnya sesuai maksud?"* — itu pertanyaan yang punya jawaban
tunggal, dan langsung menunjuk ke jenis bug-nya.

---

## Status

**PASS 2026-11-18** · status 3 · sudah dipindah ke tabel **Selesai** di `REVIEW_QUEUE.md`
