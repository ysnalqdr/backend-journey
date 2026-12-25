# 04 — Pengenalan Structured Query Language

**Modul:** 4 · **Item:** 7 · **Selesai:** 2026-12-25

---

## Konsep

**4.1 Mengenal Teori SQL**

- Sejarah SQL: 1970, E. F. Codd — model relasional, DSL/Alpha
- System R — proyek IBM
- SQUARE → SEQUEL → SQL
- Standar ANSI: 1986, 1989, 1992, 1999
- DDL: kelompok perintah untuk struktur
- DML: kelompok perintah untuk isi data

**4.2 Data Definition Language**

- Tabel: kolom dan baris
- `CREATE TABLE`
- Tipe data pada tabel: integer, boolean, float, char
- `NULL` dan `NOT NULL`
- `DROP TABLE`
- `VIEW`: tabel virtual
- Alasan memakai VIEW: perubahan struktur, query kompleks,
  informasi sensitif

**4.3 Data Manipulation Language**

- `SELECT` — mengambil data; `*` = semua kolom
- `SELECT` kolom tertentu — sebut nama kolomnya
- `WHERE` — menyaring baris
- Tanda petik untuk teks, tanpa petik untuk angka
- `INSERT INTO` — memasukkan baris baru
- `DELETE FROM` — menghapus baris
- `DELETE` + `WHERE` — hapus baris tertentu
- `DELETE` vs `DROP TABLE` — baris vs struktur tabel
- `UPDATE ... SET` — mengubah nilai
- `UPDATE` tanpa `WHERE` → semua baris berubah

**4.4 Constraints dalam SQL**

- `NOT NULL` — kolom tidak boleh kosong
- `UNIQUE` — nilai tidak boleh duplikat
- `PRIMARY KEY` — unik + tidak boleh kosong
- Primary key: satu kolom atau beberapa (composite key)
- `INDEX` — mempercepat pencarian
- `CREATE INDEX`

**4.5 Pengenalan Diagram dalam SQL**

- Entity — tabel tunggal
- ERD — beberapa tabel yang saling terhubung
- Primary key dalam diagram entity

**4.6 Rangkuman** — selesai

**4.7 Kuis** — selesai

---

## Istilah

| Istilah        | Arti singkat                                 |
|----------------|----------------------------------------------|
| DDL            | perintah untuk membangun struktur basis data |
| DML            | perintah untuk memanipulasi isi data         |
| `CREATE TABLE` | membuat tabel                                |
| `DROP TABLE`   | menghapus tabel beserta strukturnya          |
| `CREATE VIEW`  | membuat tabel virtual                        |
| `NULL`         | nilai kosong — bukan nol                     |
| `NOT NULL`     | kolom tidak boleh kosong                     |
| `UNIQUE`       | nilai tidak boleh duplikat                   |
| `PRIMARY KEY`  | identitas unik tiap baris                    |
| `INDEX`        | struktur pencarian — mempercepat query       |
| Composite key  | primary key dari beberapa kolom              |
| ERD            | diagram hubungan antar tabel                 |

---

## Refleksi

- SQL lahir dari model relasional Codd (1970), lalu lewat System R.
- Nama SQL berasal dari SEQUEL yang disingkat.
- VIEW tidak tinggal di basis data — dibuat saat query, lalu hilang.
- VIEW berguna untuk menyembunyikan kolom rahasia.
- **`NULL` bukan `0`** — kosong vs bernilai.
- **`DELETE` tanpa `WHERE` menghapus seluruh isi tabel** — berbahaya.
- **`INDEX` mempercepat baca, tapi memperlambat tulis.**

---

## Pertanyaan

- Kapan VIEW lebih baik daripada menulis query langsung?
- Apa bedanya VIEW dengan tabel biasa dari sisi performa?
- Kenapa `DROP TABLE` berbahaya?
- Kapan `INDEX` justru merugikan?

---

## Yang masih sulit — catatan learner

> *"aku rasa aku benar benar masih kesusahan di materi update, delete,
> dan juga index"*

| #   | Yang sulit |
|-----|------------|
| 1   | `UPDATE`   |
| 2   | `DELETE`   |
| 3   | `INDEX`    |

**Dilatih lagi di modul 5** — karena ketiganya dipakai berulang di sana.
