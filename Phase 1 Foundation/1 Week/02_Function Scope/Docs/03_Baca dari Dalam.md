# 03 — Variabel Luar Bisa Dibaca dari Dalam

**Konsep 3.** Diajarkan 2026-12-04. Hasil: 13 dari 13 benar.

---

## Satu kalimat

Fungsi bisa **membaca** variabel di luarnya, karena fungsi dibuat di dalam
ruang yang sama.

---

## Contoh

```javascript
const pajak = 0.1;

function hitung(harga) {
    return harga + harga * pajak;
}

console.log(hitung(10000));    // 11000
```

`pajak` tidak dikirim sebagai parameter — fungsi **mencarinya ke luar**.

---

## Tapi fungsi tidak menyalin nilai

Fungsi mengingat **lokasi** variabel, lalu membaca isinya **saat dipanggil**.

```javascript
let nama = "Yasin";

function sapa() {
    console.log("Halo " + nama);
}

sapa();          // Halo Yasin
nama = "Budi";
sapa();          // Halo Budi
```

**Fungsi yang sama, hasil berbeda** — karena yang dibaca adalah isi terkini.

Ini fondasi **closure** (konsep 6). Kalau ini belum paham, closure akan terasa
seperti sihir.

---

## Side effect

Fungsi yang **mengubah** variabel luar disebut punya **side effect**.

```javascript
let total = 0;

function tambah(n) {
    total = total + n;    // <- mengubah variabel luar
}
```

|       | Nama                | Ciri                                    |
|-------|---------------------|-----------------------------------------|
| baik  | **pure function**   | hanya memakai parameter, hanya `return` |
| buruk | **impure function** | mengubah variabel di luar dirinya       |

Versi pure:

```javascript
function tambah(total, n) {
    return total + n;
}

let hasil = 0;
hasil = tambah(hasil, 5);
hasil = tambah(hasil, 3);
```

---

## Kenapa penting di backend

Hampir semua fungsi di backend harus **pure**.

Fungsi yang mengubah data luar adalah **sumber bug terbesar** di sistem besar:
satu fungsi mengubah data yang dipakai fungsi lain, dan tidak ada yang tahu
kapan berubah.
