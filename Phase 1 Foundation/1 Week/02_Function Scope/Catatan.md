# Functions & Scope

**Status:** belum mulai
**Mulai:** -
**Selesai:** -

## Goal

Memahami **di mana** sebuah variabel bisa dipakai, dan **kenapa**.

Day 5 sudah mengajarkan cara **membuat** fungsi. Folder ini menjawab pertanyaan yang
tersisa: kalau ada dua variabel bernama sama, yang mana yang dipakai?

---

## Kenapa folder ini ada

Di Day 5, learner sudah bertemu masalah ini tanpa namanya:

```javascript
let skor = 100;

function ubahSkor() {
    let skor = 50;
}

ubahSkor();
console.log(skor);    // 100, bukan 50
```

Waktu itu jawabannya benar, tapi alasannya belum: **"`let` di dalam membuat variabel
baru"**. Itu baru setengah. Setengahnya lagi: **variabel baru itu hidup di ruang yang
berbeda**, dan ruang itu punya nama — **scope**.

---

## Topics

- [x] Konsep 1 — scope itu apa: variabel hanya hidup di dalam kurung kurawal tempat dia dibuat
- [x] Konsep 2 — scope fungsi vs scope blok (`var` vs `let`)
- [x] Konsep 3 — variabel luar bisa dibaca dari dalam fungsi
- [x] Konsep 4 — variabel dalam tidak bisa dibaca dari luar
- [x] Konsep 5 — shadowing: dua variabel nama sama, yang dalam menutupi yang luar
- [ ] Konsep 6 — closure: fungsi mengingat variabel luar setelah fungsi luar selesai

---

## Kemajuan 2026-12-03

**Konsep 1 lulus.** Empat soal:

| #   | Yang diuji                                        | Hasil                |
|-----|---------------------------------------------------|----------------------|
| 1   | dua variabel nama sama, ruang berbeda             | ✅                    |
| 2   | tanpa `let` = pakai lemari luar                   | ✅                    |
| 3   | `let` di loop = lemari baru tiap putaran          | ✅ setelah ditelusuri |
| 4   | `{ }` blok itu scope; label object bukan variabel | ✅                    |

**Yang menarik di soal 3:** learner menjawab `2`, seharusnya `0`. Setelah diminta
menelusuri, dia menemukan sendiri:

> *"ohh iyaa yaa hasilnya 0 aku baru liat ternyata di atas ada variabel total juga"*

Itu **membaca dua kali** — sekali untuk alur, sekali untuk mencari yang terlewat. Pola
yang harus diulang.

**Konsep 2 belum lulus.** Learner menjawab `10` untuk `console.log(b)` padahal `b` pakai
`let` dan sudah hilang di luar blok. Lalu dia bilang:

> *"sumpah yaa aku binggung sama var coba jelasin deh sebelum aku lanjut"*

Materi diulang dengan analogi **pagar ruangan** (bukan analogi pintu yang dipakai
pertama kali). Setelah itu learner menjalankan `Experiment/4.js` sendiri dan melihat
sendiri:

```
Budi                                       <- data.nama berubah dari dalam blok
5                                          <- var a bocor keluar
ReferenceError: b is not defined           <- let b terkurung
```

Sesi dihentikan di sini. **Konsep 2 dilanjutkan besok**, dimulai dari output itu.

---

## Kemajuan 2026-12-04 — konsep 2 lulus

Dimulai dari **bukti**, bukan materi: learner sudah menjalankan `Experiment/4.js` dan
melihat sendiri `Budi`, `5`, `ReferenceError`. Materi hanya **satu kalimat**:

> `var` tidak peduli kurung kurawal. `let` peduli.

**Hasil soal:**

| #   | Yang diuji                                 | Jawaban learner                 |     |
|-----|--------------------------------------------|---------------------------------|-----|
| 2b  | `for (let i)` dibaca di luar               | `ReferenceError`                | ✅   |
| 3a  | `var a` di dalam **fungsi** dibaca di luar | `ReferenceError`                | ✅   |
| 3b  | kenapa beda dengan soal 1                  | fungsi = batas untuk `var` juga | ✅   |
| 4a  | `var nama` dua kali                        | tidak error                     | ✅   |
| 4b  | `let umur` dua kali                        | `SyntaxError`                   | ✅   |
| 5a  | `console.log(x)` sebelum `var x`           | `undefined`                     | ✅   |
| 5b  | `console.log(y)` sebelum `let y`           | `ReferenceError`                | ✅   |
| 5c  | nama perilakunya                           | **hoisting** (setelah disebut)  | ✅   |

