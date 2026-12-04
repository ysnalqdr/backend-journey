# Program

Program yang **benar-benar bisa dijalankan**, bukan latihan.

---

## Beda latihan dan program

|                         | Latihan                   | Program           |
|-------------------------|---------------------------|-------------------|
| Input                   | ditulis di dalam kode     | dari **pengguna** |
| Data                    | hilang setelah dijalankan | **disimpan**      |
| Bisa dipakai orang lain | tidak                     | **ya**            |
| Yang diajarkan          | sintaks                   | cara kerja        |

File latihan ada di `Phase 1 Foundation/.../Exercises/`. Folder ini untuk yang lain.

---

## Aturan folder ini

| #   | Aturan                                                               |
|-----|----------------------------------------------------------------------|
| 1   | Setiap program wajib menerima input (`process.argv` atau `readline`) |
| 2   | Setiap program wajib menyimpan atau membaca data (`fs`)              |
| 3   | Setiap program wajib punya `README` singkat di bagian atas file      |
| 4   | Wajib menangani input salah — bukan hanya input benar                |

`check_system.js` pemeriksaan #32 menghitung program di folder ini. Kalau nol, muncul
peringatan.

---

## Daftar program

| #   | File       | Fungsi                      | Dibuat     |
|-----|------------|-----------------------------|------------|
| 1   | `catat.js` | Pencatat pengeluaran harian | 2026-12-04 |

---

## `catat.js` — pencatat pengeluaran

```bash
node Program/catat.js tambah makan 15000
node Program/catat.js lihat
node Program/catat.js hapus 2
```

Data disimpan di `Program/data.json`.

**Yang dipakai:** variabel, `if`, `for`, fungsi, array, object, `for...in`, scope,
`Number.isNaN`, `JSON.parse`, `JSON.stringify`, `fs`.

**Yang sengaja dipakai tanpa bantuan:** semua materi Day 1–7. Tidak ada `map`, `filter`,
`reduce`, `class`, atau library luar — karena belum diajarkan.

**Input salah yang ditangani:**

| Input                    | Hasil                       |
|--------------------------|-----------------------------|
| `tambah kopi abc`        | `Jumlah harus angka`        |
| `tambah kopi -5000`      | `Jumlah harus lebih dari 0` |
| `tambah` (tanpa argumen) | `Kurang lengkap`            |
| `hapus 99`               | `Nomor tidak ada`           |

---

## Rencana program berikutnya

| #   | Ide                                | Butuh materi       |
|-----|------------------------------------|--------------------|
| 2   | Pencatat kebiasaan (habit tracker) | sudah cukup        |
| 3   | Pembaca file CSV sederhana         | `03_Array Methods` |
| 4   | API kecil dengan Express           | minggu 2           |

Program berikutnya **tidak** dibuat sebelum materi pendukungnya dipelajari.
