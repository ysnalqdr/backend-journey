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

- [ ] Konsep 1 — scope itu apa: variabel hanya hidup di dalam kurung kurawal tempat dia dibuat
- [ ] Konsep 2 — scope fungsi vs scope blok (`var` vs `let`)
- [ ] Konsep 3 — variabel luar bisa dibaca dari dalam fungsi
- [ ] Konsep 4 — variabel dalam tidak bisa dibaca dari luar
- [ ] Konsep 5 — shadowing: dua variabel nama sama, yang dalam menutupi yang luar
- [ ] Konsep 6 — closure: fungsi mengingat variabel luar setelah fungsi luar selesai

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
