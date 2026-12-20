# Course/Dicoding

## POSISI SEKARANG — 2026-12-20

| Item                 | Nilai                                  |
|----------------------|----------------------------------------|
| Progres materi       | **95 / 111 (86%)**                     |
| Modul selesai        | 1-10                                   |
| **Modul terakhir**   | **10 — Asynchronous Process (12/12)**  |
| **Modul berikutnya** | **11 — Code Quality (11.1 pengantar)** |
| Hari jadwal          | 29 dari 40 (fase 1)                    |
| Kelas kedua (SQL)    | belum dimulai                          |
| Working Skills       | **10 dari 11**                         |
| Health check         | **46/52 (88%)**                        |

**Lanjutkan dari:** `Jadwal 60 Hari.md` baris **hari 29** — modul **11.2**.
Sisa **16 item**: modul 11 (12 item), 12 ujian (2), 13 submission (1).

**Sisa waktu:** tenggat kelas 2027-01-22 — **33 hari**. Perlu dipastikan apakah
batas 31 Des juga berlaku.

---

## Pemetaan Dicoding → Backend Journey — 2026-12-20

Permintaan learner:

> *"catatan aku ingin tetap belajar juga yang aku pelajari di dicoding di backend
> journey nantinya"*

**Artinya: tidak ada modul Dicoding yang dianggap "sudah cukup".** Semua materi
tetap masuk kurikulum Journey, dengan gerbang enam level.

### Modul 9-11 (baru selesai) → topik Journey

| Modul Dicoding    | Isi                         | Topik Journey          |
|-------------------|-----------------------------|------------------------|
| 9 Functional Prog | pure, HOF, recursive        | **`04_Array Methods`** |
| 9 Immutability    | mutator vs spread           | `04_Array Methods`     |
| 10 Async Process  | callback, promise, async    | **`06_Async Await`**   |
| 10 Concurrency    | `Promise.all`, `allSettled` | `06_Async Await`       |
| 11 Type System    | JSDoc, Flow, TypeScript     | **daftar tunggu**      |
| 11 Style Guide    | linter, code convention     | **`08_Nodejs Basics`** |
| 11 Testing        | unit test, Node.js, Bun     | **belum ada topik**    |

### Utang yang muncul dari permintaan ini

| #   | Utang                                         | Kenapa                               |
|-----|-----------------------------------------------|--------------------------------------|
| 1   | **Testing belum punya topik Journey**         | modul 11.7-11.10 mengajarkan testing |
| 2   | **Linter belum punya topik Journey**          | modul 11.6 code convention           |
| 3   | **`04_Array Methods` harus memuat HOF**       | materi 9.4 dan 9.6                   |
| 4   | **`06_Async Await` harus memuat Promise.all** | materi 10.9                          |

**Catatan:** `PLAN.md` §11 menaruh TypeScript di daftar tunggu dengan pemicu
*"ada proyek nyata yang butuh TS"*. Modul 11.4-11.5 hanya **pengenalan** — bukan
mengubah keputusan itu.

**Yang belum diputuskan:** apakah testing jadi topik baru (14), atau digabung ke
`08_Nodejs Basics` seperti modularisasi. **Belum ada keputusan learner.**

---

## POSISI SEBELUMNYA — 2026-12-05

| Item                 | Nilai                                           |
|----------------------|-------------------------------------------------|
| Progres materi       | **44 / 111 (39%)**                              |
| Modul selesai        | 1, 2, 3, 4, 5                                   |
| **Modul terakhir**   | **5 — Bukan Sembarang Data (10/10, kuis 100%)** |
| **Modul berikutnya** | **6 — Sang Pengatur Program**                   |
| Hari jadwal          | 11 dari 40 (fase 1)                             |
| Kelas kedua (SQL)    | belum dimulai                                   |
| Working Skills       | **8 dari 11** — 3 blok baru                     |
| Health check         | **43/44 (98%)**                                 |

**Lanjutkan dari:** `Jadwal 60 Hari.md` baris **hari 11** — modul **6.1-6.3**.

**Catatan penting:** modul 6.1-6.3 berisi `if`, `for`, `while` — **sudah dikuasai
di Backend Journey**. Lewati materinya, langsung kerjakan kuis.

**Yang benar-benar baru di modul 6:** hanya **6.4 Error Handling** dan
**6.5 Implementasi Flow Control**. Sisanya ulangan.

**Modul 5 selesai 2026-12-05.** Kuis butuh **7 percobaan**: 68%, 75, 87, 75, 81, 81,
lalu **100%**. Progres materi 44 dari 111 (39%).

---

Kelas Dicoding dari program **Bangun Negeri (DBN) 2026**, dikerjakan berdampingan
dengan Backend Journey.

**Mulai:** 2026-11-24 · **Selesai:** 2027-01-22 · **Total:** 60 hari

---

## Dua kelas yang dipilih

| Kelas                                         | Jam | Modul | Tenggat |
|-----------------------------------------------|-----|-------|---------|
| Belajar Dasar Pemrograman JavaScript          | 46  | 111   | 60 hari |
| Belajar Dasar Structured Query Language (SQL) | 11  | 44    | 60 hari |

**Total 57 jam.** Kelas tidak bisa diganti setelah dipilih.

---

## Kenapa dua kelas ini

| Kelas      | Alasan                                                             |
|------------|--------------------------------------------------------------------|
| JavaScript | materi sama dengan Backend Journey minggu 1-7, tapi bersertifikat  |
| SQL        | dipakai setiap hari di backend, dan target database-nya PostgreSQL |

