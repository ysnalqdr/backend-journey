# 02 — Pengenalan Data dan Basis Data

**Modul:** 2 · **Item:** 7 · **Selesai:** 2026-12-23

---

## Konsep

**Data dan jenisnya**

- Data: pengertian — keterangan yang benar dan nyata
- Data kualitatif dan kuantitatif
- Data terstruktur, tidak terstruktur, semi terstruktur
- Data numerik: diskrit, kontinu
- Data kategorikal: nominal, ordinal

**Tipe data**

- Integer, float, boolean, array, character, string

**Data, dataset, basis data**

- Perbedaan dataset dan basis data
- Analogi: basis data = hanggar, dataset = showroom
- Platform dataset: Kaggle, Open Data Jabar, BPS

**Basis data relasional**

- Tabel, baris, kolom
- Istilah: relasi, derajat, tupel, kardinalitas
- Primary key, foreign key

**Basis data nonrelasional (NoSQL)**

- Kapan memakai NoSQL
- ACID: atomicity, consistency, isolation, durability
- BASE: basically available, soft state, eventual consistent
- SQL vs NoSQL: skala vertikal vs horizontal, volume data

**Aljabar relasional**

- Unary: selection, projection
- Binary: union, intersection, set difference, cartesian product,
  join, division
- Selection: memilih baris
- Projection: memilih kolom

**ERD**

- Entity, atribut, relasi
- Entity set, relationship set

---

## Istilah

| Istilah      | Arti singkat                                         |
|--------------|------------------------------------------------------|
| Relasi       | tabel itu sendiri                                    |
| Atribut      | kolom                                                |
| Tupel        | baris                                                |
| Derajat      | jumlah kolom                                         |
| Kardinalitas | jumlah baris                                         |
| Primary key  | pengenal unik tiap baris                             |
| Foreign key  | kolom yang merujuk kunci tabel lain                  |
| ACID         | atomicity, consistency, isolation, durability        |
| BASE         | basically available, soft state, eventual consistent |
| Selection    | memilih baris                                        |
| Projection   | memilih kolom                                        |
| Unary        | operasi satu tabel                                   |
| Binary       | operasi dua tabel                                    |

---

## Refleksi

- **Materi keliru soal "semi terstruktur"** — definisi yang benar: punya
  penanda atau kunci, tetapi tidak kaku seperti tabel (JSON, XML).
- **SQL vs NoSQL bukan soal lebih cepat** — SQL modern juga bisa
  diskalakan horizontal; NoSQL tidak selalu lebih cepat.
- ACID paling jelas dengan contoh **transfer uang**.
- Analogi: basis data = hanggar, dataset = showroom.
- **"Relasi" di ERD berbeda dengan "relasi" di basis data** — di ERD itu
  hubungan antar entity, di basis data itu tabelnya sendiri.

---

## Pertanyaan

- Kapan sebaiknya memilih NoSQL, bukan SQL?
- Kenapa derajat disebut "degree" — apa hubungannya dengan matematika?
- Apa bedanya unary dan binary dalam aljabar relasional?
