# SYMBOLS.md

Panduan membaca simbol JavaScript. Dibaca saat menemukan simbol yang tidak dikenal.

Kolom **Dibaca** memakai Bahasa Inggris, karena itu yang dipakai saat interview.

---

## 1. Tanda baca struktur

**`( )`**
- Dibaca: parentheses / "kurung biasa"
- Fungsi: membungkus parameter, kondisi, atau mengelompokkan operasi
- Contoh: `if (stok > 0)`, `(2 + 3) * 4`

**`{ }`**
- Dibaca: braces / curly brackets / "kurung kurawal"
- Fungsi: membungkus blok kode atau object
- Contoh: `if (x) { }`, `const user = { nama: "Yasin" }`

**`[ ]`**
- Dibaca: brackets / square brackets / "kurung siku"
- Fungsi: array, atau akses elemen
- Contoh: `const list = [1, 2, 3]`, `list[0]`

**`;`**
- Dibaca: semicolon / "titik koma"
- Fungsi: mengakhiri satu perintah
- Contoh: `const x = 5;`

**`,`**
- Dibaca: comma / "koma"
- Fungsi: memisahkan item dalam daftar
- Contoh: `console.log(a, b, c)`

**`.`**
- Dibaca: dot / "titik"
- Fungsi: mengakses properti atau memanggil method
- Contoh: `user.nama`, `console.log`


---

## 2. Tanda kutip

| Simbol      | Dibaca                          | Fungsi           | `${}` bekerja? |
|-------------|---------------------------------|------------------|----------------|
| `'...'`     | single quotes / "kutip tunggal" | teks             | tidak          |
| `"..."`     | double quotes / "kutip ganda"   | teks             | tidak          |
| `` `...` `` | backticks / "backtick"          | template literal | **ya**         |

```javascript
const a = 'halo';            // teks biasa
const b = "halo";            // teks biasa, sama saja
const c = `halo ${nama}`;    // template literal, bisa sisipkan variabel
```

---

## 3. Operator penugasan (assignment)

Semua simbol ini artinya **"isi dengan"**, bukan **"sama dengan"**.

| Simbol | Dibaca        | Arti                  | Contoh      | Hasil       |
|--------|---------------|-----------------------|-------------|-------------|
| `=`    | equals        | isi variabel          | `let x = 5` | x berisi 5  |
| `+=`   | plus equals   | tambah lalu simpan    | `x += 3`    | `x = x + 3` |
| `-=`   | minus equals  | kurang lalu simpan    | `x -= 3`    | `x = x - 3` |
| `*=`   | times equals  | kali lalu simpan      | `x *= 2`    | `x = x * 2` |
| `/=`   | divide equals | bagi lalu simpan      | `x /= 2`    | `x = x / 2` |
| `%=`   | modulo equals | sisa bagi lalu simpan | `x %= 3`    | `x = x % 3` |
| `++`   | increment     | tambah satu           | `x++`       | `x += 1`    |
| `--`   | decrement     | kurang satu           | `x--`       | `x -= 1`    |

**Penting:** `=` bukan "sama dengan". `=` artinya "isi". Untuk bertanya "sama dengan", pakai `===`.

```javascript
let x = 5;          // ISI x dengan 5
if (x === 5) { }    // TANYA: apakah x sama dengan 5?
```

---

## 4. Operator perbandingan

Semua ini menghasilkan `true` atau `false`.

| Simbol | Dibaca             | Arti                    | Contoh      | Hasil   |
|--------|--------------------|-------------------------|-------------|---------|
| `===`  | triple equals      | sama nilai **dan** tipe | `5 === 5`   | `true`  |
| `!==`  | strictly not equal | beda nilai atau tipe    | `5 !== "5"` | `true`  |
| `==`   | double equals      | sama setelah konversi   | `5 == "5"`  | `true`  |
| `!=`   | not equal          | beda setelah konversi   | `5 != "5"`  | `false` |
| `>`    | greater than       | lebih besar             | `10 > 5`    | `true`  |
| `<`    | less than          | lebih kecil             | `5 < 10`    | `true`  |
| `>=`   | greater or equal   | lebih besar atau sama   | `5 >= 5`    | `true`  |
| `<=`   | less or equal      | lebih kecil atau sama   | `5 <= 5`    | `true`  |

**Aturan: pakai `===` dan `!==`. Jangan `==` dan `!=`.**

---

## 5. Operator logika

**`&&`**
- Dibaca: AND / "dan"
- Arti: benar kalau **kedua** sisi benar
- Contoh: `umur >= 17 && punyaTiket`

