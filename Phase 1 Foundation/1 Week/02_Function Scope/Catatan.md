# Functions & Scope

**Status:** selesai — 8 dari 8 konsep
**Mulai:** 2026-12-03
**Selesai:** 2026-12-10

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
- [x] Konsep 6 — closure: fungsi mengingat variabel luar setelah fungsi luar selesai
- [x] Konsep 7 — global scope dan scope chain: bagaimana JavaScript mencari variabel
- [x] Konsep 8 — closure di dalam loop: kenapa `var` menghasilkan `3,3,3` dan `let` menghasilkan `0,1,2`

**File latihan:** `Exercises/19_Function Scope.js` — **dikosongkan 2026-12-06.**

Alasannya: versi pertama memakai `try/catch` untuk menahan error supaya file
tetap jalan. `try/catch` **tidak pernah diajarkan** — melanggar README #42/#58
(`BAHAN-DILUAR-JADWAL`).

Versi baru harus: kode asli tanpa `try/catch`, dan soal yang jawabannya error
ditaruh di akhir file atau dikomentari untuk dicoba sendiri di `Experiment/`.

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

---

## Kemajuan 2026-12-07 — konsep 1-5 diulang, gerbang dibentuk

**Latar:** `19_Function Scope.js` dikosongkan 6 Desember karena memakai `try/catch`.
Sesi ini menulis ulang dari nol.

### Hasil soal konsep 1-5 — 15 dari 15

| Konsep                 | Soal 1                    | Soal 2           | Soal 3           |
|------------------------|---------------------------|------------------|------------------|
| 1 scope itu apa        | `7`                       | `3`              | `ReferenceError` |
| 2 `var` vs `let`       | `5`                       | `ReferenceError` | `B`              |
| 3 baca dari dalam      | 2 baris                   | `8`              | `15` dan `10`    |
| 4 tidak bisa dari luar | `10` dan `ReferenceError` | `ReferenceError` | `100` dan `200`  |
| 5 shadowing            | `50` dan `100`            | `105` dan `10`   | `15`             |

Semua benar tanpa koreksi berarti. **Tidak ada yang perlu diajarkan ulang.**

### Yang paling berharga — soal 5 nomor 3

Learner menjawab **dua angka**: *"15? 10"*. Artinya dia menduga **dua baris**
tercetak, padahal `console.log` hanya satu.

Yang membuatnya sadar: **menghitung jumlah `console.log`**.

> Cara periksa yang bisa dipakai terus: sebelum menebak hasil, hitung dulu berapa
> yang dicetak.

### Bentuk file dibakukan

Tiga kali bentuk file salah dalam satu sesi:

| #   | Kejadian                                            |
|-----|-----------------------------------------------------|
| 1   | Konsep 2-5 memakai `{ }` pembungkus, konsep 1 tidak |
| 2   | Nama variabel bentrok -> `SyntaxError`              |
| 3   | Soal error dikomentari -> file berhenti di baris 34 |

Hasilnya dicatat di `Docs/Reference/FORMAT_LATIHAN.md`: dua jenis file.

| Jenis | Nama                | `exit`                      |
|-------|---------------------|-----------------------------|
| Nilai | `NN_Topic.js`       | 0                           |
| Error | `NN_Topic Error.js` | 1, bertanda `SENGAJA-ERROR` |

**Alasan dipisah:** `node` berhenti di error pertama. Satu file hanya bisa memuat
satu error.

### Dua perilaku untuk variabel yang sama

| Cara baca                | Hasil            | File |
|--------------------------|------------------|------|
| `typeof varFungsi`       | `"undefined"`    | `19` |
| `console.log(varFungsi)` | `ReferenceError` | `20` |

`typeof` aman untuk nama yang tidak ada. Baca langsung menghentikan program.

### Keadaan file sekarang

`Exercises/19_Function Scope.js` — 144 baris, 15 soal konsep, **exit 0**.
Enam penanda gerbang ada, isinya **kosong** — diisi setelah konsep 6 selesai.

`Exercises/20_Scope Error.js` — 1 soal error, bertanda `SENGAJA-ERROR`, **exit 1**.

### Yang belum

**Konsep 6 — closure.** Satu-satunya konsep tersisa di folder ini.

Dasar untuk closure sudah kuat: learner paham bahwa fungsi **tidak menyalin nilai**,
tapi membaca isi variabel **saat dipanggil** (konsep 3).

---