**Yang tidak dipilih, dan kenapa:**

| Kelas                             | Kenapa tidak                                        |
|-----------------------------------|-----------------------------------------------------|
| Cloud & Gen AI di AWS             | baru terpakai minggu 8+, dan bisa dipelajari gratis |
| Memulai Pemrograman dengan Python | jalur backend sudah Java, bukan Python              |
| Visualisasi Data                  | frontend, bukan backend                             |
| Belajar Dasar AI                  | bukan inti backend                                  |
| Prompt Engineering                | bukan inti backend                                  |

---

## Isi folder

| File                    | Isi                                          | Diisi kapan         |
|-------------------------|----------------------------------------------|---------------------|
| `Jadwal 60 Hari.md`     | rencana per hari                             | sekali, sudah ada   |
| `Progress.md`           | catatan harian: hari ke-, modul, lulus/tidak | **setiap hari**     |
| `Catatan JavaScript.md` | ringkasan yang belum kamu paham              | saat hari 1 dimulai |
| `Catatan SQL.md`        | ringkasan query yang sering dipakai          | saat fase 2 dimulai |
| `Sertifikat.md`         | bukti kelulusan                              | setelah ujian akhir |

**Aturan:** file baru hanya dibuat kalau benar-benar akan diisi. File kosong yang
menggantung dihitung sebagai utang.

---

## Hubungan dengan Backend Journey

| Peran               | Sumber                  |
|---------------------|-------------------------|
| Input — baca materi | Kelas Dicoding          |
| Latihan — uji paham | Gerbang Backend Journey |
| Catatan harian      | `TRAIN_LOG.md` di root  |

**Satu topik, dua bentuk.** Bukan dua kurikulum.

Kuis Dicoding itu **pilihan ganda**. Lulus kuis tidak berarti bisa menulis kode.
Karena itu gerbang Journey tetap wajib.

---

## Kurikulum Journey TIDAK BOLEH DIPOTONG — dikunci 2026-12-05

Keputusan learner:

> *"jangan mengubah kurikulum kita. Jika kita sudah belajar di Dicoding, kurikulum akan
> tetap kita pelajari walaupun di Dicoding aku juga belajar. Itu akan menjadi bahan
> belajarku untuk paham."*

### Artinya

| Situasi                  | Yang dilakukan                    |
|--------------------------|-----------------------------------|
| Dicoding ajarkan topik X | Journey tetap ajarkan, enam level |
| Topik terasa mudah       | jangan lewati gerbang Journey     |
| Journey ajarkan topik Y  | Dicoding modul Y boleh dilewati   |

**Arahnya satu: yang boleh dilewati adalah modul Dicoding, bukan materi Journey.**

### Kenapa

| Alasan                  | Penjelasan                           |
|-------------------------|--------------------------------------|
| Kuis pilihan ganda      | tidak buktikan bisa menulis kode     |
| Dicoding tanpa gerbang  | tidak ada VERIFY, EXPLAIN, WRITE     |
| Pengulangan disengaja   | dua sudut pandang, bukan buang waktu |
| Journey yang menentukan | target magang, bukan sertifikat      |

### Yang TIDAK boleh terjadi

| Jangan                                            | Kenapa                               |
|---------------------------------------------------|--------------------------------------|
| Hapus konsep Journey karena "sudah di Dicoding"   | Journey punya gerbang                |
| Tandai lulus karena kuis Dicoding                 | bukti berbeda                        |
| Memotong level gerbang jadi 3 karena "sudah tahu" | enam level itu syarat, bukan pilihan |

**Satu-satunya yang boleh dilewati: modul Dicoding yang materinya sudah tuntas di
Journey.** Bukan sebaliknya.

---

## Aturan main

| #   | Aturan                                                | Kenapa                       |
|-----|-------------------------------------------------------|------------------------------|
| 1   | Topik yang sudah dikuasai: lewati modulnya, kuis saja | kelas self-paced             |
| 2   | Gerbang Journey tetap wajib                           | kuis bukan menulis kode      |
| 3   | Waktu habis: Dicoding dulu, Journey belakangan        | Dicoding punya tenggat       |
| 4   | Gerbang Journey tidak absen lebih dari 2 hari         | tanpa latihan tak menempel   |
| 5   | Kuis dan ujian akhir wajib dikerjakan                 | tanpa itu tak ada sertifikat |
| 6   | Satu hari satu baris di `Progress.md`                 | tanpa catatan, urutan hilang |

---

## Cara memakai setiap hari

1. Buka `Progress.md`, lihat hari terakhir yang tercatat.
2. Buka `Jadwal 60 Hari.md`, cari baris hari berikutnya.
3. Kerjakan modul Dicoding.
4. Kalau sudah dikuasai, lewati modulnya dan langsung kuis.
5. Kerjakan gerbang Journey untuk topik yang sama.
6. Catat satu baris di `Progress.md`.
7. Commit.

---

## Tanda peringatan

| Tanda                 | Tindakan                                |
|-----------------------|-----------------------------------------|
| Tertinggal 3 hari     | pakai Pola A dua hari berturut          |
| Tertinggal 7 hari     | hentikan Journey 3 hari, kejar Dicoding |
| Tertinggal 14 hari    | evaluasi: lanjut atau lepas salah satu  |
| Modul terasa mudah    | lewati, jangan buang waktu              |
| Modul terasa mustahil | tandai, lanjut, kembali nanti           |
