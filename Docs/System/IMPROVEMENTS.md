# Improvements

Tempat menampung ide perbaikan sistem **sebelum** dikerjakan.

Tanpa file ini, setiap ide di tengah belajar langsung dieksekusi — dan belajar berhenti.

---

## Aturan

1. **Ide muncul di tengah minggu → tulis di sini, jangan langsung kerjakan** (README 23)
2. Dikerjakan hanya di akhir minggu, maksimal **20 menit**
3. Setiap item wajib dapat verdict dalam **2 minggu** (README 23b):
   - `ADOPT` — ada kegagalan nyata yang teramati
   - `DEFER` — masuk akal, tapi belum ada bukti
   - `REJECT` — menyelesaikan masalah yang tidak ada
4. Hanya **satu perubahan** boleh ditambahkan per minggu (README 23c)

---

## Menunggu verdict

**3. Hitung pola sebelum naik jadi aturan** · 2026-12-04 · **ADOPT** → README bagian "Batas aturan"

- Ide: aturan baru tidak langsung masuk README. Muncul 1× = catatan. 2× = catatan
  ditandai. **3× = baru naik jadi aturan resmi.**
- Bukti: 33 hari, 63 aturan. Dua di antaranya ("materi dipisah dari soal", "satu contoh
  satu tabel") lahir dari **satu** kejadian saja. Kalau dibiarkan, 48 minggu mencapai
  ±200 aturan — dan aturan yang tidak diingat sama saja tidak ada.
- Ditegakkan oleh `check_system.js` pemeriksaan #12: lebih dari 63 → peringatan.

---

**4. Program yang menerima input dan menyimpan data** · 2026-12-04 · **ADOPT** → folder `Program/`

- Ide: `check_system.js` menghitung "program nyata" — file `.js` yang memakai
  `process.argv` **dan** `require("fs")`. Keduanya wajib.
- Bukti: 33 hari, 7.284 baris kode, tapi **semua** masih file latihan. Belum ada satu
  program pun yang bisa dijalankan orang lain, menerima input, atau menyimpan data.
  Latihan mengajarkan sintaks; program mengajarkan cara kerja.
- Ditegakkan oleh `check_system.js` pemeriksaan #32.

---

## Pola yang belum naik jadi aturan

| Pola                                             | Muncul | Status         |
|--------------------------------------------------|--------|----------------|
| Menjawab "yang seharusnya", bukan "yang terjadi" | 2×     | tunggu 1× lagi |
| Menebak hasil padahal punya terminal             | 4×     | **sudah naik** |

---

## Sudah diputuskan

| Tanggal    | Ide                      | Verdict | Alasan                                     |
|------------|--------------------------|---------|--------------------------------------------|
| 2026-11-08 | satu konsep dalam proses | ADOPT   | utang menumpuk di Day 3                    |
| 2026-11-08 | kualitas soal            | ADOPT   | soal menguji ketelitian, bukan pemahaman   |
| 2026-12-04 | hitung pola sebelum naik | ADOPT   | 63 aturan dalam 33 hari, 2 dari 1 kejadian |
| 2026-12-04 | program nyata            | ADOPT   | 7.284 baris, nol program yang jalan        |

---

## Ditolak

| Tanggal | Ide | Alasan ditolak |
|---------|-----|----------------|
|         |     |                |

---

## Catatan

Verdict `REJECT` bukan kegagalan. Menolak ide yang tidak perlu **menghemat waktu** yang lebih baik dipakai belajar.