## Kemajuan 2026-12-09 — konsep 6 closure, materi baru

Learner menyatakan terus terang bahwa **function di dalam function** belum pernah
dipelajari. Materi tidak dilanjutkan ke soal sebelum itu dijelaskan.

### Dipecah jadi tiga bagian

| Bagian | Konsep                         | Contoh                        | Hasil |
|--------|--------------------------------|-------------------------------|-------|
| 6a     | fungsi itu nilai               | `sapa` vs `sapa()`            | ✅     |
| 6b     | fungsi mengembalikan fungsi    | `buatAngka()` → `42`          | ✅     |
| 6c     | closure memegang variabel luar | `tambah()` → `1,2,3`          | ✅     |
| 6d     | dua penghitung terpisah        | `tambahA`/`tambahB` → `1,2,1` | ✅     |

**6d awalnya salah** (`1,2,3`). Yang menyembuhkan: menghitung berapa kali
`buatPenghitung()` dipanggil.

### Kenapa closure tidak bertentangan dengan konsep 4

Konsep 4 mengajarkan variabel dalam **hilang** saat fungsi selesai. Itu tetap benar.

Yang ditambahkan: variabel hilang **kalau tidak ada lagi yang memegangnya**.
Fungsi dalam **memegang** `hitung` — jadi hidup terus.

|          |                                               |
|----------|-----------------------------------------------|
| Konsep 4 | variabel hilang kalau tidak ada yang memegang |
| Closure  | fungsi dalam memegang — jadi bertahan         |

### Status konsep 6

|                    |                                  |
|--------------------|----------------------------------|
| Materi             | ✅ paham                          |
| MEDIUM lulus (17d) | ❌ belum — MEDIUM 3 belum dijawab |

**Menurut 17d, konsep belum lulus tanpa satu MEDIUM.** Jadi konsep 6 berstatus
**materi lulus, gerbang belum**.

### Batas topik

Topik ini dimulai 2026-12-03. **Hari ini hari ke-6** — batas menurut batas #4.

**Keputusan:** besok 10 menit untuk MEDIUM 3, lalu topik ditutup. Kalau tidak
lulus, konsep 6 masuk `## Deferred` di bawah.

---

## Deferred

Belum ada. Konsep 6 akan masuk sini kalau MEDIUM 3 tidak lulus 2026-12-10.

---

## Penutupan topik — 2026-12-10

**Gerbang EASY + MEDIUM dijawab 6 dari 6, tanpa satu pun salah.**

| Gerbang  | Soal                      | Output        | Hasil |
|----------|---------------------------|---------------|-------|
| EASY 1   | blok berisi `let`         | `halo`        | ✅     |
| EASY 2   | dua blok, nama sama       | `1`, `2`      | ✅     |
| EASY 3   | fungsi baca variabel luar | `Bandung`     | ✅     |
| MEDIUM 1 | `let` di dalam, luar utuh | `50`, `100`   | ✅     |
| MEDIUM 2 | parameter menutupi luar   | `105`, `10`   | ✅     |
| MEDIUM 3 | dua penghitung terpisah   | `1`, `2`, `1` | ✅     |

Output nyata diverifikasi `node`: **32 baris, exit 0**, cocok dengan jawaban learner
seluruhnya.

### Konsep 6 lulus 17d

> *"Each concept needs at least one MEDIUM question passed."*

MEDIUM 3 adalah soal closure — **lulus**. Jadi konsep 6 **materi lulus dan gerbang lulus**.

### Keadaan akhir topik

|                |                                            |
|----------------|--------------------------------------------|
| Konsep         | 6 dari 6 lulus                             |
| File latihan   | `19_Function Scope.js` 15+3+6 soal, exit 0 |
| File error     | `20_Scope Error.js` 1 soal, exit 1 sengaja |
| Gerbang terisi | EASY + MEDIUM                              |
| Gerbang kosong | HARD, WRITE, VERIFY, EXPLAIN               |

**Gerbang HARD ke atas belum diisi.** Alasan: tiga gerbang itu butuh menggabung
dengan konsep lain (17d), dan topik ini sudah hari ke-7. Diisi saat mengulang,
bukan sekarang.

### Yang paling berharga dari topik ini

Satu kebiasaan yang menyelamatkan **tiga kali**:

> Sebelum menebak hasil, **hitung dulu** berapa yang dicetak.

