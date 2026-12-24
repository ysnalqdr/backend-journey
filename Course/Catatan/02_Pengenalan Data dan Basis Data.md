# 02 — Pengenalan Data dan Basis Data

**Modul:** 2 · **Item:** 7 · **Selesai:** 2026-12-23

---

## Konsep

- Data: pengertian
- Jenis data: kualitatif, kuantitatif
- Jenis data: terstruktur, semi terstruktur, tidak terstruktur
- Jenis data: numerik (diskrit, kontinu), kategorikal (nominal, ordinal)
- Tipe data: integer, float, character, string, boolean, array
- Dataset dan basis data: perbedaan
- Sumber dataset: Kaggle, Open Data Jabar, BPS
- Basis data relasional: tabel, baris, kolom
- Istilah: relasi, atribut, tupel, derajat, kardinalitas
- Primary key, foreign key
- Basis data nonrelasional (NoSQL)
- ACID dan BASE
- Aljabar relasional: selection, projection
- ERD: entity, atribut, relasi

---

## Istilah

| Istilah      | Arti singkat                                          |
|--------------|-------------------------------------------------------|
| Relasi       | tabel itu sendiri                                     |
| Atribut      | kolom                                                 |
| Tupel        | baris                                                 |
| Derajat      | jumlah kolom                                          |
| Kardinalitas | jumlah baris                                          |
| Primary key  | pengenal unik tiap baris                              |
| Foreign key  | kolom yang merujuk kunci tabel lain                   |
| ACID         | atomicity, consistency, isolation, durability         |
| BASE         | basically available, soft state, eventual consistency |
| Selection    | memilih baris                                         |
| Projection   | memilih kolom                                         |

---

## Refleksi

- **Materi keliru soal "semi terstruktur"** — definisi yang benar: punya
  penanda atau kunci, tetapi tidak kaku seperti tabel (JSON, XML).
- **SQL vs NoSQL bukan soal lebih cepat** — SQL modern juga bisa
  diskalakan horizontal; NoSQL tidak selalu lebih cepat.
- ACID paling jelas dengan contoh **transfer uang**.
- Analogi: basis data = pabrik, dataset = showroom.

---

## Pertanyaan

- Kapan sebaiknya memilih NoSQL, bukan SQL?
- Kenapa derajat disebut "degree" — apa hubungannya dengan matematika?
