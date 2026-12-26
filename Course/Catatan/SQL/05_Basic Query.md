# 05 — Basic Query

**Modul:** 5 · **Item:** 15 · **Status:** sedang — 5.1 sampai 5.9 selesai

---

## Konsep

**5.1 Pengenalan Basic Query**

- Persiapan: DB Browser for SQLite
- Dataset: shinkansen_station
- `CREATE TABLE` minimal 10 baris
- Kolom: station_name, shinkansen_line, year, prefecture,
  distance_from_tokyo, company
- `NOT NULL` pada kolom wajib

**5.2 INSERT**

- `INSERT INTO` — menambah baris baru
- `VALUES` — urutan harus sama dengan urutan kolom
- Tipe numerik: `NUMERIC`, `DECIMAL`

**5.3 SELECT & FROM**

- `SELECT * FROM tabel;` — semua kolom
- `SELECT kolom FROM tabel;` — kolom tertentu
- Titik koma menandai query selesai

**5.4 WHERE**

- Numeric — tanpa tanda petik
- Non-numeric — dengan tanda petik tunggal

**5.5 AND, OR, NOT**

- Operator: `=`, `<>` / `!=`, `>`, `<`, `>=`, `<=`
- `AND` — dua kondisi harus terpenuhi
- `OR` — salah satu kondisi terpenuhi
- `NOT` — negasi
- `AND` tidak boleh memakai kolom yang sama

**5.6 LIKE**

- `%` — nol, satu, atau beberapa karakter
- `_` — satu karakter
- Pola: `'a%'`, `'%a'`, `'%or%'`, `'_r%'`, `'a_%'`, `'a__%'`, `'a%o'`

**5.7 ALIAS**

- `AS` — nama sementara untuk kolom atau tabel
- Berlaku hanya pada query itu
- Tidak mengubah basis data

**5.8 UPDATE**

- `UPDATE tabel SET kolom = nilai WHERE kondisi;`
- Tanpa `WHERE` → semua baris berubah

**5.9 ORDER BY**

- `ASC` — kecil ke besar, A ke Z
- `DESC` — besar ke kecil, Z ke A

**5.10 LIMIT** — sedang

**5.11 OFFSET** — belum

**5.12 DELETE** — belum

**5.13 Latihan Basic Query** — belum

**5.14 Rangkuman** — belum

**5.15 Kuis** — belum

---

## Istilah

| Istilah        | Arti singkat             |
|----------------|--------------------------|
| `INSERT INTO`  | menambah baris           |
| `SELECT *`     | pilih semua kolom        |
| `WHERE`        | menyaring baris          |
| `AND`          | dua kondisi harus benar  |
| `OR`           | salah satu benar         |
| `NOT`          | negasi                   |
| `LIKE`         | mencari pola             |
| `%`            | nol atau banyak karakter |
| `_`            | satu karakter            |
| `ALIAS` / `AS` | nama sementara           |
| `ORDER BY`     | mengurutkan hasil        |
| `ASC`          | naik                     |
| `DESC`         | turun                    |
| `LIMIT`        | membatasi jumlah baris   |

---

## Refleksi

- `AND` dengan kolom yang sama tidak menghasilkan apa-apa — `year = 1964 AND year = 2003` mustahil.
- `OR` boleh kolom yang sama.
- Teks pakai tanda petik tunggal; angka tidak.
- `ALIAS` hanya mengubah tampilan — bukan datanya.

---

## Pertanyaan

- Kapan `LIMIT` dipakai bersama `ORDER BY`?
- Kenapa `AND` tidak boleh kolom yang sama, tapi `OR` boleh?

---

## Praktik — DB Browser for SQLite

| Database      | Tabel              | Baris | Isi                              |
|---------------|--------------------|-------|----------------------------------|
| `Stasiun.db`  | shinkansen_station | 10    | dataset basic query              |
| `belajar.db`  | music              | 0     | latihan `UNIQUE` + `PRIMARY KEY` |
| `latihan1.db` | tabel_penumpang    | 5     | latihan `CREATE TABLE`           |

**Skema `shinkansen_station`:**

```
station_name TEXT NOT NULL
shinkansen_line TEXT NOT NULL
year INTEGER NOT NULL
prefecture TEXT NOT NULL
distance_from_tokyo NUMERIC
company TEXT
```