| Kapan               | Yang dihitung                | Salah → benar     |
|---------------------|------------------------------|-------------------|
| Konsep 5 soal 3     | jumlah `console.log`         | `15, 10` → `15`   |
| Re-check `debug-01` | jumlah `console.log`         | 5 baris → 6 baris |
| Konsep 6d           | berapa kali fungsi dipanggil | `1,2,3` → `1,2,1` |

### Yang masih lemah

| #   | Kelemahan                                       | Bukti                        |
|-----|-------------------------------------------------|------------------------------|
| 1   | Menjawab dari ingatan, bukan dari yang tertulis | bug report untuk soal lama   |
| 2   | Tidak memisahkan gejala dari akar               | perlu dituntun di `debug-01` |
| 3   | Belum bisa menulis pencegahan                   | langkah 5 butuh tiga ronde   |

---

## Deferred

Kosong. Tidak ada konsep yang gagal 3 kali di topik ini.

---

## Koreksi 2026-12-11 — alasan pengosongan file sudah tidak berlaku

Bagian di atas menulis file `19_Function Scope.js` dikosongkan karena memakai
`try/catch`, yang "tidak pernah diajarkan — melanggar README #42/#58".

**Alasan itu sudah tidak berlaku sejak 2026-12-10.** Learner mempelajari
`try/catch` dan `finally` di course modul 6.4.

|                   | Keputusan                                                              |
|-------------------|------------------------------------------------------------------------|
| Kurikulum Journey | **tidak dipotong.** `try/catch` tetap diajarkan dengan gerbang sendiri |
| Bahan soal        | **bukan lagi** `BAHAN-DILUAR-JADWAL`                                   |

**Tapi pengosongan filenya tetap benar** — karena masalah sebenarnya bukan
`try/catch`-nya, melainkan **soal error yang menghentikan file**. Itu sudah
diselesaikan dengan memisah `20_Scope Error.js`.

**Pelajaran:** alasan sebuah keputusan bisa kedaluwarsa, sementara keputusannya
tetap benar. Kalau alasannya ditulis, ini bisa diperiksa. Kalau tidak, keputusan
yang benar akan dibuang bersama alasan yang salah.

---

## Audit kelengkapan topik — 2026-12-11

Riset MDN `Closures` dan tiga sumber lain. Hasil: **topik ini belum lengkap**
walau enam konsep pertama sudah lulus.

### Yang ada di MDN tapi belum di repo

| Bagian MDN                 | Verdict    | Alasan                                     |
|----------------------------|------------|--------------------------------------------|
| Closure scope chain        | **WAJIB**  | fondasi konsep 5 dan 6                     |
| Creating closures in loops | **WAJIB**  | bug klasik, dan muncul di `06_Async Await` |
| Practical closures         | NANTI      | lebih baik dipelajari di `09_Express Api`  |
| Emulating private methods  | NANTI      | Java punya enkapsulasi bawaan, fase 2      |
| Performance considerations | **LEWATI** | tidak relevan di 798 baris kode            |

Ditambah dari sumber lain:

| Topik        | Verdict                                      |
|--------------|----------------------------------------------|
| Global scope | **WAJIB** — belum pernah dibahas sama sekali |
| Scope chain  | **WAJIB** — belum pernah dibahas sama sekali |

### Konsep 7 — global scope dan scope chain

**Kenapa wajib:** learner sudah memakai konsep ini lima minggu tanpa tahu namanya.
Konsep 5 (shadowing) dan 6 (closure) hanya bisa **dihafal** tanpa scope chain,
tidak bisa **dijelaskan**.

**Yang diuji:** kalau `dalam` menyebut variabel yang tidak ada di dirinya,
JavaScript mencarinya ke mana? Dan kenapa hasilnya `ReferenceError`, bukan `undefined`?

### Konsep 8 — closure di dalam loop

**Kenapa wajib:** ini bug klasik JavaScript, hampir pasti ditanya saat interview,
dan **muncul persis di topik `06_Async Await`** yang akan datang.

```javascript
for (var i = 0; i < 3; i++) {
    setTimeout(function () {
        console.log(i);
    }, 100);
}
```

Mencetak `3, 3, 3` — bukan `0, 1, 2`. Ganti `var` jadi `let` → `0, 1, 2`.

**Kenapa ini penting bagi learner:** dia sudah menulis `for (let i = 0; ...)`
selama berminggu-minggu **tanpa tahu kenapa `let`, bukan `var`**.

### Yang sengaja tidak diambil