**`||`**
- Dibaca: OR / "atau"
- Arti: benar kalau **salah satu** benar
- Contoh: `punyaTiket || punyaUndangan`

**`!`**
- Dibaca: NOT / "bukan"
- Arti: membalik nilai
- Contoh: `!sudahLogin`

**`??`**
- Dibaca: nullish coalescing
- Arti: pakai kanan kalau kiri `null`/`undefined`
- Contoh: `stok ?? 0`


### Cara membaca `!`

`!` adalah **negasi**. Ia membalik `true` jadi `false`, dan sebaliknya.

```javascript
const sudahLogin = false;

!sudahLogin        // true   ← dibaca: "bukan sudahLogin" / "belum login"
!true              // false
!false             // true
!0                 // true   ← karena 0 falsy, dibalik jadi true
!"halo"            // false  ← karena "halo" truthy, dibalik jadi false
```

**Cara membacanya dalam kalimat:**

| Kode               | Dibaca                                           |
|--------------------|--------------------------------------------------|
| `if (!sudahLogin)` | "kalau belum login"                              |
| `if (!teks)`       | "kalau teks kosong"                              |
| `if (!stok)`       | "kalau stok tidak ada" ← **hindari untuk angka** |
| `if (stok !== 0)`  | "kalau stok bukan nol"                           |

### Cara membaca `??` (nullish coalescing)

Nama lengkapnya **nullish coalescing operator**. Dibaca: **"cadangan kalau null"**.

Kata *nullish* artinya **null-ish** = mirip null. Yang termasuk cuma dua: `null` dan `undefined`.

```javascript
stok ?? 0        // dibaca: "stok, kalau null pakai 0"
nama ?? "Tamu"   // dibaca: "nama, kalau null pakai Tamu"
```

| Kode             | Dibaca                                    |
|------------------|-------------------------------------------|
| `stok ?? 0`      | "stok, kalau null atau undefined pakai 0" |
| `nama ?? "Tamu"` | "nama, kalau null pakai Tamu"             |

**Bedanya dengan `\|\|`:** `\|\|` mengganti semua yang falsy (`0`, `""`, `false`, `NaN`). `??` hanya mengganti `null` dan `undefined`.

```javascript
const stok = 0;

stok || 100    // 100  ← stok 0 dianggap kosong, hilang
stok ?? 100    // 0    ← stok 0 dipertahankan, karena bukan null
```

**Aturan pakai:** angka dan boolean → `??`. Teks tampilan → `\|\|`.

### Cara membaca `&&` dan `\|\|`

| Kode                            | Dibaca                            |
|---------------------------------|-----------------------------------|
| `a && b`                        | "a dan b"                         |
| `a \|\| b`                      | "a atau b"                        |
| `umur >= 17 && punyaTiket`      | "umur cukup dan punya tiket"      |
| `punyaTiket \|\| punyaUndangan` | "punya tiket atau punya undangan" |

Nama lengkapnya **logical AND operator** dan **logical OR operator**.

### Tabel kebenaran `&&` dan `||`

| A     | B     | `A && B` | `A \|\| B` |
|-------|-------|----------|------------|
| true  | true  | **true** | **true**   |
| true  | false | false    | **true**   |
| false | true  | false    | **true**   |
| false | false | false    | false      |

---

## 6. Operator aritmatika

| Simbol | Dibaca                | Arti                     | Contoh   | Hasil |
|--------|-----------------------|--------------------------|----------|-------|
| `+`    | plus                  | tambah, atau gabung teks | `2 + 3`  | `5`   |
| `-`    | minus                 | kurang                   | `5 - 2`  | `3`   |
| `*`    | times / asterisk      | kali                     | `4 * 3`  | `12`  |
| `/`    | divided by / slash    | bagi                     | `10 / 2` | `5`   |
| `%`    | modulo / percent sign | sisa bagi                | `10 % 3` | `1`   |
| `**`   | exponent / power      | pangkat                  | `2 ** 3` | `8`   |

**Ingat:** `+` punya dua tugas (tambah angka atau gabung teks). `-`, `*`, `/`, `%` hanya satu tugas (hitung angka).

---

## 7. Simbol khusus

| Simbol | Dibaca               | Fungsi                    | Contoh                   |
|--------|----------------------|---------------------------|--------------------------|
| `//`   | comment              | catatan, tidak dijalankan | `// ini catatan`         |
| `${ }` | template placeholder | menyisipkan nilai ke teks | `` `Halo ${nama}` ``     |
| `? :`  | ternary              | pilih satu dari dua nilai | `x > 0 ? "ya" : "tidak"` |
| `?:`   | if-true-then, else   | lihat contoh              | —                        |

