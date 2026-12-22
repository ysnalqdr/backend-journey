# Backend Journey

Jurnal belajar backend menuju magang semester 7 (Oktober 2027).

Ini **catatan proses**, bukan portofolio. Karya yang bisa dinilai ada di repo
terpisah, dibuat mulai akhir Phase 1.

**Muhammad Yasin Al'Qadri** · semester 5 · GitHub [@ysnalqdr](https://github.com/ysnalqdr)

---

## Arah

| Item         | Isi                             |
|--------------|---------------------------------|
| Target       | Magang backend, Oktober 2027    |
| Durasi       | 48 minggu, mulai 9 Nov 2026     |
| Waktu        | 2-3 jam/hari, 5 hari/minggu     |
| Bahasa utama | Java + Spring Boot + PostgreSQL |
| Bahasa kedua | Go                              |
| Jalan masuk  | JavaScript / Node.js            |

Alasan setiap keputusan ada di `PLAN.md`. Rencana yang bentrok dengan dokumen
lain, PLAN.md yang menang.

---

## Posisi sekarang

Hari ke-44. Phase 1: **14 topik** — 2 selesai, 12 belum.
Course JavaScript: **111/111 — sertifikat terbit**. SQL: modul 2.
Program yang bisa dijalankan: 1 (`Program/catat.js`).

Peta kemajuan per phase: `PROGRESS.md`

---

## Isi repo

| Path                 | Isi                                        |
|----------------------|--------------------------------------------|
| `Phase 1 Foundation` | Materi, latihan, catatan per topik         |
| `Program/`           | Program yang benar-benar jalan, ada input  |
| `Working Skills/`    | Latihan kemampuan kerja: baca kode, review |
| `Docs/`              | Referensi, sistem, catatan kesalahan       |
| `Rencana/`           | Rencana harian                             |
| `TRAIN_LOG.md`       | Log sesi: konsep, jumlah soal, PASS/FAIL   |
| `check_system.js`    | Pemeriksa kondisi repo                     |

Folder Phase 2-4 dibuat saat minggunya dimulai, bukan sebelumnya.

---

## Menjalankan program

Perlu Node.js 20 atau lebih baru. Tanpa dependency, tanpa install.

```bash
node Program/catat.js tambah makan 15000
node Program/catat.js lihat
```

---

## Cara belajarnya

Empat hal yang membedakan repo ini dari tutorial:

1. **Prediksi dulu, jalankan kemudian.** Setiap potongan kode ditebak hasilnya
   sebelum `node` dijalankan.
2. **Enam level per konsep.** EASY, MEDIUM, HARD, WRITE, VERIFY, EXPLAIN.
   VERIFY berarti kode ditulis orang lain dan tugasnya menemukan bug.
3. **Re-check berjeda.** Konsep yang sudah lulus diuji ulang beberapa hari
   kemudian. Kalau lupa, statusnya turun.
4. **Kesalahan diberi nama.** Setiap salah dicatat menurut tujuh jenis bug di
   `Docs/Reference/BUG_TAXONOMY.md`.

Aturan lengkap cara kerja sesi ada di `Docs/System/ATURAN.md`.

---

## Status jujur

Yang sudah kuat: membaca kode, memprediksi output, mencatat pola kesalahan.

Yang belum: belum ada layanan backend, belum ada database, belum ada test
otomatis. Itu isi Phase 1 minggu 6-12 dan Phase 2.

Repo ini akan tetap berisi dokumen lebih banyak daripada kode. Itu wajar untuk
jurnal. Yang menentukan penilaian bukan repo ini, tapi tiga repo proyek di
profil.