**Learner menjalankan sendiri** uji `var`/`let` di dalam fungsi, dan menemukan bahwa
**dua-duanya** terkurung. Itu memperbaiki kesan sebelumnya bahwa `var` selalu bocor.

**Pertanyaan learner yang bagus:**

> *"kenapa `var` selalu bisa berjalan? ini keren banget. dan apakah nanti saat bekerja
> membuat assignment variabel menggunakan `var` atau `const` atau `let`? dan kapan
> digunakan?"*

Dijawab: `var` permisif karena dibuat 1995 dalam 10 hari untuk hal kecil — permisifnya
**cacat desain**, bukan fitur. Aturan kerja: **`const` dulu, `let` kalau perlu, `var`
jangan.** Cara memutuskan: tanya *"apakah variabel ini akan diisi ulang?"*

**Cara mengajar yang berhasil hari ini:** satu kalimat, satu contoh, satu tabel. Learner
langsung paham — beda jauh dengan 3 Desember yang materinya enam sub-bagian sekaligus.

---

## Kemajuan 2026-12-04 — konsep 3 lulus

Materi satu contoh, satu tabel. Hasil: **13 dari 13 benar**, tanpa koreksi berarti.

| #   | Yang diuji                               | Jawaban learner             |     |
|-----|------------------------------------------|-----------------------------|-----|
| 1   | baca variabel luar (`pajak`)             | `11000`                     | ✅   |
| 2   | ubah variabel luar = side effect         | `10`, sebut side effect     | ✅   |
| 3   | variabel dalam tidak bisa dibaca luar    | `42`, lalu `ReferenceError` | ✅   |
| 4   | dibaca saat **dijalankan**, bukan dibuat | `Yasin` lalu `Budi`         | ✅   |
| 5   | pure vs impure                           | pilih versi B               | ✅   |

**Soal 4 adalah yang paling penting.** Learner menjawab benar dan alasannya tepat, tapi
belum punya namanya. Ditambahkan: fungsi **tidak menyalin nilai** — dia mengingat
**lokasi** variabel, lalu membaca isinya **saat dipanggil**.

Itu fondasi untuk **closure** (konsep 6). Kalau learner tidak paham ini, closure akan
terasa seperti sihir.

**Soal 5:** learner menyebut sendiri *"tidak memakai side effect yang bisa membahayakan
data di sistem"* dan *"di bagian ini lah kita bisa pakai function lebih efektif"*.
Diberi istilahnya: **pure function** vs **impure function**.

> Di backend nanti, hampir semua fungsi harus **pure** — karena fungsi yang mengubah data
> luar adalah sumber bug terbesar di sistem besar.

---

## Kemajuan 2026-12-04 (malam) — konsep 4 dan 5 lulus

### Konsep 4 — variabel dalam tidak bisa dibaca luar

**14 dari 14 benar.** Yang diuji:

| #   | Yang diuji                                    |     |
|-----|-----------------------------------------------|-----|
| 1   | `var`/`let`/`const` semua terkurung di fungsi | ✅   |
| 2   | parameter juga lokal                          | ✅   |
| 3   | tiap fungsi punya ruang sendiri               | ✅   |
| 4   | hitung jumlah variabel nama sama              | ✅   |

Learner menjawab **1b** dengan tepat: *"`var` dikunci di function, kecuali di blok
kurawal"*. Dia tidak terjebak mengira `var` selalu bocor.

### Konsep 5 — shadowing

**14 dari 14 benar.** Yang diuji:

| #   | Yang diuji                |     |
|-----|---------------------------|-----|
| 1   | dua variabel, dua ruang   | ✅   |
| 2   | shadowing -> `undefined`  | ✅   |
| 3   | tanpa `let` -> pakai luar | ✅   |
| 4   | TDZ -> `ReferenceError`   | ✅   |

**Soal 2b**, penjelasan learner:

> *"di dalam function ada variabel bernama `total` di bawahnya `console.log(total)`.
> Ini mengartikan variabel yang di bawah itu yang disebut `total`"*

Itu tepat: shadowing berlaku **sejak awal fungsi**, bukan sejak baris `let`.

**Soal 4** memperkenalkan **Temporal Dead Zone (TDZ)**. Learner menjawab
`ReferenceError` dengan benar, tapi belum punya nama untuk mekanismenya. Ditambahkan:

> `ReferenceError: Cannot access 'skor' before initialization` — bukan "not defined",
> tapi "belum diinisialisasi". Untuk `let`/`const`, TDZ berlaku dari awal blok sampai
> baris deklarasinya. `var` tidak punya TDZ — hasilnya `undefined`, dan bug lewat diam.