| Topik              | Alasan                                                          |
|--------------------|-----------------------------------------------------------------|
| Practical closures | abstrak kalau diajarkan sekarang; middleware Express lebih baik |
| Private methods    | JS meniru enkapsulasi; Java mengajarkannya langsung di fase 2   |
| Performance        | optimasi sebelum ada masalah adalah sumber bug baru             |

**Batas topik:** 6 hari per topik (batas #4). Topik ini sudah 9 hari. Dua konsep
tambahan, dua sesi, lalu tutup — bukan mengejar kelengkapan.

---

## Gate Log

Setiap soal yang ditanyakan, jawaban yang diberikan, dan putusannya. Tanpa ini, gerbang
tidak punya bukti.

**Aturan pencatatan:** catat **semua FAIL**. Catat PASS hanya kalau MEDIUM atau HARD.
PASS di level EASY tidak memberi informasi.

**Penomoran:** lanjut global dari `01_Js Basic` (#99) — mulai **#100**.

**Keyakinan:** aturan 40 belum dipakai di topik ini. Semua entri ditandai
`keyakinan: tidak dicatat` — apa adanya, bukan diisi dari ingatan.

**#100** · EASY · konsep 1 — scope itu apa · PASS 4/4 · 2026-12-03
- Empat soal: dua variabel nama sama, tanpa `let` = pakai luar, `let` di loop, blok `{}`
- Soal 3 dijawab `2`, seharusnya `0` — lalu menemukan sendiri setelah menelusuri
- Keyakinan: tidak dicatat

**#101** · MEDIUM · konsep 2 — `var` vs `let` · FAIL · 2026-12-03
- `console.log(b)` di luar blok dijawab `10` — padahal `b` pakai `let`, sudah hilang
- Learner: *"sumpah yaa aku binggung sama var"* — materi diulang dengan analogi pagar
- Keyakinan: tidak dicatat

**#102** · MEDIUM · konsep 2 · PASS 5/5 · 2026-12-04
- `for (let i)` di luar → `ReferenceError`; `var` di dalam fungsi → `ReferenceError`
- `var` dua kali → tidak error; `let` dua kali → `SyntaxError`
- `console.log(x)` sebelum `var x` → `undefined`; sebelum `let y` → `ReferenceError`
- Nama perilakunya: **hoisting**
- Keyakinan: tidak dicatat

**#103** · MEDIUM · konsep 3 — baca dari dalam · PASS 13/13 · 2026-12-04
- Variabel luar dibaca dari dalam; ubah variabel luar = side effect
- Variabel dalam tidak bisa dibaca luar; dibaca saat **dijalankan**, bukan dibuat
- Pure vs impure function
- Keyakinan: tidak dicatat

**#104** · MEDIUM · konsep 4 — tidak bisa dari luar · PASS 14/14 · 2026-12-04
- `var`/`let`/`const` semua terkurung di fungsi; parameter juga lokal
- Tiap fungsi punya ruang sendiri
- Keyakinan: tidak dicatat

**#105** · MEDIUM · konsep 5 — shadowing · PASS 14/14 · 2026-12-04
- Dua variabel dua ruang; shadowing → `undefined`; tanpa `let` → pakai luar
- TDZ → `ReferenceError` — `Cannot access before initialization`
- Keyakinan: tidak dicatat

**#106** · MEDIUM · konsep 1–5 diulang · PASS 15/15 · 2026-12-07
- Semua benar tanpa koreksi berarti — tidak ada yang perlu diajarkan ulang
- Soal 5 nomor 3: menjawab dua angka padahal satu `console.log`
- Keyakinan: tidak dicatat

**#107** · MEDIUM · konsep 6 — closure 6d · FAIL → PASS · 2026-12-09
- Dua penghitung terpisah: dijawab `1,2,3`, seharusnya `1,2,1`
- Menyembuhkan: menghitung berapa kali `buatPenghitung()` dipanggil — dua kali
- Keyakinan: tidak dicatat

**#108** · EASY · gerbang 6 · PASS 3/3 · 2026-12-10
- Blok berisi `let` → `halo`; dua blok nama sama → `1`, `2`; fungsi baca luar → `Bandung`
- Keyakinan: tidak dicatat

**#109** · MEDIUM · gerbang 6 · PASS 3/3 · 2026-12-10
- `let` di dalam, luar utuh → `50`, `100`
- Parameter menutupi luar → `105`, `10`
- Dua penghitung terpisah → `1`, `2`, `1` — **konsep 6 lulus 17d**
- Keyakinan: tidak dicatat

**#110** · HARD · gerbang 6 · PASS 2/2 · 2026-12-10
- Penghitung mengubah variabel luar — 3 panggilan → 3
- Dua fungsi variabel lokal nama sama
- Keyakinan: tidak dicatat

**#111** · WRITE · gerbang 6 · PASS · 2026-12-10
- `buatAkun(nama)` mengembalikan objek `{ nama, status: "aktif" }`
- Butuh empat ronde: mengembalikan fungsi, bukan objek
- Keyakinan: tidak dicatat

**#112** · VERIFY · gerbang 6 · PASS · 2026-12-10
- `hitungRata([])` → `NaN`; baris salah: `return total / daftar.length` tanpa penjaga
- **Typo `lengtah`** — kode jalan tanpa error, hasil tetap `NaN`
- Keyakinan: tidak dicatat

**#113** · EXPLAIN · gerbang 6 · PASS · 2026-12-10
- `tarik(30)` → 70; rapuh: tidak memeriksa saldo cukup → `tarik(200)` → `-130`
- Keyakinan: tidak dicatat

**#114** · EASY · konsep 7 — scope chain · PASS 3/3 · 2026-12-28
- `kota` global + `provinsi` scope `a` dibaca dari `b` → `Makassar`, `Sulawesi Selatan`
- `rahasia` tidak ada di mana pun → `ReferenceError`
- `x` global 1, `x` di `a` 2 → `2` — yang terdekat dulu
- Keyakinan: tidak dicatat

**#115** · MEDIUM · konsep 8 — `var` vs `let` di loop · FAIL 0/4 · 2026-12-29
- `var` + setTimeout → dijawab `0,1,2`, seharusnya `3,3,3`
- `let` + setTimeout → dijawab `3,3,3`, seharusnya `0,1,2`
- `var` tanpa setTimeout → dijawab 1 baris `3`, seharusnya 3 baris `0,1,2`
- `fungsi.push` + `var` → dijawab `0,1,2`, seharusnya `3,3,3`
- **`var` dan `let` tertukar**
- Keyakinan: tidak dicatat

**#116** · MEDIUM · konsep 8 — perbaikan `var` · FAIL 2/4 · 2026-12-29
- `i = 1; i <= 4` → `5` ✅; `j = 0; j < 3` → `4`, seharusnya `3` ❌
- `k = 1; k <= 3` + setTimeout → 4 baris `1,2,3,4`, seharusnya 3 baris `4,4,4` ❌
- `m = 1; m <= 2` + push → `30`, `30` ✅
- Keyakinan: tidak dicatat

**#117** · MEDIUM · konsep 8 — `var` lagi · FAIL 1/4 → PASS · 2026-12-29
- `k = 1; k <= 3` + setTimeout: awalnya 4 baris `1,2,3,4`
- Setelah ditanya tiga langkah: body 3 kali, setTimeout 3, `k` = 4 → **3 baris `4,4,4`**
- Keyakinan: tidak dicatat

**#118** · MEDIUM · konsep 8 — ditutup · PASS 3/3 · 2026-12-29
- `let` 1–3 → `1,2,3`; `var` 1–4 → `5,5,5,5`; `let` kali → `10,20,30`
- `var` kali → `40,40,40`
- Keyakinan: tidak dicatat

---

## Yang belum — gerbang konsep 7 dan 8

Konsep 7 dan 8 lulus lewat **soal di chat** — belum ada gerbang di file latihan.

| Gerbang | Status                             |
|---------|------------------------------------|
| EASY    | ditulis 2026-12-29 — belum dijawab |
| MEDIUM  | ditulis 2026-12-29 — belum dijawab |
| HARD    | ditulis 2026-12-29 — belum dijawab |
| WRITE   | ditulis 2026-12-29 — belum dijawab |
| VERIFY  | ditulis 2026-12-29 — belum dijawab |
| EXPLAIN | ditulis 2026-12-29 — belum dijawab |

**Dikerjakan 2026-12-30.**

**#119** · EASY · gerbang 7 — scope chain · PASS 2/2 · 2026-12-30 · keyakinan: yakin
- 7-1 `warnaE1` global dibaca dari `dalamE1` → dijawab `merah` 2 baris, seharusnya 1 baris
- 7-2 `nilaiE2` dua scope → dijawab `20` 2 baris, seharusnya 1 baris
- Nilai benar dua-duanya; jumlah baris salah dua-duanya — pola yang sama muncul lagi
- Setelah diminta menghitung `console.log`: 1 baris semua, yakin

**#120** · MEDIUM · gerbang 7 — scope chain · PASS · 2026-12-30 · keyakinan: tidak disebut
- Tiga tingkat scope: `satuM1` global, `duaM1` di lapisM1, `tigaM1` di dalamM1
- Dijawab 1 baris `A B C` — benar
- Keyakinan tidak disebut (aturan 40 belum dipakai hari ini)

**#121** · MEDIUM · gerbang 8 — closure di loop · PASS · 2026-12-30 · keyakinan: yakin
- `for (var iM2 = 1; iM2 <= 3; iM2++)` + setTimeout
- Dijawab 3 baris `3,3,3` — jumlah baris benar, nilai salah
- Setelah ditanya `iM2++` setelah putaran 3: `4` → **3 baris `4,4,4`**, yakin
- Learner ingat aturan `<= n` → akhir `n + 1` — tapi tidak dipakai di jawaban pertama

**#122** · HARD · gerbang 8 — closure di loop · PASS 2/2 · 2026-12-30 · keyakinan: tidak disebut
- HARD 8-1 `let` + setTimeout → 3 baris `1,2,3` — benar
- HARD 8-2 `var` + push, `mH2 <= 2` → `mH2` akhir 3 → 2 baris `30,30` — benar
- Beda `let` dan `var` dipakai dengan benar

**#123** · HARD · gerbang 7 — scope chain · PASS 2/2 · 2026-12-30 · keyakinan: tidak disebut
- HARD 7-1 shadowing di tengah rantai: `xH7` global, `xH7` di luarH7 → `luar` — benar
- HARD 7-2 closure membaca dua tingkat di atas → `halo` — benar
- Gerbang 7 HARD dan WRITE awalnya tidak dibuat — learner yang menemukan

**#124** · WRITE · gerbang 7 — scope chain · PASS · 2026-12-30 · keyakinan: tidak disebut
- Dikerjakan di `Experiment/19.js`
- `buatPesananW7()` mengembalikan fungsi; di dalamnya `dalam()` menyebut `nama`
  dari dua tingkat di atas; `console.log(nama)` → `variable_local`
- Diverifikasi `node`: `variable_local`, exit 0
- Catatan: nama fungsi `buatPesananW7` bukan `buatPesanW7` (kontrak tugas);
  indentasi `return function ()` di kolom 0

**#125** · WRITE · gerbang 8 — closure di loop · PASS · 2026-12-30 · keyakinan: tidak disebut
- Dikerjakan di `Experiment/20.js`
- Percobaan pertama: `console.log(buatPenyimpan(10))` → `[Function (anonymous)]`;
  `contoh()` tidak dipanggil; `nilai + 5` ditulis mati; `value` dihitung saat dibuat
- Empat pertanyaan pemandu → diperbaiki: `return function (argumen) { return nilai + argumen; }`
- Diverifikasi `node`: `15`, exit 0
- **Konsep 8 — gerbang lengkap: EASY, MEDIUM, HARD, WRITE**

**#126** · EASY · gerbang 8 — closure di loop · PASS · 2026-12-30 · keyakinan: yakin
- `for (var iE8 = 1; iE8 <= 2; iE8++)` + setTimeout → 2 baris `3,3` — benar
- Learner: *"mudah banget yaaa kayaknya aku benar benar sudah paham dan sangat sangat yakin"*
- EASY 8-1 awalnya tidak dibuat — learner yang menemukan

**#127** · VERIFY · gerbang 8 — closure di loop · PASS 3/3 · 2026-12-30 · keyakinan: yakin
- Tiga fungsi dalam loop `var` → `4,4,4` — benar
- Sebab: `for` memakai `var` bukan `let` — benar
- Perbaikan: ganti `var` → `let` — benar

**#128** · EXPLAIN · gerbang 8 — closure di loop · PASS 3/3 · 2026-12-30 · keyakinan: yakin
- `buatSalam(pembuka)` mengembalikan fungsi — learner menyebut **closure**
- Fungsi membaca `pembuka` dari parameter `buatSalam`
- Output `Halo, Yasin` — benar
- Rapuh: **tidak ada pemeriksaan** argumen — `salam()` → `Halo, undefined`
- Sama dengan EXPLAIN `tarik` (10 Des): tidak memeriksa saldo cukup