### Cara membaca ternary

```javascript
const status = umur >= 17 ? "dewasa" : "anak";
```

Bacanya:

```
umur >= 17  ?  "dewasa"  :  "anak"
    ↑            ↑          ↑
 kondisi      kalau true  kalau false
```

Kalimatnya: **"kalau umur lebih atau sama dengan 17, maka 'dewasa', kalau tidak maka 'anak'."**

---

## 8. Simbol yang akan datang

Belum dipelajari, tapi akan muncul. Jangan dihafal dulu.

| Simbol | Dibaca             | Muncul di | Fungsi                             |
|--------|--------------------|-----------|------------------------------------|
| `=>`   | arrow              | Week 02   | fungsi singkat                     |
| `...`  | spread / rest      | Week 04   | membuka isi array/object           |
| `?.`   | optional chaining  | Week 04   | akses properti yang mungkin kosong |
| `??=`  | nullish assignment | Week 04   | isi kalau masih kosong             |

---

## 9. Istilah yang sering ditanya

**`hoisting`**
- Dibaca: hoisting / "pengangkatan"
- Arti: JavaScript mengangkat **deklarasi** variabel ke atas sebelum kode dijalankan
- Akibat pada `var`: variabelnya sudah ada, tapi isinya `undefined`
- Akibat pada `let`/`const`: **tidak diangkat** — akses sebelum deklarasi = `ReferenceError`
- Contoh: `console.log(x); var x = 10;` mencetak `undefined`, bukan error

**`Temporal Dead Zone` (TDZ)**
- Dibaca: temporal dead zone / "wilayah mati sementara"
- Arti: wilayah **waktu** di mana variabel `let`/`const` sudah ada tapi **belum boleh
  dipakai**
- Mulai: awal blok. Selesai: baris deklarasinya
- Contoh:
  ```javascript
  console.log(x);    // ReferenceError: Cannot access 'x' before initialization
  let x = 10;
  ```
- Kenapa ada: supaya bug **ketahuan**, bukan jadi `undefined` yang menyebar jadi `NaN`

**`scope`**
- Dibaca: scope / "ruang lingkup"
- Arti: wilayah tempat variabel hidup dan bisa diakses
- Jenis: blok `{ }`, fungsi, global

**`shadowing`**
- Dibaca: shadowing / "penutupan"
- Arti: variabel dalam dengan **nama sama** menutupi variabel luar
- Akibat: yang luar tidak terlihat selama di dalam blok itu
- Contoh: `let skor = 100;` di luar, `let skor = 50;` di dalam fungsi

**`pure function`**
- Dibaca: pure function / "fungsi murni"
- Arti: fungsi yang **tidak mengubah** apa pun di luar, dan hasilnya **selalu sama** untuk
  input yang sama
- Lawannya: **impure function** — mengubah data luar (side effect)

**`side effect`**
- Dibaca: side effect / "efek samping"
- Arti: fungsi mengubah sesuatu **di luar dirinya** — variabel luar, file, database,
  layar
- Contoh: `total = total + 5;` di dalam fungsi mengubah `total` luar

**`dead store`**
- Dibaca: dead store / "simpanan mati"
- Arti: variabel yang **diisi tapi tidak pernah dibaca**
- Contoh: `let diskon = 5;` lalu tidak dipakai lagi
- Cara menemukan: hitung berapa kali nama variabel muncul — kalau cuma sekali, itu dead
  store

---

## Cara cepat mengingat

```
=        ISI          "x = 5"        → kotak x diisi 5
===      TANYA SAMA   "x === 5"      → apakah x berisi 5?
!        BALIK        "!x"           → kebalikan dari x
&&       DAN          "a && b"       → dua-duanya harus benar
||       ATAU         "a || b"       → salah satu benar cukup
??       CADANGAN     "a ?? b"       → pakai b kalau a kosong
+        TAMBAH/GABUNG               → hati-hati, dua tugas
```

---

## Kesalahan membaca yang paling sering

| Ditulis   | Sering dibaca sebagai       | Sebenarnya                      |
|-----------|-----------------------------|---------------------------------|
| `x = 5`   | "x sama dengan 5"           | "isi x dengan 5"                |
| `x == 5`  | "x sama dengan 5"           | "apakah sama, setelah konversi" |
| `x === 5` | "sama dengan sama dengan 5" | "apakah sama, tanpa konversi"   |
| `!x`      | "tidak x"                   | "kebalikan dari x"              |
| `x != y`  | "x tidak sama dengan y"     | "apakah beda, setelah konversi" |
| `x !== y` | —                           | "apakah beda, tanpa konversi"   |