**Pelajaran yang ditekankan:** `let` lebih baik dari `var` karena **menghentikan**
program saat salah. `var` membiarkan bug lewat.

---

## Catatan lama untuk konsep 2

**Mulai dari `Experiment/4.js` yang sudah dijalankan learner.** Jangan ulang materi dari
nol — tunjuk outputnya, lalu tanya kenapa.

Soal yang belum dijawab, dan harus dijawab besok:

| #   | Soal                                    | Kunci                           |
|-----|-----------------------------------------|---------------------------------|
| 2b  | `for (let i...)` lalu `console.log(i)`  | `ReferenceError`                |
| 3a  | `var a` di dalam fungsi, dibaca di luar | `ReferenceError`                |
| 3b  | kenapa beda dengan soal 1               | fungsi = batas untuk `var` juga |
| 4a  | `var nama` dua kali                     | tidak error                     |
| 4b  | `let umur` dua kali                     | `SyntaxError`                   |
| 5a  | `console.log(x)` sebelum `var x = 10`   | `undefined`                     |
| 5b  | `console.log(y)` sebelum `let y = 20`   | `ReferenceError`                |
| 5c  | nama perilakunya                        | **hoisting**                    |

---

## Batas folder ini

**Diajarkan di sini:** scope blok, scope fungsi, shadowing, closure dasar.

**TIDAK diajarkan di sini:**

| Topik                     | Kapan                      |
|---------------------------|----------------------------|
| `this`                    | minggu 4 (object advanced) |
| Arrow function dan `this` | minggu 4                   |
| Hoisting mendalam         | minggu 4                   |
| IIFE                      | tidak dijadwalkan          |
| Module scope              | minggu 6 (Node.js)         |

Alasannya: `this` dan hoisting butuh pemahaman object dan eksekusi konteks. Kalau
diajarkan sekarang, learner akan menghafal tanpa bisa menjelaskan.

---

## Urutan yang direncanakan

| #   | Konsep                 | Perkiraan |
|-----|------------------------|-----------|
| 1   | scope itu apa          | 1 hari    |
| 2   | `var` vs `let` di blok | 1 hari    |
| 3   | baca dari dalam        | 1 hari    |
| 4   | tidak bisa dari luar   | 1 hari    |
| 5   | shadowing              | 1 hari    |
| 6   | closure dasar          | 2 hari    |

**±7 hari.** Tapi ini perkiraan, bukan target. Yang menentukan: kapan gerbang lulus.

---

## Yang sudah diketahui learner

Dari Day 5 dan Day 6:

| #   | Sudah bisa                                       |
|-----|--------------------------------------------------|
| 1   | Membuat fungsi, parameter, argumen, `return`     |
| 2   | Membedakan fungsi yang dipanggil dan yang belum  |
| 3   | Tahu `let` di dalam fungsi membuat variabel baru |
| 4   | Tahu `const` mengunci variabel, bukan isi        |
| 5   | Tahu `undefined` vs `ReferenceError`             |

Yang **belum**: **kenapa** `let` di dalam membuat variabel baru, dan **di mana** batas
variabel itu.

---

## Apa yang harus dibuktikan sebelum folder ini selesai

| #   | Bukti                                                            |
|-----|------------------------------------------------------------------|
| 1   | Gerbang enam level untuk tiap konsep                             |
| 2   | Bisa menjelaskan shadowing dengan **dua angka**, bukan cuma kata |
| 3   | Bisa menulis closure sederhana dari nol                          |
| 4   | Bisa menemukan bug scope di kode orang lain                      |

---

## Catatan untuk tutor

**Jangan mulai dari definisi.** Mulai dari kode yang **hasilnya mengejutkan**, lalu
biarkan learner bingung dulu. Definisi sesudah kebingungan menempel; definisi sebelum
kebingungan menguap.

**Kesalahan learner yang akan muncul** (berdasarkan pola di `Docs/Learner/KESALAHAN.md`):

| #   | Pola                                                 | Frekuensi       |
|-----|------------------------------------------------------|-----------------|
| 1   | Mengira variabel dalam fungsi mengubah variabel luar | 2 kali (25 Nov) |
| 2   | Mengira `var` dan `let` sama                         | belum diuji     |
| 3   | Lupa bahwa parameter adalah variabel lokal           | 1 kali (25 Nov) |

**Cara menguji:** minta learner **menebak angka**, bukan menjelaskan konsep. Kalau
angkanya benar, pemahamannya ada.
