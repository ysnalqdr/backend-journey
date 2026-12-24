# 03 — Database Management System

**Modul:** 3 · **Item:** 5 · **Selesai:** 2026-12-24

---

## Konsep

- DBMS: pengertian — perantara pengguna/aplikasi dengan basis data
- Alur: pengguna → aplikasi → DBMS → basis data
- Sejarah DBMS: 1950-an sampai 2000-an
- Jenis DBMS: hierarchical, network, relational, object-oriented
- Fungsi DBMS: 10 fungsi
- Peran DBMS di industri: 5 bidang
- DBMS client dan server
- Pilihan DBMS: MySQL, PostgreSQL, SQLite
- Alat: DB Browser for SQLite, DBeaver, HeidiSQL
- Kelompok perintah SQL: DDL, DML, DCL, TCL
- Primary key: tidak boleh kembar, tidak boleh kosong

---

## Istilah

| Istilah         | Arti singkat                          |
|-----------------|---------------------------------------|
| DBMS            | perangkat lunak pengelola basis data  |
| RDBMS           | DBMS relasional — data dalam tabel 2D |
| Hierarchical    | induk-anak, one-to-many               |
| Network         | many-to-many                          |
| Object-oriented | data sebagai objek dari kelas         |
| Client          | aplikasi pengirim query               |
| Server          | pengelola data, pengeksekusi query    |
| DDL             | CREATE, ALTER, DROP — struktur        |
| DML             | SELECT, INSERT, UPDATE, DELETE — isi  |
| DCL             | GRANT, REVOKE — hak akses             |
| TCL             | COMMIT, ROLLBACK — transaksi          |
| Serverless      | tanpa server — SQLite membaca file    |

---

## Refleksi

- **DBMS adalah perantara, bukan penyimpan** — data ada di basis data,
  DBMS yang mengelola.
- **Hierarchical vs network** paling jelas dari batasnya:
  satu anak satu induk vs many-to-many.
- **SQLite bukan "SQL kecil"** — ia beda arsitektur: tanpa server.
- **MySQL 8.0 sudah berakhir dukungannya April 2026** — untuk pemakaian baru
  pilih 8.4 LTS.
- Nomor telepon sebaiknya `TEXT` — kalau `INTEGER`, angka 0 di depan hilang.
- SQLite tidak punya `GRANT` dan `REVOKE` — DCL tidak berlaku di sana.
- Web server **bukan** server basis data.

---

## Pertanyaan

- Kenapa SQLite tidak butuh server, dan apa batasnya?
- Kapan object-oriented DBMS lebih tepat daripada relasional?
- Kenapa `PRIMARY KEY` tidak boleh `NULL`?
