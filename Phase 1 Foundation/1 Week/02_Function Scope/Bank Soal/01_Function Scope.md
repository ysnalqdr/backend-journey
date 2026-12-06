# Bank Soal — Function Scope

**Folder:** `02_Function Scope/Exercises/`
**Dibuat:** 2026-12-06

Jawaban konsep 1-5 diambil dari `Catatan.md` — sesi 3 dan 4 Desember 2026.
Soal di `19_Function Scope.js` dikosongkan: dikerjakan, bukan dibaca.

---

## Konsep 1 — scope itu apa (2026-12-03)

- **1** dua variabel nama sama, ruang berbeda
  - Jawabanku: benar
- **2** tanpa `let` = pakai lemari luar
  - Jawabanku: benar
- **3** `let` di loop = lemari baru tiap putaran
  - Jawabanku: awalnya `2`, seharusnya `0`
  - Koreksi: setelah ditelusuri, learner menemukan sendiri variabel `total` di atas
- **4** `{ }` blok itu scope; label object bukan variabel
  - Jawabanku: benar

**Hasil: 4 dari 4.**

---

## Konsep 2 — var vs let (2026-12-04)

- **2b** `for (let i)` dibaca di luar
  - Jawabanku: `ReferenceError`
- **3a** `var a` di dalam fungsi, dibaca di luar
  - Jawabanku: `ReferenceError`
- **3b** kenapa beda dengan soal 1
  - Jawabanku: fungsi = batas untuk `var` juga
- **4a** `var nama` dua kali
  - Jawabanku: tidak error
- **4b** `let umur` dua kali
  - Jawabanku: `SyntaxError`
- **5a** `console.log(x)` sebelum `var x`
  - Jawabanku: `undefined`
- **5b** `console.log(y)` sebelum `let y`
  - Jawabanku: `ReferenceError`
- **5c** nama perilakunya
  - Jawabanku: hoisting

**Hasil: 8 dari 8**, setelah materi diulang dengan analogi pagar ruangan.

---

## Konsep 3 — baca dari dalam (2026-12-04)

- **1** baca variabel luar (`pajak`)
  - Jawabanku: `11000`
- **2** ubah variabel luar = side effect
  - Jawabanku: `10`, sebut side effect
- **3** variabel dalam tidak bisa dibaca luar
  - Jawabanku: `42`, lalu `ReferenceError`
- **4** dibaca saat dijalankan, bukan dibuat
  - Jawabanku: `Yasin` lalu `Budi`
- **5** pure vs impure
  - Jawabanku: pilih versi B, sebut "tidak memakai side effect"

**Hasil: 13 dari 13.**

---

## Konsep 4 — tidak bisa dari luar (2026-12-04)

- **1** `var`/`let`/`const` semua terkurung di fungsi
  - Jawabanku: benar, sebut "`var` dikunci di function, kecuali di blok kurawal"
- **2** parameter juga lokal
  - Jawabanku: benar
- **3** tiap fungsi punya ruang sendiri
  - Jawabanku: benar
- **4** hitung jumlah variabel nama sama
  - Jawabanku: benar

**Hasil: 14 dari 14.**

---

## Konsep 5 — shadowing (2026-12-04)

- **1** dua variabel, dua ruang
  - Jawabanku: benar
- **2** shadowing lalu `undefined`
  - Jawabanku: benar, "variabel yang di bawah itu yang disebut `total`"
- **3** tanpa `let` lalu pakai luar
  - Jawabanku: benar
- **4** TDZ lalu `ReferenceError`
  - Jawabanku: `ReferenceError`, lalu diberi nama TDZ

**Hasil: 14 dari 14.**

---

## `19_Function Scope.js` — 0 dari 11 terjawab

Dibuat 2026-12-06. Enam level, semua jawaban dikosongkan.

- **E1** dua variabel `total`, yang luar berisi apa?
  - Jawabanku: belum
- **E2** tanpa `let` di blok, `skor` jadi berapa?
  - Jawabanku: belum
- **E3** `var` di blok, bisa dibaca di luar?
  - Jawabanku: belum
- **M1** `var` di fungsi dibaca di luar, jenis hasilnya?
  - Jawabanku: belum
- **M2** `let i` di `for` dibaca di luar, jenis hasilnya?
  - Jawabanku: belum
- **M3** dua `var` nama sama, nilai akhirnya?
  - Jawabanku: belum
- **H1** baca sebelum `let`, jenis hasilnya?
  - Jawabanku: belum
- **H2a** nilai di dalam fungsi
  - Jawabanku: belum
- **H2b** nilai di luar fungsi
  - Jawabanku: belum
- **W1** tulis `tambah(a, b)` murni
  - Jawabanku: belum
- **V1a** jenis hasil `naikkan()`
  - Jawabanku: belum
- **V1b** `penghitung` luar setelah `let` dihapus
  - Jawabanku: belum
