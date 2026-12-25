# 04 — Pengenalan Structured Query Language

**Modul:** 4 · **Item:** 7 · **Status:** sedang — 4.1 dan 4.2

---

## Konsep

**4.1 Mengenal Teori SQL**

- Sejarah SQL: 1970, E. F. Codd — model relasional, DSL/Alpha
- System R — proyek IBM
- SQUARE → SEQUEL → SQL
- Standar ANSI: 1986, 1989, 1992, 1999
- DDL: kelompok perintah untuk struktur
- DML: kelompok perintah untuk isi data
- DML: `INSERT`, `SELECT`, `UPDATE`, `DELETE`

**4.2 Data Definition Language**

- Tabel: kolom dan baris
- `CREATE TABLE`
- Tipe data pada tabel: integer, boolean, float, char
- `NULL` dan `NOT NULL`
- `DROP TABLE`
- `VIEW`: tabel virtual
- Alasan memakai VIEW: perubahan struktur, query kompleks,
  informasi sensitif
- Praktik: DB Browser for SQLite — New Database, Fields, Browse Data,
  Execute SQL

**4.3 Data Manipulation Language** — belum

**4.4 Constraints dalam SQL** — belum

**4.5 Pengenalan Diagram dalam SQL** — belum

**4.6 Rangkuman** — belum

**4.7 Kuis** — belum

---

## Istilah

| Istilah        | Arti singkat                                 |
|----------------|----------------------------------------------|
| DDL            | perintah untuk membangun struktur basis data |
| DML            | perintah untuk memanipulasi isi data         |
| `CREATE TABLE` | membuat tabel                                |
| `DROP TABLE`   | menghapus tabel                              |
| `CREATE VIEW`  | membuat tabel virtual                        |
| `NULL`         | nilai kosong                                 |
| `NOT NULL`     | kolom tidak boleh kosong                     |
| VIEW           | tabel virtual yang dibuat saat query         |
| System R       | proyek IBM — cikal bakal SQL                 |
| ANSI           | badan standar SQL                            |

---

## Refleksi

- SQL lahir dari model relasional Codd (1970), lalu lewat System R.
- Nama SQL berasal dari SEQUEL yang disingkat.
- VIEW tidak tinggal di basis data — dibuat saat query, lalu hilang.
- VIEW berguna untuk menyembunyikan kolom rahasia.

---

## Pertanyaan

- Kapan VIEW lebih baik daripada menulis query langsung?
- Apa bedanya VIEW dengan tabel biasa dari sisi performa?
- Kenapa `DROP TABLE` berbahaya?
