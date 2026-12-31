# Reading 03 — Sistem Tiket

**Tanggal:** 2026-12-14
**Level:** 3
**Blok Working Skills:** `reading-03` — selesai
**Hasil:** 5 dari 5 — lulus

---

## Hasil per soal

| #   | Soal                                 | Hasil                                      |
|-----|--------------------------------------|--------------------------------------------|
| 1   | cari `BATAS_DISKON`                  | `3`, di `hitungDiskon`, **5 detik**        |
| 2   | lacak `hitungTotal(cariTiket(3), 5)` | `1250000` / `125000` / `25000` / `1150000` |
| 3   | fungsi mengubah vs membaca           | 9 fungsi, 1 mengubah, 7 hanya membaca      |
| 4   | bug tersembunyi                      | `catatPenjualan` tidak idempoten           |
| 5   | yang tidak ada                       | `pesan()` tidak memeriksa `null`           |

**Diverifikasi `node`:** output nyata `total Rp1150000` cocok.

---

## Tiga hal yang kutemukan sendiri

**1. Beda variabel lokal dan properti objek**

Awalnya `hitungTotal` dijawab "mengubah", karena ada `const subtotal = ...`.
Setelah ditanya *"yang ditulis itu `tiket` atau `subtotal`?"* —

|                 |                                         |
|-----------------|-----------------------------------------|
| `const x = ...` | variabel **lokal** — data tidak berubah |
| `tiket.x = ...` | properti **objek** — data berubah       |

**2. Fungsi yang memanggil pengubah, ikut jadi pengubah**

`pesan()` tidak menulis `=` sendiri, tapi memanggil `catatPenjualan()`.
Awalnya disebut "hanya membaca".

**3. Nama untuk bug yang kulihat**

Aku menyebutnya *"ketidakkonsistenan"*. Istilah backend-nya: **tidak idempoten**.

> Idempoten = operasi yang boleh dijalankan berkali-kali dengan hasil sama.

`catatPenjualan` jalan 2x → `terjual` 15, padahal seharusnya 10.

---

## Yang meleset

| #   | Yang dijawab                | Yang benar                         |
|-----|-----------------------------|------------------------------------|
| 1   | `hitungTotal` mengubah data | hanya variabel lokal               |
| 2   | `pesan` hanya membaca       | memanggil pengubah — ikut mengubah |
| 3   | "ketidakkonsistenan"        | **idempoten**                      |

---

## Yang masih tidak kupahami

Kapan sebuah fungsi yang memanggil pengubah **boleh** disebut pengubah, dan kapan
tidak — belum kupisahkan sendiri.

---

## Jatuh tempo berikutnya

Re-check 2026-12-18 — **lewat**. Perlu soal baru.
