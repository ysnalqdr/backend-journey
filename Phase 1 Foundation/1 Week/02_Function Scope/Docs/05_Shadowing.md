# 05 — Shadowing

**Konsep 5.** Diajarkan 2026-12-04. Hasil: 14 dari 14 benar.

---

## Satu kalimat

Kalau dua variabel bernama sama, yang **lebih dalam** menutupi yang luar.

---

## Contoh

```javascript
let total = 100;

function hitung() {
    let total = 50;
    return total;
}

console.log(hitung());    // 50
console.log(total);       // 100
```

Yang di dalam **menutupi** yang di luar — seperti bayangan. Namanya **shadowing**.

---

## Shadowing berlaku sejak awal fungsi

Ini yang menjebak:

```javascript
let total = 100;

function hitung() {
    console.log(total);    // ReferenceError
    let total = 50;
}
```

**Kenapa error?** Karena `let total` di bawah membuat `total` **milik fungsi ini**
sejak awal. Jadi `console.log(total)` membaca variabel lokal yang **belum diisi**.

Bukan membaca `total` luar yang 100.

---

## Temporal Dead Zone (TDZ)

Pesan errornya:

```
ReferenceError: Cannot access 'total' before initialization
```

Bukan "not defined", tapi **"belum diinisialisasi"**. Itu tanda TDZ.

|         | TDZ?  | Hasil baca sebelum deklarasi |
|---------|-------|------------------------------|
| `let`   | ada   | `ReferenceError`             |
| `const` | ada   | `ReferenceError`             |
| `var`   | tidak | `undefined`                  |

**`let` lebih baik dari `var`** karena **menghentikan** program saat salah.
`var` membiarkan bug lewat dengan `undefined`.

---

## Tanpa let = memakai yang luar

```javascript
let skor = 10;

function naikkan() {
    skor = skor + 5;    // tidak ada let: memakai skor luar
}

naikkan();
console.log(skor);      // 15
```

---

## Bug klasik: shadowing yang menutupi dirinya

```javascript
let penghitung = 0;

function naikkan() {
    let penghitung = penghitung + 1;    // <- bug
    return penghitung;
}
```

**Yang terjadi:** `let penghitung` di kiri membuat variabel lokal baru. Tapi sisi
kanan `penghitung + 1` membaca variabel lokal itu juga — yang masih di TDZ.

**Hasil:** `ReferenceError: Cannot access 'penghitung' before initialization`

**Perbaikan:** hapus `let`-nya.

```javascript
function naikkan() {
    penghitung = penghitung + 1;
    return penghitung;
}
```

Atau lebih baik lagi — jangan ubah variabel luar sama sekali:

```javascript
function naikkan(nilai) {
    return nilai + 1;
}
```
