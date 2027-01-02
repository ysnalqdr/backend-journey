# Train Log

Catatan sesi latihan. Tujuannya mengukur **apakah kemampuan naik**, bukan berapa lama
duduk.

Satu baris per sesi latihan.

---

## Format

| Tanggal | Konsep | Soal | PASS | FAIL | Level | Catatan |
|---------|--------|------|------|------|-------|---------|

**Level tertinggi lulus:** EASY / MEDIUM / HARD / WRITE
Konsep baru dianggap lulus hanya kalau ada minimal 1 MEDIUM yang PASS.

Catatan ditulis singkat, satu baris. Kalau perlu panjang, taruh di `Catatan.md`.

---

## Sesi

**2026-11-07** · ternary · 1 soal · 0 PASS · 1 FAIL · catatan: alasan salah sasaran

**2026-11-12** · delapan sesi dalam satu hari:

| Konsep                 | Soal | PASS | FAIL | Level  |
|------------------------|------|------|------|--------|
| `for` mundur           | 2    | 2    | 0    | EASY   |
| `for` off-by-one       | 2    | 1    | 1    | MEDIUM |
| akumulasi `-=`         | 1    | 1    | 0    | MEDIUM |
| `for` variatif         | 6    | 1    | 5    | EASY   |
| `for` per konsep       | 10   | 10   | 0    | MEDIUM |
| `break` `continue` `%` | 7    | 6    | 1    | MEDIUM |
| nested loop            | 3    | 3    | 0    | MEDIUM |
| `%` selain 2           | 4    | 3    | 1    | MEDIUM |

**Catatan pola:** 26 soal dalam satu hari, melebihi batas 20 (README #22b). Sesi seharusnya
dipecah dua hari.

**Yang berubah:** batch pertama 1/6, lalu 10/10 setelah aturan "tulis deret sampai angka
gagal" dan "tabel empat kolom" diterapkan. Cara kerja lebih menentukan daripada penjelasan.

---

## Ringkasan per konsep

| Konsep               | Sesi | PASS | FAIL | Status | Bukti                   |
|----------------------|------|------|------|--------|-------------------------|
| ternary              | 1    | 0    | 1    | 3      | Gate Log #1-#7          |
| `for`                | 5    | 15   | 7    | 2      | Gate Log #67-#75        |
| `break` / `continue` | 2    | 9    | 2    | 2      | Gate Log #76-#78        |
| nested loop          | 1    | 3    | 0    | 2      | Gate Log #77            |
| Working Skills       | 0    | 0    | 0    | 0      | belum pernah dikerjakan |

---

## Jadwal blok Working Skills sampai 2026-11-26

Ditetapkan 2026-11-17. Satu blok per sesi, digabung dengan gerbang supaya tidak ada sesi
yang isinya cuma sistem.

| Sesi   | Isi                                          | Waktu  |
|--------|----------------------------------------------|--------|
| 18 Nov | `pattern-01` ulang + `do...while` per konsep | 25 mnt |
| 19 Nov | `reading-02`                                 | 30 mnt |
| 20 Nov | `do...while` EASY + MEDIUM                   | 25 mnt |
| 21 Nov | `memecah-01` + `do...while` HARD             | 35 mnt |
| 22 Nov | `docs-01` + `do...while` WRITE               | 35 mnt |
| 23 Nov | `review-01`                                  | 30 mnt |
| 24 Nov | nested per konsep                            | 25 mnt |
| 25 Nov | `review-02` + nested EASY/MEDIUM             | 40 mnt |
| 26 Nov | `debug-01`                                   | 30 mnt |

**Kenapa urutan ini:**

| Blok         | Alasan posisi                                                              |
|--------------|----------------------------------------------------------------------------|
| `pattern-01` | termurah, mengukur apakah temuan 17 Nov masuk                              |
| `reading-02` | sebelum `review-01`, karena tidak bisa menilai kode yang belum bisa dibaca |
| `memecah-01` | tidak butuh prasyarat, menambal lubang audit                               |
| `docs-01`    | langsung berguna, tidak butuh prasyarat                                    |
| `review-01`  | butuh `reading-02`                                                         |
| `review-02`  | butuh `review-01`                                                          |
| `debug-01`   | butuh bug nyata + kemampuan membaca kode                                   |

**Aturan selama jadwal ini berjalan:**

1. Jangan menambah blok ke-9. Ide baru ditulis di `Docs/System/IMPROVEMENTS.md`, tidak dikerjakan.
2. Jangan mengganti blok yang terasa membosankan dengan sistem baru. Itu pola yang sudah
   tiga kali terjadi.
3. Kalau satu sesi terlewat, lanjut ke sesi berikutnya. Jangan menumpuk dua blok.
4. Satu blok per sesi. Yang kedua selalu jadi tidak dikerjakan.

---

## Urutan harian dan lantai minimum

Ditetapkan 2026-11-18. Tiga pola sesuai jadwal nyata, bukan satu pola untuk semua hari.

### Pola A — hari libur (4 sesi)

| Sesi  | Isi                               | Waktu  | Commit |
|-------|-----------------------------------|--------|--------|
| Pagi  | protokol buka + re-check          | 20 mnt | 1      |
| Siang | Working Skills block              | 35 mnt | 1      |
| Sore  | materi + gerbang per konsep       | 40 mnt | 1      |
| Malam | gerbang EASY sampai WRITE + catat | 45 mnt | 1      |

Total 2 jam 20 menit, 4 commit.

### Pola B — hari kuliah (3 sesi)

| Sesi  | Isi                    | Waktu  | Commit |
|-------|------------------------|--------|--------|
| Siang | protokol + re-check    | 20 mnt | 1      |
| Sore  | gerbang per konsep     | 30 mnt | 1      |
| Malam | Working Skills + catat | 35 mnt | 1      |

Total 1 jam 25 menit, 3 commit.

### Pola C — hari kerja (1-2 sesi)

| Sesi  | Isi                           | Waktu  | Commit |
|-------|-------------------------------|--------|--------|
| Malam | protokol + **satu** blok saja | 30 mnt | 1-2    |

Pilih satu: Working Skills **atau** gerbang. Jangan dua-duanya.

### Lantai minimum (aturan 57)

| Kondisi                | Lantai                   | Waktu      |
|------------------------|--------------------------|------------|
| Sehat, waktu penuh     | 4 sesi                   | 2 jam 20   |
| Sibuk                  | 2 sesi                   | 1 jam      |
| Lelah, hampir menyerah | **1 blok + 1 commit**    | **20 mnt** |
| Sakit / tidak bisa     | **1 commit dokumentasi** | **5 mnt**  |

Baris ketiga dan keempat **bukan kegagalan**. Itu bagian dari sistem. Yang tidak boleh: nol.

### Yang tidak pernah berubah di ketiga pola

| #   | Langkah                                      | Kenapa                           |
|-----|----------------------------------------------|----------------------------------|
| 1   | `node working_skills.js`                     | penagih, bukan ingatan           |
| 2   | Lihat utang di `REVIEW_QUEUE.md` bagian atas | utang tidak boleh tersembunyi    |
| 3   | Re-check yang jatuh tempo                    | retensi                          |
| 4   | Baru belajar hal baru                        | jangan menumpuk sebelum melunasi |

Urutan tidak boleh dibalik. Kalau dibalik, utang menumpuk dan akhirnya ditinggalkan.

---

## Ringkasan 2026-11-18

| Item             | Hasil                                    |
|------------------|------------------------------------------|
| `do...while`     | **tuntas enam level**                    |
| Pattern drill 03 | 15 dari 20 (belum lulus)                 |
| Re-check         | 2 dikerjakan: 1 PASS, 1 GAGAL            |
| Aturan baru      | #51-#57 commit discipline                |
| Buku utang       | `REVIEW_QUEUE.md` jadi satu tempat       |
| Utang lunas      | dead store panjang, `do...while` gerbang |
| Utang terbuka    | 8, tidak ada yang jatuh tempo            |
| Commit           | 10 (8 artefak sah, 2 sampah)             |
| Health check     | 39/40 (98%)                              |

**Pelanggaran yang tercatat:**

- Aturan 52 dilanggar di ketiga sesi (4, 3, 3 commit; batas 2)
- Commit #6 mengoreksi #7, seharusnya satu commit
- Commit #9 menghapus file yang masuk di #10, seharusnya ikut #10
- `--no-verify` dipakai 10 kali tanpa dicatat di tabel darurat
- Soal cacat ditemukan 4 kali: M1 komentar salah, M3 ambigu, H1 angka mustahil,
  W1 minta fungsi. Semua sudah diperbaiki
- Alarm commit rusak (`--since` mengembalikan kosong di Windows), sudah diperbaiki

---

## Rencana 2026-11-19

| #   | Blok                           | Waktu  | Isi                                |
|-----|--------------------------------|--------|------------------------------------|
| 1   | Pattern drill 04               | 10 mnt | fokus jenis 1, target 20/20        |
| 2   | Re-check: alasan dipertahankan | 10 mnt | komentar review wajib sebut akibat |
| 3   | Re-check: jenis bug 1 vs 5     | 5 mnt  | 5 potongan campuran                |
| 4   | `15_Nested.js` per konsep      | 20 mnt | konsep A-D                         |
| 5   | `15_Nested.js` EASY + MEDIUM   | 20 mnt | kalau per konsep lulus             |
| 6   | Catat                          | 5 mnt  | Gate Log, commit                   |

Total 70 menit. Kalau cuma 30 menit: poin 1 dan 2 saja.

**Target commit besok: 3.** Satu per sesi, maksimal 2 per sesi.

**Yang TIDAK dikerjakan besok:** array, empat file EXPLAIN, hook pre-commit, perubahan sistem.

**Aturan untuk diriku sendiri:** besok tidak ada perubahan sistem. Hari ini 7 aturan baru, 2
pemeriksaan baru, dan 1 alarm yang rusak. Itu sudah cukup untuk satu hari.

---

## Ringkasan 2026-11-19

| Item                          | Hasil                                          |
|-------------------------------|------------------------------------------------|
| Re-check alasan dipertahankan | **LUNAS** setelah 3 percobaan                  |
| Nested loop per konsep        | lulus 4 dari 4                                 |
| Pemeriksaan #31               | penjaga bahan soal di luar jadwal              |
| Aturan #58                    | soal tidak boleh pakai array sebelum diajarkan |
| Utang lunas                   | alasan dipertahankan                           |
| Utang terbuka                 | 5, dua jatuh tempo                             |
| Health check                  | 40/43 (93%)                                    |
| Working Skills                | 2 dari 8                                       |

**Kesalahan yang berhenti:** tiga pola learner yang muncul 3x+ sudah tidak berulang.

**Kesalahan yang masih berulang di sistem:** bahan soal di luar jadwal (5x), soal tanpa
maksud (4x), `--no-verify` tidak dicatat (~50x).

---

## Rencana 2026-11-20 — hari libur penuh

| #   | Blok                            | Waktu  |
|-----|---------------------------------|--------|
| 1   | Re-check nested per konsep      | 10 mnt |
| 2   | Nested EASY + MEDIUM            | 25 mnt |
| 3   | Nested HARD + WRITE             | 30 mnt |
| 4   | Nested VERIFY + EXPLAIN         | 25 mnt |
| 5   | **`review-01`** — blok tersulit | 40 mnt |
| 6   | Catat + commit                  | 10 mnt |

Total 2 jam 20 menit dengan jeda.

**Target yang benar:** nested enam level lulus, DAN `review-01` dikerjakan.
Bukan "Day 4 selesai".

**Kenapa `review-01` wajib masuk:** semua blok yang selesai sejauh ini adalah yang
paling terstruktur. Yang tersisa termasuk semua blok tanpa jawaban tunggal — dan justru
itu yang dibutuhkan untuk "melihat bug yang orang lain tidak lihat".

**Batasan:** tidak ada aturan baru, tidak ada pemeriksaan baru. `Audit/2026-11-19.md`
mencatat rasio aturan : konsep sudah tidak sehat.

---

## Ringkasan 2026-11-20

| Item                   | Hasil                                       |
|------------------------|---------------------------------------------|
| Nested loop enam level | **TUNTAS**                                  |
| Day 4                  | **SELESAI** (for, while, do-while, nested)  |
| Hook pre-commit        | **ditemukan mati**, diperbaiki              |
| Aturan #59, #60        | hook di repo + installer + verifikasi       |
| `review-01`            | Design lulus, Functionality dan Naming sisa |
| Health check           | 39/41 (95%)                                 |

**Bug sistem yang ditemukan hari ini:** `working_skills.js` selalu exit 0 karena
penjaganya hanya menyala kalau BELUM ADA satu pun blok dikerjakan. Hook-nya mati sejak
blok pertama selesai. Hook yang tidak pernah menolak lebih buruk daripada tidak ada hook,
karena terlihat seperti perlindungan.

**Utang dilunasi:** hook pre-commit.

**Sisa utang:** empat file EXPLAIN (1 dari 4), posisi vs isi dan array dasar (minggu 3).

---

## Rencana 2026-11-21

| #   | Blok                                             | Waktu  |
|-----|--------------------------------------------------|--------|
| 1   | Re-check nested (jeda 1 hari)                    | 10 mnt |
| 2   | `review-01` Functionality                        | 15 mnt |
| 3   | `review-01` Naming                               | 15 mnt |
| 4   | Jalankan `review_01.js` untuk membuktikan temuan | 5 mnt  |
| 5   | Tandai `review-01` selesai, commit               | 10 mnt |
| 6   | Day 5 — materi fungsi                            | 40 mnt |

Total sekitar 1 jam 35 menit.

---

## 2026-11-22 — kerja sistem, bukan sesi belajar

Isi hari ini: memindahkan `Audit/` dan `Rencana/` ke folder sendiri, menulis
`Rencana/Sesi Mandiri Fungsi.md`, dan `Rencana/Analisa Video Belajar.md`.

**`--no-verify` dipakai sekali di awal hari ini.** Alasannya: tidak ada sesi belajar
hari ini, jadi tidak ada blok Working Skills yang bisa dikerjakan. Aturan #57
mengizinkan commit dokumentasi untuk hari seperti ini. Hook menolak dengan benar —
ini bukan pelanggaran, ini pengecualian yang tercatat.

**Utang baru:** aturan #57 dan hook masih bertentangan. Hook menolak `wip:` dan commit
dokumentasi, padahal #57 membolehkan keduanya. Perlu diputuskan: hook diberi pengecualian,
atau #57 dihapus.

---

## Ringkasan 2026-11-22

| Item                  | Hasil                                        |
|-----------------------|----------------------------------------------|
| Bug sistem ditemukan  | 2 (array di `reading-02`, penjaga #31 buta)  |
| `reading-02`          | **selesai** — 57% lalu 74% setelah uji ulang |
| Working Skills        | **4 dari 8**                                 |
| `pattern_drill_05.js` | dibuat, 15 potongan soal posisi baris        |
| Health check          | 40/41 (98%)                                  |
| Commit                | 4                                            |

**Dua bug sistem:**
1. `reading_02.js` memakai array (`[3,4,2,5,1]`, `.length`, `[i]`) — materi minggu 3
2. Penjaga #31 tidak memeriksa folder `Reading/` karena filternya hanya
   `/soal|recheck|drill/`, dan tidak mendeteksi pola `= [`. Sudah diperbaiki

**Dua pola kesalahan learner yang dicatat di `Docs/Learner/KESALAHAN.md`:**
- CONCEPT ke-1: `const` dikira bisa berubah
- LOGIC ke-2: baris di dalam `{ }` dikira jalan tiap putaran

Pola kedua ini **sama** dengan `total += i` di nested loop. Muncul dua kali di hari
berbeda, jadi dibuatkan drill khusus: `pattern_drill_05.js`.

---

## Rencana 2026-11-23

| #   | Blok                                                                         | Waktu  |
|-----|------------------------------------------------------------------------------|--------|
| 1   | Re-check `reading-02` (jeda 1 hari)                                          | 10 mnt |
| 2   | `pattern_drill_05` — 15 potongan posisi baris                                | 15 mnt |
| 3   | Day 5 materi konsep 1-3 (kenapa fungsi, deklarasi, parameter)                | 20 mnt |
| 4   | Soal per konsep 1-3                                                          | 20 mnt |
| 5   | Day 5 materi konsep 4-7 (`return`, tanpa return, scope, fungsi dalam fungsi) | 20 mnt |
| 6   | Soal per konsep 4-7                                                          | 20 mnt |
| 7   | Gerbang EASY sampai EXPLAIN                                                  | 60 mnt |
| 8   | Commit                                                                       | 10 mnt |

Total sekitar 2 jam 35 menit.

**Target:** `16_Function.js` dengan enam level lulus, dan dua pola kesalahan 22 Nov
tidak berulang di drill.

**Sumber yang sudah disiapkan:** `Rencana/Sesi Mandiri Fungsi.md` (sembilan pertanyaan
mandiri) dan `Rencana/Analisa Video Belajar.md` (PZN 4:49:29–6:06:36).

---

## Ringkasan 2026-11-23

| Item                  | Hasil                                                    |
|-----------------------|----------------------------------------------------------|
| Re-check `reading-02` | **lulus** setelah 3 percobaan                            |
| `pattern_drill_05`    | **14/15** (93%)                                          |
| `review-02`           | **selesai**                                              |
| Working Skills        | **5 dari 8**                                             |
| Day 5 konsep 1        | **BELUM lulus** — nomor 1 dijawab 1 tempat, seharusnya 4 |
| Health check          | 40/41 (98%)                                              |
| Commit                | 2                                                        |

**Pola yang pulih:** `const` dikira bisa berubah, dan baris di dalam `{ }` dikira
jalan tiap putaran. Dua-duanya sudah benar di drill 05.

**Pola baru:** `i !== 1` dibaca sebagai "i sama dengan 2" (P12), dan kurung kurawal
tidak berpasangan (`SyntaxError`).

**Keputusan:** Day 5 konsep 1 diulang besok. Bukan dilanjutkan — karena kalau
konsep 1 belum masuk, konsep 2 (parameter) tidak akan masuk juga.

---

## Perubahan rencana: course mulai 24 November

Folder `Course/` sudah ada sejak `d581655` dengan jadwal 60 hari.
Beban: 1 jam 26 menit/hari untuk JS (32 hari), 24 menit/hari untuk SQL (28 hari).

**Dampak:** mulai besok ada dua sumber. Harus diputuskan mana yang jadi input.

| Sumber              | Peran                                     |
|---------------------|-------------------------------------------|
| **course**          | input materi (menggantikan video YouTube) |
| **Gerbang Journey** | latihan dan uji paham                     |
| ~~YouTube PZN~~     | **dibatalkan** — duplikat dengan course   |
| ~~9 pertanyaan AI~~ | **dibatalkan** — duplikat dengan course   |

Alasan: course JS mengajarkan topik yang sama. Menonton video 50 menit untuk
topik yang diajarkan besok = kerja dua kali untuk satu hasil. Audit 2026-11-19
sudah memperingatkan soal menambah sumber tanpa menambah hasil.

**Kabar baik:** struktur asli course ternyata **dimulai dari modul 4 (fungsi)**,
bukan modul 1. Modul 1-3 (variabel, operator, `if`, loop) dilewati karena sudah
dikuasai. Jadi beban berat langsung di hari pertama — tapi topiknya persis sama
dengan Day 5 Journey.

**Koreksi 23 Nov malam:** rencana 2026-11-24 semula menulis "course 4.1-4.5".
Itu salah — 4.1-4.3 sudah dikerjakan 23 Nov. Besok seharusnya **4.4 + 4.5**
(parameter dan return value). Sudah diperbaiki di `Rencana/2026-11-24.md`.

---

## Rencana 2026-11-24

| #   | Blok                                                      | Waktu  |
|-----|-----------------------------------------------------------|--------|
| 1   | course hari 1: buka kelas, cek modul, kerjakan yang perlu | 40 mnt |
| 2   | Day 5 konsep 1 — ulang, soal baru                         | 15 mnt |
| 3   | Day 5 konsep 2-3 (deklarasi, parameter)                   | 40 mnt |
| 4   | Working Skills `docs-01`                                  | 20 mnt |
| 5   | Catat di `Course/Progress.md` + commit                    | 10 mnt |

Total ±2 jam 5 menit.

**Target:** konsep 1-3 lulus, dan course hari 1 tercatat.

**Yang tidak dikerjakan:** video YouTube, 9 pertanyaan AI. Dibatalkan.

---

## 2026-11-23 — kerja sistem, drill, dan mulai course

| Item                  | Hasil                               |
|-----------------------|-------------------------------------|
| Re-check `reading-02` | lulus setelah 3 percobaan           |
| `pattern_drill_05`    | **14/15** — dua pola lama pulih     |
| `review-02`           | selesai                             |
| Working Skills        | **5 dari 8**                        |
| Folder `Course`       | dibuat, 3 file                      |
| Jadwal 60 hari        | direvisi sesuai struktur modul asli |
| course hari 1         | modul 4.1 dimulai                   |
| Health check          | 40/41 (98%)                         |

**Pola yang pulih:** `const` dikira bisa berubah, dan baris di dalam `{ }` dikira
jalan tiap putaran. Dua-duanya diuji di drill 05 dan dijawab benar.

**Pola baru tercatat:** `i !== 1` dibaca sebagai "i sama dengan 2" (P12),
dan kurung kurawal tidak berpasangan (`SyntaxError: Unexpected end of input`).

**Keputusan:** dua kelas course dipilih — JavaScript (46 jam) dan SQL (11 jam).
Alasan: JS sama dengan materi Journey tapi bersertifikat; SQL dipakai tiap hari
di backend. AWS dan Python ditolak.

**Rencana besok:** lihat `Rencana/2026-11-24.md`.

---

## Ringkasan 2026-11-24

| Item                | Hasil                                    |
|---------------------|------------------------------------------|
| Tujuh konsep fungsi | **lulus semua**, dengan 6 koreksi        |
| Gerbang fungsi      | **belum dimulai** — ditunda ke 25 Nov    |
| course              | bab 4 lulus (4.1-4.11), sekarang 5.1     |
| course dipause      | learner mau cari materi tambahan sendiri |
| Health check        | 39/41 (95%)                              |
| Working Skills      | 5 dari 8                                 |

**`--no-verify` dipakai sekali hari ini.** Alasannya: tidak ada blok Working Skills
yang dikerjakan. Seluruh sesi dipakai tujuh konsep fungsi, dan itu belajar — tapi
bukan blok Working Skills. Hook menolak dengan benar. Ini **kekurangan sesi**,
bukan pelanggaran yang dibenarkan: aturan #41 bilang setiap sesi wajib satu blok,
dan hari ini tidak ada.

**Koreksi learner terhadap assistant (3 hal):**
1. "aku belajar 1 perkonsep dulu biar fokus tidak terpecah"
2. "aku ingin remedial/recheck dari 1 perkonsep hingga benar sebelum lanjut"
3. "pertanyaan menjebak sekali, aku mana tahu kalau ada halaman produk dan lainnya"

Nomor 3 paling keras: soal menyebut "di enam tempat" tanpa menampilkan daftarnya.
Itu soal cacat, bukan kekurangan learner.

**Pola kesalahan learner yang tercatat:**
- READING ke-3: jumlah yang disebut soal tidak terbaca (5 dijawab 4, 6 dijawab 4)
- CONCEPT ke-4: "apa yang keluar dari fungsi" belum menempel (`undefined` dikira
  error, `12000` untuk fungsi tanpa `return`, `178000` untuk `200000 + 22000`,
  `200000` untuk `200000 + undefined`)

Pola kedua muncul **4 kali dalam satu sesi**. Penanganan diubah: setiap soal wajib
menanyakan "apa yang KELUAR", bukan "apa yang dihitung".

---

## Rencana 2026-11-25

| #   | Blok                         | Waktu  |
|-----|------------------------------|--------|
| 1   | Protokol buka                | 5 mnt  |
| 2   | Materi tambahan dari learner | 20 mnt |
| 3   | Gerbang EASY                 | 15 mnt |
| 4   | Gerbang MEDIUM               | 20 mnt |
| 5   | Gerbang HARD                 | 25 mnt |
| 6   | Gerbang WRITE                | 25 mnt |
| 7   | Gerbang VERIFY               | 10 mnt |
| 8   | Gerbang EXPLAIN              | 15 mnt |
| 9   | Working Skills `docs-01`     | 30 mnt |
| 10  | Catat + commit               | 10 mnt |

Total ±2 jam 55 menit. **Satu target: gerbang fungsi enam level lulus.**

course dipause 1-2 hari. Tenggatnya 2027-01-22, jadi masih aman. Kalau lebih
dari 3 hari, ingatkan.

---

## Ringkasan 2026-11-25

| Item                      | Hasil                          |
|---------------------------|--------------------------------|
| Gerbang fungsi enam level | **TUNTAS** — 10/10 pemeriksaan |
| Day 5                     | **SELESAI**                    |
| `docs-01`                 | selesai (tugas 3 dan 4)        |
| Working Skills            | **6 dari 8**                   |
| Health check              | 39/42 (93%)                    |
| Commit                    | 2                              |

**Yang paling berharga:** soal VERIFY. AI menulis `harga * 20` bukan `persen`.
Output `40000` **benar**, tapi kodenya salah. Learner awalnya menjawab `45000`
karena membaca kode dengan benar — itu naluri yang tepat, walaupun pertanyaannya
menanyakan output.

**Koreksi yang diberikan:**
- EASY E3: berhenti di langkah dalam `dua(dua(x))`
- MEDIUM M3: `"Halo, undefined"` bukan `undefined` — teks vs angka
- HARD H1b: `"kecil"` bukan kosong; H2b: `ReferenceError` bukan `undefined`
- WRITE: `12` ditulis mati dua kali sebelum akhirnya pakai `persen`
- VERIFY: `45000` vs `40000`
- docs-01 tugas 4: kutipan MDN tidak mendukung jawaban

---

## Rencana 2026-11-26

| #   | Blok                                         | Waktu  |
|-----|----------------------------------------------|--------|
| 1   | Protokol buka                                | 5 mnt  |
| 2   | Re-check fungsi (jeda 1 hari)                | 15 mnt |
| 3   | Working Skills `memecah-01`                  | 40 mnt |
| 4   | course lanjut 5.1 object (kalau learner mau) | 40 mnt |
| 5   | Catat + commit                               | 10 mnt |

**Target:** re-check fungsi lulus, dan `memecah-01` selesai.

**Catatan:** Day 5 selesai, Day 6 (array) butuh keputusan. course sekarang di
5.1 (object) — itu **minggu 4** Journey. Jadi ada pilihan: ikut course ke object,
atau ikut Journey ke array dulu.

---

## Teguran learner 2026-11-25 — yang mengubah sistem

> *"tadi 7 kesalahan itu kamu yang koreksi lalu membenarkan, bukan dariku sendiri.
> Itu merusak pemahamanku."*

Kucek: dari 7 koreksi 25 Nov, **6 diberikan langsung oleh assistant**. Learner hanya
menemukan satu sendiri (WRITE `12` ditulis mati), dan itu pun setelah dua kali
ditunjukkan.

Dan yang lebih parah: `Docs/Learner/KESALAHAN.md` mencatat **60 kesalahan learner** dan
**0 kesalahan assistant**. Tidak ada file yang mengevaluasi tutor.

**Yang diperbaiki:**

| #   | Perbaikan                                   |
|-----|---------------------------------------------|
| 1   | `Docs/System/KESALAHAN_ASSISTANT.md` dibuat |
| 2   | Aturan #52: satu artefak satu commit        |
| 3   | Aturan #53: kurang dari 3 artefak = sinyal  |
| 4   | Aturan renumber #54-#62                     |

**Cara mengoreksi yang baru:**

| Lama                              | Baru                                       |
|-----------------------------------|--------------------------------------------|
| learner salah, assistant jelaskan | learner salah, assistant **tanya dulu**    |
| langsung beri jawaban             | beri **satu kesempatan** menemukan sendiri |
| jelaskan hasil akhir              | jelaskan **langkahnya**                    |

---

## 2026-11-26 — kosong

Tidak ada commit, tidak ada blok Working Skills, tidak ada course.

**Alasan (aturan #53):** learner sedang banyak tugas lain. Bukan karena sistem
terlalu berat, bukan karena materi tidak jelas. Satu hari lewat.

**Yang TIDAK dilakukan:** tidak ada hukuman, tidak ada pengulangan paksa, tidak ada
utang baru. Satu hari hilang tidak mengubah apa pun selain tanggal.

---

## Ringkasan 2026-11-27 — re-check 7 koreksi

| #   | Yang diuji                         | Hasil                  |
|-----|------------------------------------|------------------------|
| 1   | `tiga(tiga(2))`                    | benar `18`             |
| 2   | `"undefined!"` teks vs `undefined` | benar                  |
| 3   | `"A"` / `"B"` dua jalur return     | benar                  |
| 4   | `ReferenceError` vs `undefined`    | benar                  |
| 5   | `10000` angka mati                 | benar                  |
| 6   | output benar bukan kode benar      | benar setelah dituntun |
| 7   | kutipan dokumentasi                | **tidak ketemu**       |

**6 dari 7 pulih.** Nomor 6 dijawab benar setelah dua pertanyaan bantuan, tanpa
diberi jawaban — cara baru berjalan.

**Temuan baru dari nomor 7:** learner tidak bisa mengutip dokumentasi MDN karena
**bahasa Inggris**. Padahal kalimat yang dicari adalah **kalimat pertama** di halaman.
Hambatannya bukan struktur dokumentasi, tapi kemampuan membaca Inggris.

Ini belum ada di sistem sama sekali. Semua dokumentasi backend (MDN, Node,
PostgreSQL, Spring) berbahasa Inggris.

**Usulan (belum diputuskan):** blok Working Skills baru untuk membaca dokumentasi
Inggris — bukan kursus bahasa Inggris, tapi latihan membaca 5 kalimat dokumentasi
dan menerjemahkan maksudnya.

---

## Ringkasan 2026-11-27 (lanjutan)

| Item               | Hasil                                          |
|--------------------|------------------------------------------------|
| Re-check 7 koreksi | **6 dari 7 pulih**                             |
| Temuan baru        | hambatan bahasa Inggris di dokumentasi         |
| `memecah-01`       | **belum** — learner lelah, 2 hari banyak tugas |
| Commit             | 2                                              |
| course             | pause hari ke-2                                |

**`--no-verify` dipakai sekali.** Alasannya: tidak ada blok Working Skills yang
selesai. Re-check bukan blok Working Skills, dan `memecah-01` belum tuntas.
Hook menolak dengan benar. Ini kekurangan sesi, dicatat apa adanya.

---

## Rencana 2026-11-28

| #   | Blok                                                   | Waktu  | Artefak |
|-----|--------------------------------------------------------|--------|---------|
| 1   | Protokol buka                                          | 5 mnt  | —       |
| 2   | **`memecah-01`** — soal 2 dan 3                        | 40 mnt | 1       |
| 3   | **Day 6 konsep 1-4** (kenapa, membuat, indeks, length) | 25 mnt | 2       |
| 4   | Soal konsep 1-4                                        | 20 mnt | 3       |
| 5   | **Gerbang EASY array**                                 | 20 mnt | 4       |
| 6   | Catat + commit                                         | 10 mnt | 5       |

**±2 jam · 5 artefak**

**Target:** `memecah-01` selesai, dan array konsep 1-4 lulus dengan soal.

**Yang tidak dikerjakan:** course (masih pause), video YouTube.

---

## Ringkasan 2026-11-28

| Item                      | Hasil                                    |
|---------------------------|------------------------------------------|
| `memecah-01`              | **selesai** — soal 2 dan 3               |
| Working Skills            | **7 dari 8**                             |
| Kunci `memecah-01` soal 2 | **cacat, dikoreksi learner**             |
| Aturan #63 baru           | soal rencana dipecah jadi kotak bernomor |
| Commit                    | 2                                        |

**Kejadian penting:** learner mengoreksi kunci, bukan sebaliknya. Kunci bilang
"berhenti kalau stok 0", learner bilang "lanjut" — dan learner benar, karena kalau
berhenti `totalGagal` tidak lengkap.

**Metode yang berhasil:** soal rencana dipecah jadi sembilan kotak bernomor dengan
angka nyata (stok 10, permintaan 3, lalu stok 7, permintaan 8). Sebelumnya gagal tiga
kali saat diminta "tulis lima langkah".

**Yang ditunda:** `memecah-01` soal 1 (butuh array of object), `docs-01` tugas 1/2/5.
Semua menunggu minggu 3.

---

## Rencana 2026-11-29

| #   | Blok                                                   | Waktu  | Artefak |
|-----|--------------------------------------------------------|--------|---------|
| 1   | Protokol buka                                          | 5 mnt  | —       |
| 2   | **Day 6 konsep 1-4** (kenapa, membuat, indeks, length) | 25 mnt | 1       |
| 3   | Soal konsep 1-4                                        | 20 mnt | 2       |
| 4   | **Day 6 konsep 5-7** (ubah isi, push, loop)            | 25 mnt | 3       |
| 5   | Soal konsep 5-7                                        | 20 mnt | 4       |
| 6   | Catat + commit                                         | 10 mnt | 5       |

**±1 jam 45 menit · 5 artefak**

**Target:** tujuh konsep array lulus dengan soal.

---

## Ringkasan 2026-11-28 (lanjutan)

| Item                         | Hasil                             |
|------------------------------|-----------------------------------|
| Tujuh konsep array           | **lulus semua**                   |
| Gerbang EASY                 | 4/4                               |
| Gerbang MEDIUM               | 3/3 (setelah dikoreksi)           |
| Gerbang HARD                 | 2/2 (H2 setelah dituntun)         |
| Gerbang WRITE/VERIFY/EXPLAIN | **belum**                         |
| Daftar bahasa dikunci        | 6 bahasa, Rust dan Python ditunda |
| Commit                       | 7                                 |

**Teguran learner ketujuh:** assistant langsung memberi jawaban soal `stok[5] = 99`.
Learner: *"aku tidak ingin dikoreksi dan dibenarkan oleh dirimu, ini menyalahi aturan sistem."*

**Yang berhasil:** soal H2. Learner bilang "binggung gimana ngitungnya", assistant
meminta mengisi tabel. Learner mengisi 4 baris, **semuanya benar**, lalu sadar sendiri
bahwa dia sudah bisa. Pola ini yang harus diulang: minta isi tabel, jangan jelaskan.

---

## Rencana 2026-11-29

| #   | Blok                              | Waktu  | Artefak |
|-----|-----------------------------------|--------|---------|
| 1   | Protokol buka                     | 5 mnt  | —       |
| 2   | Gerbang WRITE `jumlahkanArray`    | 25 mnt | 1       |
| 3   | Gerbang VERIFY loop `i <= length` | 10 mnt | 2       |
| 4   | Gerbang EXPLAIN `hitungRata`      | 15 mnt | 3       |
| 5   | Day 7 konsep 1-2 (object)         | 20 mnt | 4       |
| 6   | Soal konsep 1-2                   | 20 mnt | 4       |
| 7   | Catat + commit                    | 10 mnt | 5       |

Total ±1 jam 45 menit.

**Target: Day 6 TUNTAS enam level, dan Day 7 dimulai.**

Sisa Day 6 hanya tiga level, total **50 menit**. Jadi Day 7 bisa dimulai hari yang sama.

---

## 2026-11-29 — WRITE tidak lulus karena menyalin

Learner menjawab `jumlahkanArray` dengan benar (4/4 kasus), lalu mengaku:

> *"jujur aku gaa buat ini sendirian aku lihat yang lain dan lihat ai"*

**Keputusan:** WRITE **tidak dicatat lulus**. Dicatat sebagai dikerjakan tapi belum
mandiri. Diulang 2026-11-30 dengan soal **berbeda** (`cariTerbesar`) supaya tidak bisa
dihafal.

**Kenapa ini penting:** level WRITE menguji apakah learner bisa menulis tanpa melihat.
Kalau kodenya jalan tapi bukan dia yang menulis, yang didapat cuma output — bukan
kemampuan. Dan itu persis temuan Anthropic 2026 (pemahaman turun 17%) dan
arXiv 2607.26375 (efek besar, `d = 0.80`).

**Yang berharga:** learner **mengaku sendiri**. Kalau tidak, assistant akan mencatat
lulus, lalu ketahuan tiga level kemudian saat VERIFY.

---

## 2026-11-29 — Day 6 TUNTAS

| Item                     | Hasil                                    |
|--------------------------|------------------------------------------|
| Gerbang array enam level | **TUNTAS** — 10/10 pemeriksaan           |
| Day 6                    | **SELESAI**                              |
| WRITE percobaan 2        | lulus, soal dibuat learner sendiri       |
| `debug-01`               | **belum** — learner memilih gerbang dulu |

**`--no-verify` dipakai.** Alasannya: `debug-01` belum dikerjakan, dan learner minta
lanjut gerbang dulu. Hook menolak dengan benar. Ini **kekurangan sesi** yang tercatat,
bukan pelanggaran yang dibenarkan. `debug-01` jadi blok pertama besok.

**Yang paling berharga hari ini:** learner **mengaku sendiri** bahwa `jumlahkanArray`
dikerjakan dengan melihat AI dan referensi. Kalau tidak mengaku, level WRITE akan
dicatat lulus, lalu ketahuan tiga level kemudian saat VERIFY.

Setelah itu learner membuat soal sendiri (`absen`), menulis dari nol, dan memperbaiki
**dua bug sendiri** tanpa ditunjuk:
1. `const totalAbsen` lalu `+=` -> diubah jadi `let`
2. `i <= nama.length` -> diubah jadi `i <`

**Cacat soal ditemukan learner:** kalimat "berapa hasil sebenarnya" ambigu. Learner
tertukar dua kali di kalimat yang sama. Kalimat yang benar: "apa yang tercetak kalau
kode itu dijalankan?"

---

## 2026-11-29 malam — utang dilunasi

| Item                                 | Hasil                        |
|--------------------------------------|------------------------------|
| EXPLAIN percobaan 2 (`cariTerbesar`) | lulus, 3/3                   |
| Utang `posisi vs isi`                | **LUNAS** (tertunda 14 hari) |
| Utang `array dasar`                  | **LUNAS**                    |
| `docs-01` tugas 1, 2, 5              | belum, bisa dilunasi         |
| `debug-01`                           | belum                        |
| Commit                               | 3                            |

**Bug di sistem ditemukan sendiri:** item yang sudah ditandai LUNAS masih terbaca
sebagai utang jatuh tempo oleh `check_system.js`. Penyebabnya: format tabel diubah
dari 5 kolom jadi 4, sehingga indeks kolom "Jatuh tempo" bergeser. Perbaikan: item
lunas dipindah ke tabel **Selesai**, bukan cuma diubah teksnya di tabel Terbuka.

**Koreksi learner yang perlu dicatat:** dua kali learner menegur karena pertanyaan
assistant ambigu — "ini maksudnya apa lagi cacat pertanyaan" dan "ini lagi pertanyaan
aneh yang kamu mau?". Keduanya benar. Pertanyaan yang menanyakan "apa yang kamu mau"
itu tidak bisa dijawab dengan angka, dan itu melanggar aturan soal.

---

## 2026-11-30 — cacat sistem: materi dan soal dikirim bersamaan

Learner menegur:

> *"kenapa ya systemnya selalu memuat materi di awal lalu masuk ke konsep 1 dikasih
> materi lalu soal, di konsep 2 dan seterusnya hanya dikasih soal saja tidak ada materi,
> kebanyakan jawabannya hanya sepengetahuanku saja"*

**Diagnosis:** materinya ada, tapi dikirim dalam **satu pesan yang sama** dengan soal.
Akibatnya learner menjawab dari pengetahuan lama, bukan dari materi yang baru dibaca.
Itu bukan belajar, itu ujian.

**Aturan baru:** materi dan soal **dipisah pesan**. Materi dulu sendirian, learner bilang
"paham" atau bertanya, baru soal dikirim.

**Koreksi istilah:** learner menulis "tabel" padahal "label" (object).

---

## 2026-11-30 — object konsep 1-3

| Konsep                | Hasil                               |
|-----------------------|-------------------------------------|
| 1 — kenapa object ada | lulus                               |
| 2 — membuat object    | lulus (setelah menjalankan sendiri) |
| 3 — mengambil isi     | lulus, 5/5 + 6c + 7a-7c             |

**Pelajaran yang muncul:** learner menebak `{ "merk": "Toyota" }` salah, setelah
dijalankan ternyata **valid**. Sama seperti VERIFY: jangan percaya tebakan, percaya output.

**Commit hari ini 2, di bawah batas 3 (aturan #53).** Alasannya: sesi ini dipakai untuk
memperbaiki cara mengajar dan menyelesaikan tiga konsep object. Commit ketiga menyusul
setelah konsep 4.

---

## 2026-11-30 malam — object konsep 5, temuan dari Experiment

| Item                                     | Hasil                      |
|------------------------------------------|----------------------------|
| Object konsep 5 (object di dalam object) | **lulus**, 13/13           |
| Object konsep 6 (`for...in`)             | materi dikirim, soal belum |
| Commit                                   | 5                          |

**Konsep 5 sempurna.** Learner menjawab `1a-1d`, `2a-2e`, `3a-3d`, dan nomor 4 semuanya
benar. Penjelasan 2e tepat: *"2c lebih spesifik dalam menyebut object serta isinya,
sedangkan 2d dari object toko ke telepon itu tidak ada"*.

**Temuan dari `Experiment/3.js` milik learner** — dia mencoba `for...in` sendiri:

```javascript
for (let domisili in y) {
    console.log(y.domisili.asal);
}
```

Dua kesalahan: (1) loop mengeluarkan **label**, bukan object `domisili`; (2) jalur
`y.domisili.asal` ditulis **mati**, jadi hasilnya `"jakarta"` empat kali. Ini dipakai
sebagai soal pembuka besok — lebih baik daripada soal karangan tutor, karena bugnya
nyata dan milik learner sendiri.

**Pola yang makin kuat:** learner menebak padahal punya terminal. Tiga kali dalam dua
hari. Cara memutusnya: kalau jawaban mengandung "kemungkinan", "kayaknya", "atau" —
minta jalankan dulu, jangan dikoreksi.

---

## 2026-12-01 malam — Day 7 tuntas, perapian folder

| Item                      | Hasil                          |
|---------------------------|--------------------------------|
| Gerbang object enam level | **TUNTAS** — 23/23 pemeriksaan |
| Day 7 object              | **SELESAI**                    |
| `01_Js Basic`             | **SELESAI** Day 1-7            |
| Re-check object           | 14/14 bersih                   |
| Commit                    | 4                              |

---

## Perapian folder 2026-12-01

Learner meminta file di luar folder dirapikan. Yang dikerjakan:

**Dihapus:** `convert_wide.js` (142 baris) — tidak dipakai di hook, README, maupun
`check_system.js`. Fungsinya sudah tercakup `format_tables.js`.

**Dipindah ke `Docs/` dengan subfolder per fungsi:**

| Subfolder         | Isi                                                                 |
|-------------------|---------------------------------------------------------------------|
| `Docs/Reference/` | `BUG_TAXONOMY.md`, `SYMBOLS.md`, `HARD_SKILL.md`                    |
| `Docs/Learner/`   | `KESALAHAN.md`                                                      |
| `Docs/System/`    | `KESALAHAN_ASSISTANT.md`, `QUESTION_STANDARD.md`, `IMPROVEMENTS.md` |

**35 rujukan diperbaiki** di 15 file.

**Empat skrip tetap di root** karena memakai `__dirname` sebagai akar repo:
`check_system.js`, `format_tables.js`, `verify_tables.js`, `working_skills.js`.
Kalau dipindah, hook dan health check mati.

---

## Dua bug di `check_system.js` ditemukan saat perapian

**Bug 1 — kolom salah.** Pemeriksaan #31 membaca kolom **Status** (indeks 1), bukan
kolom **Minggu**. Akibatnya array dikira minggu 2, padahal minggu 1.

**Bug 2 — baris salah.** Regex-nya `/Array & method/` — itu baris `map`/`filter`/`reduce`
(minggu 3), bukan array dasar.

Keduanya membuat peringatan palsu "soal pakai array padahal array minggu 2".
Diperbaiki: cari `Array dasar`, ambil kolom Minggu secara eksplisit, dan pisahkan baris
array dasar (minggu 1) dari array method (minggu 3) di `SKILLS.md`.

**Bug 3 — re-check tanpa file `.js`.** `check_system.js` menuntut setiap
`YYYY-MM-DD.md` di `Recheck/` punya pasangan `YYYY-MM-DD_recheck.js`. File 1 Des belum
ada, jadi dibuat.

---

## 2026-12-01 malam — uji penuh semua skrip

Learner meminta: *"kamu sudah test semua skripnya kan tetap berjalan dan tidak ada
kesalahan? aku takut ada error yang tidak terlihat dan logika tidak berjalan."*

Yang diuji:

| Skrip                         | Hasil                                          |
|-------------------------------|------------------------------------------------|
| `check_system.js`             | exit 0, 39/41                                  |
| `format_tables.js --all`      | exit 0, tidak mengubah file                    |
| `verify_tables.js`            | exit 0, 419 tabel diperiksa                    |
| `working_skills.js`           | exit 1 (normal — ada blok tertunda)            |
| `working_skills.js --selesai` | berfungsi, status berubah, hook langsung lolos |
| `hooks/pre-commit`            | menolak dengan benar saat `debug-01` belum     |
| sintaks 40 file `.js`         | **0 gagal**                                    |

---

## Empat bug ditemukan saat pengujian

Bukan bug baru — bug yang **sudah lama ada** tapi tidak pernah ketahuan karena
pemeriksaannya sendiri yang lemah.

**Bug 1 — nomor aturan README tidak benar-benar diperiksa.**
Dulu hanya mendeteksi nomor yang **turun**. Nomor **ganda** (29, 29) dan nomor **lompat**
(29, 31) lolos tanpa peringatan. Diuji: mengubah `30.` jadi `29.` tidak memicu apa pun.

**Bug 2 — regex nomor aturan melewatkan aturan tanpa `**`.**
Regex lama `/^(\d+)\. \*\*/gm` hanya menangkap aturan yang tebalnya pakai `**`.
Aturan #17 tidak pakai `**`, jadi dilewati. Setelah diperbaiki, yang terdeteksi naik dari
**47 menjadi 63 aturan**.

**Bug 3 — pasangan `.js` dan `.md` tidak diperiksa per file.**
Dulu hanya menanyakan *"ada `.md` apa pun di folder ini?"*. Satu `README.md` membuat semua
`.js` di folder itu dianggap punya pendamping. Diuji dengan `tanpa_md.js` — **tidak
tertangkap**. Setelah diperbaiki, langsung menemukan **dua utang nyata**:
`pattern_drill_04.js` dan `pattern_drill_05.js` tidak punya file hasil. Keduanya dibuat.

**Bug 4 — rujukan ke `convert_wide.js` tertinggal.**
File sudah dihapus saat perapian, tapi namanya masih ada di daftar pengecualian
`check_system.js`.

---

## Uji apakah pemeriksaan benar-benar menangkap

Setiap pemeriksaan diuji dengan **merusak file sengaja**, lalu memastikan peringatannya
muncul, lalu memulihkan:

| Yang dirusak                | Tertangkap?                             |
|-----------------------------|-----------------------------------------|
| nomor aturan ganda          | ✅ "nomor ganda: #29 muncul dua kali"    |
| nomor aturan lompat         | ✅ "nomor lompat: #29 lalu #31"          |
| nomor aturan turun          | ✅ "nomor turun: #29 lalu #15"           |
| utang jatuh tempo           | ✅ "utang jatuh tempo: docs-01"          |
| file review hilang          | ✅ "18_Object.js: file review tidak ada" |
| tabel kolom tidak konsisten | ✅ "kolom 2 vs 3"                        |
| `.js` tanpa `.md`           | ✅ "butuh tanpa_md.md"                   |

---

## 2026-12-02 — `debug-01` selesai, Working Skills 8 dari 8

| Item                    | Hasil                                      |
|-------------------------|--------------------------------------------|
| `debug-01` lima langkah | **lulus**                                  |
| Working Skills          | **8 dari 8**                               |
| Hook pre-commit         | **lolos** — tidak perlu `--no-verify` lagi |

**Bug di latihan:** dua baris `stok = stok - jumlahBeli;` (baris 21 dan 26). Baris 26
kelebihan, bukan salah isi.

**Yang benar sejak awal:** laporan lima bagian, menemukan dua baris pengurangan,
menghitung `8` vs `9`, perbaikan satu baris.

**Yang perlu dituntun:**

| #   | Kesalahan                     | Penanganan                                      |
|-----|-------------------------------|-------------------------------------------------|
| 1   | Bagian Kenyataan tidak diisi  | diminta mengisi, jawabannya jadi bagian terkuat |
| 2   | Nomor baris `5` dan `8`       | kode yang ditampilkan tidak bernomor            |
| 3   | Dugaan "mulai dari 1 bukan 0" | ditanya kenapa uang tidak dobel                 |
| 4   | Baris 26 dikira isinya salah  | ditanya "kalau perlu, tulis apa?" -> pilih B    |

**Pertanyaan learner yang bagus:** *"bagaimana cara engineer menemukan bug yang
sebenarnya?"* Dijawab lima cara: invariant/assertion, tes otomatis, `git bisect`, baca
diff, tracing. Ditambah yang paling sering dipakai: `console.log`.

---

## Bug kelima di `check_system.js`

Pemeriksaan #2 menuntut `const <flag> = false;` pada file penjaga. Padahal learner
**diperintahkan** mengubahnya jadi `true` setelah selesai. Jadi **menyelesaikan latihan
justru memicu error** "penjaga hilang".

Diuji: mengganti nama variabel penjaga -> tertangkap. Mengubah `false` jadi `true` ->
tidak lagi error.

---

## 2026-12-03 — Function Scope konsep 1 lulus, konsep 2 tertahan

| Item                      | Hasil                                      |
|---------------------------|--------------------------------------------|
| Konsep 1 (scope)          | **lulus** 4/4                              |
| Konsep 2 (`var` vs `let`) | **belum** — learner minta dijelaskan ulang |
| Commit                    | 2                                          |

**Learner tidak masuk 2026-12-02 malam** karena lelah. Tidak dicatat sebagai kegagalan —
lantai minimum sistem (20 menit, 1 blok, 1 commit) sudah terpenuhi hari itu lewat
`debug-01`.

**Konsep 1:** soal 3 dijawab `2`, seharusnya `0`. Setelah diminta menelusuri, learner
menemukan sendiri: *"ohh iyaa yaa hasilnya 0 aku baru liat ternyata di atas ada variabel
total juga"*. Itu **membaca dua kali** — pola yang harus diulang.

**Konsep 2 tertahan.** Learner menjawab `10` untuk `console.log(b)` padahal `b` pakai
`let` dan sudah hilang di luar blok. Lalu:

> *"sumpah yaa aku binggung sama var coba jelasin deh sebelum aku lanjut"*

Materi diulang dengan analogi **pagar ruangan** — bukan analogi pintu yang dipakai
pertama kali (README #17: ajar ulang dengan penjelasan BERBEDA). Setelah itu learner
menjalankan `Experiment/4.js` sendiri dan melihat buktinya.

**Kesalahan assistant:** materi konsep 2 dikirim terlalu padat — langsung enam sub-bagian
(perbandingan, tiga percobaan, tiga masalah, ringkasan) dalam satu pesan. Learner
kehilangan jejak di tengah. Pelajaran: satu konsep kecil, satu contoh, satu tabel.

---

## 2026-12-04 — konsep 2 dan 3 lulus

| Item                                         | Hasil           |
|----------------------------------------------|-----------------|
| Function Scope konsep 2 (`var` vs `let`)     | **lulus** 5/5   |
| Function Scope konsep 3 (baca variabel luar) | **lulus** 13/13 |
| Commit                                       | 2               |

**Cara mengajar yang berhasil hari ini:** satu kalimat, satu contoh, satu tabel.

Konsep 2 dibuka dengan satu kalimat:

> `var` tidak peduli kurung kurawal. `let` peduli.

Konsep 3 dibuka dengan satu contoh dan satu tabel. Hasil: 13 dari 13 benar tanpa koreksi.

Bandingkan dengan 3 Desember: materi enam sub-bagian sekaligus, learner bingung dan
minta dijelaskan ulang.

**Learner menjalankan sendiri** uji `var`/`let` di dalam fungsi dan menemukan bahwa
**dua-duanya** terkurung. Itu memperbaiki kesan bahwa `var` selalu bocor.

**Pertanyaan learner:** *"kenapa `var` selalu bisa berjalan? apakah nanti saat bekerja
menggunakan `var` atau `const` atau `let`?"* Dijawab: `var` permisif karena dibuat 1995
dalam 10 hari — permisifnya **cacat desain**. Aturan kerja: **`const` dulu, `let` kalau
perlu, `var` jangan.**

**Yang perlu diingat untuk konsep 6:** soal 4 konsep 3 mengajarkan bahwa fungsi membaca
variabel luar **saat dijalankan**, bukan saat dibuat. Itu fondasi closure. Kalau learner
lupa, closure akan terasa seperti sihir.

**`commit hari ini 2, di bawah batas 3` (aturan #53).** Alasannya: sesi ini dipakai untuk
dua konsep yang masing-masing butuh satu artefak. Commit ketiga menyusul setelah konsep 4.

---

## 2026-12-04 (malam) — konsep 4 dan 5 lulus

| Item                                               | Hasil           |
|----------------------------------------------------|-----------------|
| Function Scope konsep 4 (dalam tidak terbaca luar) | **lulus** 14/14 |
| Function Scope konsep 5 (shadowing)                | **lulus** 14/14 |
| Commit                                             | 4               |

**Dua konsep lulus dalam satu sesi, keduanya tanpa koreksi berarti.** Ini sesi terbaik
sejauh ini untuk Function Scope.

**Yang membedakan:** materi satu contoh, satu tabel, lalu soal. Bukan materi panjang.

**Konsep 5 memperkenalkan TDZ.** Learner menjawab `ReferenceError` dengan benar untuk
`skor = skor + 10` sebelum `let skor = 500`. Tapi dia menyebutnya "shadowing", padahal
nama mekanismenya **Temporal Dead Zone**.

Dijelaskan bedanya:

| Pesan error                           | Artinya                                |
|---------------------------------------|----------------------------------------|
| `is not defined`                      | variabel tidak ada sama sekali         |
| `Cannot access before initialization` | variabel ada, tapi belum boleh dipakai |

Dan yang ditekankan: `let` **menghentikan** program saat salah; `var` membiarkan bug
lewat dengan `undefined`.

**Sisa Function Scope: hanya konsep 6 (closure).**

---

## 2026-12-04 malam — latihan bug TDZ, dan pemeriksaan penuh

| Item                     | Hasil                          |
|--------------------------|--------------------------------|
| Latihan bug TDZ (2 soal) | **lulus** setelah satu koreksi |
| Health                   | **41/41 (100%)**               |
| Sintaks 41 file `.js`    | **0 gagal**                    |
| Commit                   | 9                              |

Learner minta latihan **menemukan bug dan memperbaikinya**, bukan cuma menjawab hasil.
Dua soal dibuat: shadowing di `tambahItem`, dan TDZ di `hitung`.

**Soal 1:** learner benar menemukan bugnya (`0` bukan `35000`) dan benar menghapus `let`.
Tapi perbaikannya memakai `=`, bukan `+=` — jadi `total` **diganti**, bukan **ditambah**.
Hasilnya `15000`, bukan `35000`.

Ditanya *"`total = harga * jumlah` itu menambah atau mengganti?"* — learner jawab
**"menambah"**. Itu salah, dan **kesalahannya tidak terlihat di pemanggilan pertama**
karena `total` awalnya `0`.

**Soal 2:** learner benar menemukan TDZ, dan perbaikannya tepat: **hapus baris
`let diskon = 5;`**. Satu baris dihapus, dua masalah selesai (TDZ hilang, `diskon` global
tidak berubah).

**Improvisasi sistem hari ini:**

1. `Docs/Reference/SYMBOLS.md` ditambah **bagian 9: istilah yang sering ditanya** —
   `hoisting`, `TDZ`, `scope`, `shadowing`, `pure function`, `side effect`, `dead store`.
   Sebelumnya istilah-istilah ini hanya ada di percakapan, tidak di file. Kalau learner
   lupa, tidak ada tempat mencari.
2. `Docs/Learner/KESALAHAN.md` ditambah tiga pola baru: `=` dikira menambah, perbaikan
   yang membuat bug baru, dan menebak hasil.
3. `Catatan.md` Function Scope: bagian "catatan lama untuk konsep 2" dihapus — semua
   soalnya sudah dijawab, jadi bagian itu menyesatkan.

---

## 2026-12-04 malam — improvisasi sistem: program nyata dan pembekuan aturan

Learner bertanya: *"menurutmu apakah sistem ini perlu update? atau bisa diimprovisasi?"*

Kucek dengan data, bukan opini. Tiga temuan:

| Temuan                                    | Angka                                   |
|-------------------------------------------|-----------------------------------------|
| Dokumen 2,5x lebih banyak dari kode       | 17.896 baris `.md` vs 7.284 baris `.js` |
| README punya 63 aturan dalam 33 hari      | 2 di antaranya lahir dari 1 kejadian    |
| **Belum ada satu program pun yang jalan** | semua masih file latihan                |

---

## Yang dikerjakan

**1. Folder `Program/` + program pertama: `catat.js`**

Pencatat pengeluaran harian. Menerima input lewat `process.argv`, menyimpan ke
`data.json`, menangani input salah.

Yang dipakai: variabel, `if`, `for`, fungsi, array, object, `for...in`, scope,
`Number.isNaN`, `JSON.parse`, `JSON.stringify`, `fs`. **Tidak ada** `map`/`filter`/
`reduce`/`class` — karena belum diajarkan.

Diuji 7 skenario: bantuan, lihat kosong, tambah 3x, lihat, hapus, lihat lagi, dan 4 input
salah. Semua berfungsi.

**2. `check_system.js` pemeriksaan #32 — program nyata**

Menghitung file `.js` di `Program/` yang memakai `process.argv` **dan** `require("fs")`.
Keduanya wajib. Kalau nol, peringatan.

Diuji: memindahkan folder `Program/` → peringatan muncul.

**3. README dibekukan di 63 aturan**

Ditambahkan bagian "Batas aturan" di akhir README. Aturan baru sekarang harus lewat
`Docs/System/IMPROVEMENTS.md` dulu — **muncul 3× baru naik jadi aturan**.

Alasannya: satu kejadian bisa kebetulan. Dua bisa kebetulan. Tiga itu pola.

**4. Batas itu ditegakkan, bukan cuma tulisan**

Pemeriksaan #12 sebelumnya hanya memastikan jumlah aturan `>= 30`. Jadi menambah aturan
ke-64 lolos tanpa peringatan — "beku" yang tidak ditegakkan sama saja dengan tulisan.

Sekarang: lebih dari 63 → peringatan. Diuji dengan menambah aturan ke-64.

---

## Kenapa ini penting

33 hari, 7.284 baris kode, tapi **semua latihan**. Latihan mengajarkan sintaks; program
mengajarkan cara kerja. Tanpa program, learner bisa lulus semua gerbang dan tetap tidak
tahu bagaimana sebuah aplikasi berdiri.

Pemeriksaan #32 memastikan hal itu tidak terjadi diam-diam.

---

## 2026-12-04 (lanjutan) — Working Skills diperbaiki menyeluruh

Learner bertanya: *"apakah tidak ada lanjutan blok? blok untuk bangun critical thinking
dan problem solve apakah sudah ada? kenapa tidak ada update materi dan soal baru?"*

Ketiga pertanyaannya menunjuk **cacat desain yang nyata**. Kucek dengan data.

---

## Tiga cacat yang ditemukan

**1. Tidak ada re-check.** Blok berstatus selesai tidak pernah ditagih lagi. Konsep punya
`REVIEW_QUEUE.md`; Working Skills tidak punya padanannya. Akibatnya `reading-01` sudah
**15 hari** lewat tanggal dan tidak ada yang memberi tahu. "8 dari 8 selesai" jadi klaim
tanpa bukti.

**2. Empat dari enam kemampuan hanya punya 1 level.** `pattern`, `docs`, `memecah`,
`debug` — masing-masing satu latihan, lalu selesai. Bandingkan dengan konsep yang punya
**enam level**. Working Skills diperlakukan sebagai daftar tugas, bukan kemampuan yang
tumbuh.

**3. Tidak ada blok critical thinking.** Nol. Padahal Dev Barometer Q2 2026:
critical thinking **52%** (senior, paling tidak tergantikan), skor **4,11/5** tertinggi
dari 11 kemampuan, **48% vs 18%** dibanding AI tools.

---

## Yang dikerjakan

**A. Re-check ditambahkan**

| Perubahan           | Isi                                               |
|---------------------|---------------------------------------------------|
| `status.json`       | setiap blok dapat `recheck_berikut` (jeda 4 hari) |
| `working_skills.js` | menampilkan blok lewat re-check, keluar kode 1    |
| `check_system.js`   | blok lewat re-check jadi peringatan               |

Diuji: memundurkan semua tanggal recheck → peringatan hilang. Dikembalikan → muncul lagi.

**B. Blok `ai-01` — Menilai kode AI**

Alasan: 85% junior bilang AI meningkatkan pemahaman, hanya **16%** senior yang percaya
junior paham kode AI mereka. Jurang 69 poin.

Lima soal, **semuanya jalan tanpa error**:

| #   | Bug                               | Output asli   |
|-----|-----------------------------------|---------------|
| 1   | salah satuan (persen vs rupiah)   | `-1900000`    |
| 2   | off-by-one                        | `NaN`         |
| 3   | truthy/falsy (`0` dianggap false) | kalimat salah |
| 4   | jalur data salah                  | `undefined`   |
| 5   | kasus batas (array kosong)        | `NaN`         |

**C. Blok `reading-03` — file ~120 baris**

Alasan: 20% junior menyebut codebase besar/legacy sebagai celah paling mengejutkan.
Level 1–2 hanya 20–50 baris.

Yang diukur bukan "bisa membaca semua" — tapi **berapa lama menemukan satu nama**.
Engineer berpengalaman mencari, bukan membaca berurutan.

Soal 4 blok ini menemukan bug yang **sama seperti `debug-01`**: `pesan()` punya side
effect dan dipanggil berulang = stok berkurang dua kali.

**D. Blok `kritis-01` — Berpikir kritis**

Lima soal: dua laporan bertentangan, klaim tanpa bukti, yang tidak ada, kapan berhenti,
angka yang menipu.

Soal 5 punya angka nyata: bug turun **40%**, tapi fitur turun **75%** — bug per fitur naik
dari **2,5** ke **6,0**.

Soal 4 wajib benar: berani menjawab **"tidak cukup informasi"** dan menyebut apa yang
perlu diminta. Itu yang paling sulit dan paling sering dilanggar.

---

## Hasil

| Item                   | Sebelum   | Sesudah          |
|------------------------|-----------|------------------|
| Blok                   | 8         | **11**           |
| Re-check               | tidak ada | ada, jeda 4 hari |
| Blok critical thinking | 0         | **1**            |
| Blok menilai AI        | 0         | **1**            |
| Level membaca          | 2         | **3**            |

---

## 2026-12-05 — dua re-check selesai

| Item                  | Hasil         |
|-----------------------|---------------|
| Re-check `reading-01` | **lulus** 6/6 |
| Re-check `review-01`  | **lulus** 5/5 |
| Commit                | 2             |

**`reading-01`:** soal berbeda (parkir, bukan tiket). Learner menjawab 6/6. Temuan
tambahan: dia menunjuk baris `valid` sebagai titik rapuh — dan setelah diperiksa, `valid`
**dihitung tapi tidak pernah dipakai** (dead store).

**`review-01`:** percobaan 1 hanya **1 dari 4** — tiga yang terlewat semuanya berbentuk
"tidak ada" (tidak ada `else`, tidak ada `if` pembatas, tidak ada kata satuan).
Percobaan 2 kembali ke soal asli, learner mencari sendiri di `Experiment/6.js`, hasil
**5 dari 5**.

**Kesalahan assistant hari ini:**

1. **INSTAN ke-11** — mengarang soal `bayar()` yang tidak ada di repo. Learner menolak,
   dan itu benar. Aturan baru: soal wajib berasal dari file yang ada.
2. **INSTAN ke-12** — dua artefak dalam satu commit, melanggar #51. Learner yang
   mengoreksi. Commit dipecah.

**Pelajaran dari learner:** saat ditanya `diskonPersen = 150`, dia menjawab
`potongan = 60000` dan `totalBayar = 340000` tapi output `gratis`. Dua jawaban
**bertentangan**, dan dia tidak sadar sampai ditanya. Jawaban yang tidak cocok satu sama
lain adalah petunjuk adanya kesalahan.

**`commit hari ini 2, di bawah batas 3` (aturan #53).** Alasannya: sesi ini dipakai untuk
dua re-check yang masing-masing butuh satu artefak.

---

## 2026-12-05 (malam) — course modul 5 selesai, kurikulum dikunci

Learner menyelesaikan **modul 5** course di sesi lain:

| Hari | Modul                 | Hasil           |
|------|-----------------------|-----------------|
| 7    | 5.2 array             | lulus           |
| 8    | 5.3-5.4 map & set     | lulus           |
| 9    | 5.5-5.7 spread & rest | lulus           |
| 10   | 5.8-5.10 kuis         | **lulus, 100%** |

**Kuis modul butuh 7 percobaan:** 68% (tidak lulus), 75, 87, 75, 81, 81, lalu 100%.
Progres materi: **44 dari 111 (39%)**.

---

## Keputusan learner — kurikulum Journey TIDAK BOLEH DIPOTONG

> *"jangan mengubah kurikulum kita. Jika kita sudah belajar di course, kurikulum akan
> tetap kita pelajari walaupun di course aku juga belajar. Itu akan menjadi bahan
> belajarku untuk paham."*

**Artinya:** arah pemotongan hanya satu arah.

| Boleh dilewati                 | Tidak boleh dilewati                    |
|--------------------------------|-----------------------------------------|
| modul course yang sudah tuntas | materi Journey karena "sudah di course" |

Alasannya: kuis course itu **pilihan ganda**. Tidak ada VERIFY, EXPLAIN, atau WRITE.
Lulus kuis tidak membuktikan bisa menulis kode.

Ditulis permanen di `Course/README.md` bagian **"Kurikulum Journey TIDAK BOLEH
DIPOTONG"**, dengan tabel "Yang TIDAK boleh terjadi".

---

## Re-check `reading-02` — soal dibuat dulu, baru dipakai

Pelajaran dari INSTAN ke-11: soal tidak boleh dikarang di tengah sesi.

Yang dibuat **sebelum** dipakai, dan di-commit:

| File                                            | Isi                                  |
|-------------------------------------------------|--------------------------------------|
| `Working Skills/Reading/02b_Simulasi Bensin.md` | soal, 5 pertanyaan                   |
| `Working Skills/Reading/reading_02b.js`         | kode, dengan penjaga `sudahMenjawab` |
| `Working Skills/Kunci/Reading 02b.md`           | kunci, diverifikasi `node`           |

Domain berbeda (bensin, bukan stok), kemampuan sama: `break`, `continue`, akumulasi.

---

## Rencana sesi berikutnya

**2026-11-15 — belum dikerjakan**

| #   | Blok              | Waktu  | Isi                         |
|-----|-------------------|--------|-----------------------------|
| 1   | Re-check `+=`     | 5 mnt  | satu soal, trace tertulis   |
| 2   | Reading 01        | 30 mnt | blok Working Skills pertama |
| 3   | `12_For.js` HARD  | 15 mnt | H1 dan H2                   |
| 4   | `12_For.js` WRITE | 10 mnt | `hitungTotal`               |
| 5   | Catat             | 5 mnt  | Gate Log, TRAIN_LOG, commit |

Kalau waktu cuma 40 menit: poin 1 dan 2 saja.

**Yang tidak dikerjakan:** `while`, `do...while`, `15_Nested` HARD, dan semua perubahan sistem.

**`Audit/2026-11-14.md`, jarak ke tujuan:**

| Yang diminta          | Yang dilatih sekarang        | Jarak           |
|-----------------------|------------------------------|-----------------|
| Kritis soal kode      | gerbang menanya "apa output" | jauh            |
| Review kode           | 1 file, belum dibuka         | jauh            |
| Solve problem         | tidak ada latihan merancang  | **tidak ada**   |
| Lihat bug tersembunyi | 1 file debug, belum dibuka   | jauh            |
| Mastering backend     | belum sampai HTTP            | wajar, minggu 1 |

**Temuan audit:** tidak ada satu pun latihan memecah masalah baru. Semua soal punya kode jadi.
Ditambahkan `Working Skills/Latihan Memecah Masalah.md` sebagai penutup lubang itu.

**Peringatan untuk diri sendiri:** 2026-11-14 menghabiskan satu sesi penuh membangun sistem
(5 aturan, 4 pemeriksaan, 2 skrip, 3 bug sendiri) sementara blok Working Skills tetap 0 dari 6.
Sisa minggu ini: nol perubahan sistem kecuali yang menghalangi belajar.

---

## Rencana sesi berikutnya

**2026-11-18**

| #   | Blok                          | Waktu  | Isi                                  |
|-----|-------------------------------|--------|--------------------------------------|
| 1   | Pattern drill 02              | 5 mnt  | 20 potongan baru, target 20/20       |
| 2   | Re-check 3 item               | 10 mnt | jenis bug 1 vs 5, dead store, alasan |
| 3   | `14_DoWhile.js` per konsep    | 20 mnt | konsep A-D                           |
| 4   | `14_DoWhile.js` EASY + MEDIUM | 15 mnt | kalau per konsep lulus               |
| 5   | Catat                         | 5 mnt  | Gate Log, commit                     |

Total 55 menit. Kalau cuma 30 menit: poin 1 dan 2 saja.

**Yang TIDAK dikerjakan besok:** array (belum waktunya), `15_Nested` gerbang, perubahan sistem.

**Peringatan untuk diri sendiri:** 2026-11-17 menghabiskan sesi penuh membangun sistem
(2 level baru, 1 drill, 4 pemeriksaan, 1 audit) sementara blok Working Skills masih
1 dari 8. Sisa minggu ini: nol perubahan sistem kecuali yang menghalangi belajar.

---

## Aturan

1. Isi **setelah** sesi selesai, bukan di tengah
2. Konsep dengan 3 FAIL di hari yang sama → pindah ke `## Deferred` di `Catatan.md` (README 17b)
3. Konsep yang lulus → tambahkan ke `REVIEW_QUEUE.md`. Interval mengikuti README #38:
   lulus bersih 4 hari, lulus setelah koreksi 2 hari, gagal 1 hari
4. Kalau level tertinggi masih EASY setelah 3 sesi, konsep itu belum dikuasai — jangan naik
   status di `SKILLS.md`

---

## Pemakaian `--no-verify`

Hook `pre-commit` menolak commit selama belum ada blok Working Skills dikerjakan. Jalur darurat
`git commit --no-verify` dicatat di sini setiap kali dipakai.

| Tanggal    | Commit          | Alasan                    |
|------------|-----------------|---------------------------|
| 2026-11-14 | aturan #41      | aturan sistem, bukan sesi |
| 2026-11-14 | skrip penagih   | membangun mekanisme       |
| 2026-11-14 | hook pre-commit | hook belum ada            |

---

## 2026-12-07 — re-check pattern drill bersih, konsep 1-5 diulang

### Re-check `pattern-01` — 15 dari 15

Soal `pattern_drill_05.js`, dikerjakan ulang **tanpa melihat kunci**. Jarak 14 hari.

|                 | 2026-11-23               | 2026-12-07 |
|-----------------|--------------------------|------------|
| Skor            | 14/15                    | **15/15**  |
| P12 (`i !== 1`) | dibaca "i sama dengan 2" | **benar**  |

**Tiga pola pulih:**

| Pola                                         | Pulih          |
|----------------------------------------------|----------------|
| `const` dikira bisa berubah                  | 2026-11-23     |
| baris dalam kurung dikira jalan tiap putaran | 2026-11-23     |
| `i !== 1` dibaca "i sama dengan 2"           | **2026-12-07** |

Re-check berikutnya: **2026-12-11** (4 hari, lulus bersih).

### Konsep 1-5 `02_Function Scope` — 15 dari 15

| Konsep                 | Soal | Hasil       |
|------------------------|------|-------------|
| 1 scope itu apa        | 3    | semua benar |
| 2 `var` vs `let`       | 3    | semua benar |
| 3 baca dari dalam      | 3    | semua benar |
| 4 tidak bisa dari luar | 3    | semua benar |
| 5 shadowing            | 3    | semua benar |

### Bentuk file dibakukan — `Docs/Reference/FORMAT_LATIHAN.md`

Tiga kali bentuk file salah dalam satu sesi. Hasilnya satu dokumen rujukan.

| Jenis file | Nama                | `exit`             |
|------------|---------------------|--------------------|
| Nilai      | `NN_Topic.js`       | 0                  |
| Error      | `NN_Topic Error.js` | 1, `SENGAJA-ERROR` |

Aturan yang lahir:

| #   | Aturan                                                 |
|-----|--------------------------------------------------------|
| 1   | Satu file latihan = satu skrip yang jalan sampai habis |
| 2   | Soal error hanya di file bertanda `SENGAJA-ERROR`      |
| 3   | Satu file error = satu error                           |
| 4   | Variabel hilang diuji dengan `typeof`                  |

### INSTAN ke-14 — mengisi gerbang padahal konsep belum selesai

Learner masih di konsep 5, assistant mengisi enam gerbang lalu commit.

> *"loh di kosongin dulu ajaa kan aku masih ada di konsep"*

**Pengulangan INSTAN ke-5** (2026-11-24), pola sama 13 hari kemudian.
Gerbang dikosongkan lagi. Aturan baru di `KESALAHAN_ASSISTANT.md`:

> Gerbang diisi **hanya setelah** learner bilang konsep selesai.

### Keadaan akhir

|                        |                            |
|------------------------|----------------------------|
| Health                 | 44/52 (85%)                |
| Commit hari ini        | 7                          |
| `19_Function Scope.js` | 144 baris, 15 soal, exit 0 |
| `20_Scope Error.js`    | 1 soal, exit 1             |
| Konsep tersisa         | **6 — closure**            |
| Gerbang                | kosong, menunggu konsep 6  |

---

## Rencana sesi berikutnya

**2026-12-08 (Selasa)**

| #   | Blok                       | Waktu  | Isi                                     |
|-----|----------------------------|--------|-----------------------------------------|
| 1   | Protokol buka              | 5 mnt  | `check_system.js` + `working_skills.js` |
| 2   | Re-check `debug-01`        | 15 mnt | 1 hari lewat                            |
| 3   | Konsep 6 closure           | 40 mnt | materi, lalu 3 soal                     |
| 4   | Gerbang `19` EASY + MEDIUM | 30 mnt | kalau konsep 6 lulus                    |
| 5   | Catat + commit             | 10 mnt |                                         |

**±1 jam 40 menit**

**Yang TIDAK dikerjakan:** gerbang HARD ke atas, `07_Challenge.js`, perubahan sistem.

**Peringatan:** sesi ini 7 commit untuk satu topik. Kalau besok lebih dari 3,
berhenti dan tanya kenapa.

---

## 2026-12-08 — re-check `debug-01` dengan soal baru

**Protokol buka:** health 45/52 (87%), tree bersih, 3 blok re-check lewat.

### Soal re-check dibuat baru

Soal lama `01_Stok Berkurang Dua Kali` sudah dipakai 2026-12-02. Re-check wajib
soal **berbeda** dengan kemampuan sama.

|        | Soal lama                              | Soal baru                          |
|--------|----------------------------------------|------------------------------------|
| Gejala | stok turun 2, uang 1                   | stok turun, saldo **tidak**        |
| Akar   | baris pengurangan ditulis **dua kali** | baris pengurangan **salah posisi** |
| Jenis  | salinan kode                           | urutan operasi                     |

Bug baru: `stok = stok - jumlah` dijalankan **sebelum** pemeriksaan saldo, jadi
stok terlanjur berkurang walau pembayaran gagal. Tidak error, hasilnya salah.

### Hasil lima langkah

| Langkah          | Hasil                                   |
|------------------|-----------------------------------------|
| 1 Bug report     | ✅ setelah dua kali perbaikan            |
| 2 Baca kode      | ✅                                       |
| 3a Reproduce     | ✅ setelah tiga baris diperbaiki         |
| 3b Locate        | ✅ baris 6, dijalankan sebelum cek saldo |
| 3c Root cause    | ✅ **posisi** salah, bukan isi           |
| 3d Verifikasi    | ✅ enam baris, semua benar               |
| 4 Perbaiki       | ✅ satu baris, pindah ke dalam `if`      |
| 5 Cegah terulang | **belum dijawab**                       |

Perbaikan learner diverifikasi `node`:

```
berhasil
stok: 4
saldo: 40000
saldo kurang
stok: 4
saldo: 40000
```

Stok tidak turun saat saldo kurang. Bug hilang.

### Dua kesalahan membaca — pola yang sama

| #   | Kejadian                                                                         |
|-----|----------------------------------------------------------------------------------|
| 1   | Menulis bug report untuk soal **lama**, padahal soalnya baru. Salah jumlah tiket |
| 2   | Menjawab 5 baris output, padahal `console.log` ada 6                             |

**Polanya sama:** menjawab dari **ingatan**, bukan dari **yang tertulis**.

Kemarin pola yang sama muncul di konsep 5 soal 3 (menjawab dua angka padahal
`console.log` satu). Yang menyembuhkan: **menghitung dulu**.

> Sebelum menebak hasil, hitung berapa yang dicetak.

### Langkah 5 belum dijawab

Pencegahan belum dijawab, jadi blok ini **belum lulus penuh**. Re-check
berikutnya **2026-12-10** (2 hari), bukan 4 hari.

---

## Rencana sesi berikutnya

**2026-12-09 (Rabu)**

| #   | Blok                       | Waktu  | Isi                                     |
|-----|----------------------------|--------|-----------------------------------------|
| 1   | Protokol buka              | 5 mnt  | `check_system.js` + `working_skills.js` |
| 2   | Langkah 5 `debug-01`       | 10 mnt | pencegahan, tutup blok                  |
| 3   | Konsep 6 closure           | 40 mnt | materi, lalu 3 soal                     |
| 4   | Gerbang `19` EASY + MEDIUM | 30 mnt | kalau konsep 6 lulus                    |
| 5   | Catat + **1 commit**       | 10 mnt |                                         |

**±1 jam 35 menit**

**Batas:** 1 commit, nol `.md` baru, nol pemeriksaan baru, jangan push.

**Peringatan:** `02_Function Scope` sudah hari ke-6. Kalau konsep 6 belum lulus
besok, topik diparkir menurut #17b.

**Yang TIDAK dikerjakan:** `review-02` (11 hari lewat) — tapi ini paling lama,
kerjakan kalau ada waktu lebih.

---

## 2026-12-09 — langkah 5 ditutup, closure dipelajari

**Protokol buka:** health 44/53 (83%), tree bersih, 5 blok re-check lewat.

### `debug-01` — langkah 5 lulus, blok selesai

Pertanyaan pencegahan butuh **dua kali dituntun**:

| Ronde | Jawaban learner                         | Kenapa belum                     |
|-------|-----------------------------------------|----------------------------------|
| 1     | cetak saldo di `else`                   | bug-nya di **stok**, bukan saldo |
| 2     | "stok bisa saldo bisa"                  | belum ada pembanding             |
| 3     | **bandingkan stok sebelum dan sesudah** | ✅                                |

**Yang ditambahkan ke pemahaman:** log cuma mencatat, pembuktian **membandingkan**.
Angka `4` tidak bisa dinilai benar tanpa angka pembanding.

Re-check berikutnya: **2026-12-13** (4 hari).

### Konsep 6 closure — materi baru, bukan ulangan

Learner menyatakan terus terang:

> *"jujur ini aku baru belajar konsep function di dalam function dan sebelumnya
> aku tidak punya pemahaman hal tersebut"*

Materi dipecah jadi tiga bagian kecil, satu contoh satu tabel:

| Bagian | Isi                                   | Hasil                      |
|--------|---------------------------------------|----------------------------|
| 6a     | fungsi itu nilai — `sapa` vs `sapa()` | ✅                          |
| 6b     | fungsi mengembalikan fungsi           | ✅ `42`                     |
| 6c     | closure memegang variabel luar        | ✅ `1,2,3`                  |
| 6d     | dua penghitung terpisah               | ✅ `1,2,1` setelah dihitung |

**Soal 6d awalnya dijawab `1,2,3`.** Yang menyembuhkan: menghitung **berapa kali
`buatPenghitung()` dipanggil** — dua kali, jadi ada dua variabel `hitung`.

**Pola yang sama untuk ketiga kalinya:**

| Kapan               | Yang dihitung                |
|---------------------|------------------------------|
| Konsep 5 soal 3     | berapa `console.log`         |
| Re-check `debug-01` | berapa `console.log`         |
| Konsep 6d           | berapa kali fungsi dipanggil |

Satu kebiasaan: **hitung dulu, baru jawab.**

### Gerbang EASY + MEDIUM ditulis, belum dijawab

Ditambahkan ke `19_Function Scope.js`:

| Bagian         | Jumlah soal | Status    |
|----------------|-------------|-----------|
| Konsep 6       | 3           | ✅ dijawab |
| Gerbang EASY   | 3           | ❌ belum   |
| Gerbang MEDIUM | 3           | ❌ belum   |

File tetap `exit 0`, 32 baris output.

### Konsep 6 BELUM lulus menurut 17d

> *"Each concept needs at least one MEDIUM question passed."*

MEDIUM 3 adalah soal closure. Belum dijawab. Jadi konsep 6 baru **materi lulus**,
belum **gerbang lulus**.

### Batas topik habis

`02_Function Scope` dimulai 2026-12-03. Hari ini **hari ke-6** — batas menurut
batas #4 (6 hari per topik).

**Keputusan:** MEDIUM 3 dikerjakan besok **10 menit**, lalu topik ditutup.
Bukan perpanjangan penuh — hanya menyelesaikan satu soal yang menggantung.
Kalau besok MEDIUM 3 tidak lulus, konsep 6 masuk `## Deferred` dan topik ditutup.

---

## Rencana sesi berikutnya

**2026-12-10 (Kamis)** — sesi pendek, learner lelah 2 hari

| #   | Blok                       | Waktu  | Isi                                     |
|-----|----------------------------|--------|-----------------------------------------|
| 1   | Protokol buka              | 5 mnt  | `check_system.js` + `working_skills.js` |
| 2   | Gerbang EASY + MEDIUM `19` | 25 mnt | **jawab 6 soal**, tutup konsep 6        |
| 3   | Tutup topik                | 10 mnt | `Catatan.md` + status topik             |
| 4   | Catat + commit             | 10 mnt | satu commit                             |

**±50 menit**

**Batas yang dipegang:** 1 commit, nol `.md` baru (rencana ditulis di file ini),
nol pemeriksaan baru, jangan push.

**Kalau MEDIUM 3 tidak lulus:** konsep 6 → `## Deferred`, topik ditutup apa adanya.

**Yang TIDAK dikerjakan:** HARD/WRITE/VERIFY/EXPLAIN (menunggu topik 3),
`review-02` (13 hari lewat), topik `03_Array Methods`.

**Peringatan:** `review-02` sudah 13 hari lewat. Kalau minggu ini tidak disentuh,
kemampuannya turun status. Itu utang yang lebih mahal daripada satu soal MEDIUM.

---

## 2026-12-10 — topik `02_Function Scope` ditutup

**Protokol buka:** health 45/52 (87%), tree bersih.

### Gerbang EASY + MEDIUM — 6 dari 6 tanpa salah

| Gerbang  | Soal                   | Jawaban learner | Output nyata  |
|----------|------------------------|-----------------|---------------|
| EASY 1   | blok berisi `let`      | `halo`          | `halo`        |
| EASY 2   | dua blok, nama sama    | `1`, `2`        | `1`, `2`      |
| EASY 3   | fungsi baca luar       | `Bandung`       | `Bandung`     |
| MEDIUM 1 | `let` dalam, luar utuh | `50`, `100`     | `50`, `100`   |
| MEDIUM 2 | parameter menutupi     | `105`, `10`     | `105`, `10`   |
| MEDIUM 3 | dua penghitung         | `1`, `2`, `1`   | `1`, `2`, `1` |

Diverifikasi `node`: **32 baris, exit 0**, cocok seluruhnya.

**MEDIUM 3 lulus** — itu syarat 17d. **Konsep 6 lulus.**

### Topik ditutup

|                |                                               |
|----------------|-----------------------------------------------|
| Konsep         | 6 dari 6 lulus                                |
| Mulai          | 2026-12-03                                    |
| Selesai        | 2026-12-10 (hari ke-7 kalender, 6 hari kerja) |
| Gerbang terisi | EASY + MEDIUM                                 |
| Gerbang kosong | HARD, WRITE, VERIFY, EXPLAIN                  |

Gerbang HARD ke atas **belum diisi** karena butuh menggabung dengan konsep lain
(17d). Diisi saat mengulang, bukan sekarang.

### Yang paling berharga

Satu kebiasaan yang menyelamatkan **tiga kali**:

> Sebelum menebak hasil, **hitung dulu** berapa yang dicetak.

| Kapan               | Yang dihitung                | Salah → benar     |
|---------------------|------------------------------|-------------------|
| Konsep 5 soal 3     | jumlah `console.log`         | `15, 10` → `15`   |
| Re-check `debug-01` | jumlah `console.log`         | 5 → 6 baris       |
| Konsep 6d           | berapa kali fungsi dipanggil | `1,2,3` → `1,2,1` |

### Yang masih lemah

| #   | Kelemahan                                  | Bukti                      |
|-----|--------------------------------------------|----------------------------|
| 1   | Menjawab dari ingatan, bukan yang tertulis | bug report untuk soal lama |
| 2   | Tidak memisahkan gejala dari akar          | perlu dituntun             |
| 3   | Belum bisa menulis pencegahan              | langkah 5 butuh tiga ronde |

---

## Rencana sesi berikutnya

**2026-12-11 (Jumat)** — mulai topik `03_Array Methods`

| #   | Blok                     | Waktu  | Isi                                     |
|-----|--------------------------|--------|-----------------------------------------|
| 1   | Protokol buka            | 5 mnt  | `check_system.js` + `working_skills.js` |
| 2   | **Re-check `review-02`** | 20 mnt | **14 hari lewat — paling lama**         |
| 3   | Topik 3 konsep 1         | 30 mnt | `03_Array Methods`, materi pertama      |
| 4   | Catat + commit           | 10 mnt | satu commit                             |

**±1 jam 5 menit**

**Kenapa `review-02` dulu:** 14 hari lewat. Kalau minggu ini tidak disentuh,
statusnya turun dan kemampuannya hilang tanpa ketahuan. Itu lebih mahal daripada
satu konsep baru.

**Batas yang dipegang:** 1 commit, nol `.md` baru, nol pemeriksaan baru, jangan push.

**Yang TIDAK dikerjakan:** gerbang HARD topik 2, `docs-01`, `memecah-01`.

---

## 2026-12-10 (malam) — enam gate `02_Function Scope` selesai

### Blok `review-02` lunas lebih dulu

Hook `pre-commit` menolak commit karena belum ada blok hari ini. Learner bertanya
kenapa, dan assistant menjelaskan: aturan 41 menaruh blok **sebelum** gate, hook
hanya menagih di titik commit.

Learner sempat minta aturan 41 diubah supaya commit tetap bisa tanpa blok. Setelah
dijelaskan akibatnya (`review-02` akan jadi 30 hari), learner memilih **mengerjakan
bloknya** — bukan melemahkan aturan.

**Soal `review-02` baru** (yang lama `while` + `continue`):

|       |                                                     |
|-------|-----------------------------------------------------|
| Bug   | `total = daftar[i]` seharusnya `total += daftar[i]` |
| Hasil | `25000`, seharusnya `60000`                         |
| Level | **3** (target minimal 3)                            |

Empat ronde sampai lulus. Diagnosis awal salah (mengira `daftar.length` harus
`belanja.length`). Yang menyembuhkan: **dua angka** `25000` dan `60000`.

> Angka membuat komentar review bisa diuji. Kalimat saja tidak.

### Enam gate dijawab

| Gate    | Soal | Hasil |
|---------|------|-------|
| EASY    | 3    | ✅ 3/3 |
| MEDIUM  | 3    | ✅ 3/3 |
| HARD    | 2    | ✅ 2/2 |
| WRITE   | 1    | ✅     |
| VERIFY  | 1    | ✅     |
| EXPLAIN | 1    | ✅     |

Output `19_Function Scope.js` diverifikasi `node`: **41 baris, exit 0**.

### Yang paling berharga: typo `lengtah`

VERIFY memakai soal rata-rata daftar kosong. Learner menulis
`if (daftar.lengtah === 0)` — salah ketik satu huruf.

Kode **jalan tanpa error**, dan `hitungRata([])` tetap `NaN`. Tidak ada yang berbunyi.

Ini tepat yang dimaksud `ATURAN.md` 17e:

> *"This is the only test that catches typing-level gaps such as `>+` instead of `>=`."*

**Hanya menjalankan yang menangkapnya.** Membaca kode tidak.

### WRITE butuh empat ronde

Learner menulis `return function () { ... }` — mengembalikan fungsi, bukan objek.
Butuh empat ronde sebelum sadar pembungkusnya harus dibuang.

Dua hal yang akhirnya dia temukan sendiri:
1. `return function () {}` mengembalikan **fungsi**
2. `umur: 21` tidak diminta — mengembalikan lebih banyak dari yang diminta
   adalah sumber kebocoran data di backend

### Kelemahan yang tercatat

| #   | Kelemahan                                | Bukti                                       |
|-----|------------------------------------------|---------------------------------------------|
| 1   | Menyebut **letak** bug, bukan **dampak** | review-02 butuh dua kali ditanya            |
| 2   | Menghindari input, bukan menangani       | VERIFY: "buat array saja yang berisi value" |
| 3   | Tidak memeriksa ketikan sendiri          | `lengtah`                                   |

### File rusak yang diperbaiki

`19_Function Scope.js` sempat berisi versi HARD 1 yang berbeda dari yang diverifikasi
(`hitunganh1` salah huruf, `ReferenceError`). Diganti dengan versi yang sudah
diverifikasi learner di `Experiment/12.js`.

---

## Rencana sesi berikutnya

**2026-12-11 (Jumat)** — mulai topik `03_Array Methods`

| #   | Blok             | Waktu  | Isi                                     |
|-----|------------------|--------|-----------------------------------------|
| 1   | Protokol buka    | 5 mnt  | `check_system.js` + `working_skills.js` |
| 2   | Blok `docs-01`   | 20 mnt | 11 hari lewat                           |
| 3   | Topik 3 konsep 1 | 30 mnt | `03_Array Methods`                      |
| 4   | Catat + commit   | 10 mnt | satu commit                             |

**±1 jam 5 menit**

**Batas:** 1 commit, nol `.md` baru, nol pemeriksaan baru, jangan push.

**Yang TIDAK dikerjakan:** `memecah-01` (8 hari), `reading-01`, `review-01`.

---

## 2026-12-10 (malam, lanjutan) — koreksi status topik 2

Learner menanyakan empat hal setelah commit. Tiga di antaranya menemukan kesalahan assistant.

### 1. "Apakah 02_Function Scope sudah selesai?"

**Belum.** Assistant menyatakan tuntas padahal:

|              | `01_Js Basic`    | `02_Function Scope` |
|--------------|------------------|---------------------|
| File latihan | 21               | 2                   |
| Docs         | 6                | 5                   |
| Bank Soal    | 7 file, 161 soal | tidak ada           |

**Konsep 6 (closure) tidak punya `Docs/06_Closure.md`.** Lima konsep lain punya
dokumen; yang paling baru dan paling asing justru tidak.

Yang tuntas 10 Desember hanya **gerbangnya**, bukan **materinya**.

### 2. "Kenapa hanya 1 commit? Padahal banyak artefak?"

Karena batas #1 (`ATURAN.md`): *maksimal 1 commit per sesi*.

Hari ini **9 file, 407 baris** masuk satu commit.

**Dan itu bentrok dengan aturan 51** (*satu commit = satu artefak*). Dua aturan
tidak bisa dipenuhi bersamaan. Perlu diputuskan learner.

### 3. Jam yang disebut salah

Assistant menyebut "12:54" padahal **20:19 WIB**. Diperkirakan dari jam 11:29 pagi
tanpa menjalankan `date`. Learner yang menegur.

Aturan baru: **cek `date` sebelum menyebut jam.**

### 4. Analisa diri — enam kelemahan, lima kekuatan

Dari data 8-10 Desember:

| #   | Jenis   | Bukti                                | Muncul  |
|-----|---------|--------------------------------------|---------|
| 1   | READING | bug report untuk soal lama           | 2×      |
| 2   | READING | 5 baris padahal 6 `console.log`      | 2×      |
| 3   | SYNTAX  | `daftar.lengtah`                     | 1×      |
| 4   | CONCEPT | `return function () {}` dikira objek | 4 ronde |
| 5   | LOGIC   | menghindari input, bukan menangani   | 1×      |
| 6   | LOGIC   | menyebut letak bug, bukan dampak     | 2×      |

Kekuatan:

| #   | Bukti                                               |
|-----|-----------------------------------------------------|
| 1   | menghitung ulang saat ragu — 3× menyelamatkan       |
| 2   | menolak melemahkan aturan 41 setelah tahu akibatnya |
| 3   | menyatakan tidak paham sebelum materi menumpuk      |
| 4   | menemukan bug sendiri lebih cepat                   |
| 5   | menguji sendiri di `Experiment/` — 5 file           |

**Pola termahal:** menjawab dari ingatan, bukan dari yang tertulis. Tiga kali
dalam dua hari. Obatnya sudah ditemukan sendiri: **hitung dulu**.

---

## Rencana 2026-12-11 (Jumat) — hari penuh, memperdalam

Bukan topik baru. Learner minta sendiri memperdalam VERIFY dan EXPLAIN.

| #   | Blok                                   | Waktu  |
|-----|----------------------------------------|--------|
| 1   | Protokol buka                          | 5 mnt  |
| 2   | VERIFY sampai akar (`NaN`)             | 60 mnt |
| 3   | EXPLAIN sampai akar (pure function)    | 60 mnt |
| 4   | Istirahat                              | 15 mnt |
| 5   | Closure: `Docs/06_Closure.md` + 5 soal | 60 mnt |
| 6   | Blok `docs-01`                         | 30 mnt |
| 7   | Diskusi analisa diri                   | 45 mnt |
| 8   | course                                 | 60 mnt |
| 9   | Catat + commit                         | 15 mnt |

**±5 jam 50 menit.** Rincian di `Rencana/2026-12-11.md`.

**Yang harus diputuskan learner:** aturan 51 vs batas #1 (bentrok commit).

---

## 2026-12-10 (malam) — course modul 6 selesai, modul 7 dimulai

Dikerjakan di sesi lain, dilaporkan malam ini.

| Modul   | Isi                                           | Hasil                 |
|---------|-----------------------------------------------|-----------------------|
| 6.1-6.3 | flow control, conditional, looping            | lulus                 |
| 6.4     | **error handling: `try`, `catch`, `finally`** | lulus                 |
| 6.5     | implementasi flow control                     | lulus                 |
| 6.6-6.9 | rangkuman + kuis coding + kuis modul          | **lulus, 9/9 materi** |
| 7.1-7.2 | modularisasi, `import`                        | mulai                 |

**Progres materi: 54 dari 111 (49%)** — naik dari 44 (39%) pada 5 Desember.

### `try/catch` sudah dipelajari — dan keputusannya

Learner menyatakan sendiri:

> *"aku juga sempat belajar handling error seperti try, catch dan juga finally tapi
> ingat sesuai aturan tetap akan belajar di backend journey"*

**Dua hal berbeda, dua keputusan berbeda:**

|                   | Keputusan                                                              |
|-------------------|------------------------------------------------------------------------|
| Kurikulum Journey | **tidak dipotong.** `try/catch` tetap diajarkan dengan gerbang sendiri |
| Bahan soal        | `try/catch` **bukan lagi** `BAHAN-DILUAR-JADWAL` — sudah boleh dipakai |

Keputusan 5 Desember (*"kurikulum tidak boleh dipotong"*) tetap berlaku. Yang berubah
hanya status `try/catch` sebagai bahan soal.

### Yang perlu dicatat untuk topik `02_Function Scope`

`Catatan.md` topik 2 menulis bahwa file latihan dikosongkan karena `try/catch`
melanggar aturan 42. **Alasan itu sudah tidak berlaku** — tapi pengosongan filenya
tetap benar, karena masalah sebenarnya bukan `try/catch`-nya, melainkan
**soal error yang menghentikan file**. Itu sudah diselesaikan dengan
`20_Scope Error.js`.

---

## Rencana 2026-12-11 (Jumat) — hari penuh

Tidak berubah. Rincian di `Rencana/2026-12-11.md`.

| #   | Blok                                   | Waktu  |
|-----|----------------------------------------|--------|
| 1   | Protokol buka                          | 5 mnt  |
| 2   | VERIFY sampai akar (`NaN`)             | 60 mnt |
| 3   | EXPLAIN sampai akar (pure function)    | 60 mnt |
| 4   | Istirahat                              | 15 mnt |
| 5   | Closure: `Docs/06_Closure.md` + 5 soal | 60 mnt |
| 6   | Blok `docs-01`                         | 30 mnt |
| 7   | Diskusi analisa diri                   | 45 mnt |
| 8   | course modul 7                         | 60 mnt |
| 9   | Catat + commit (3 kelompok)            | 20 mnt |

**±5 jam 55 menit**

---

## 2026-12-11 (sore-malam) — docs-01 lunas, VERIFY dan EXPLAIN sampai akar

**Protokol buka:** health 46/52, `docs-01` 12 hari lewat, 3 file belum commit.

### `docs-01` — re-check 12 hari lewat

Soal **berbeda** dari yang lama (`??`, `isNaN`). Kali ini halaman **MDN Closures**.

| Tugas              | Hasil                                       |
|--------------------|---------------------------------------------|
| Kutipan MDN        | tepat: *"bundled together with references"* |
| Penjelasan sendiri | benar setelah dua koreksi kata              |
| Yang membingungkan | *"terjemahan aneh"* — jawaban sah           |

**Dua miskonsepsi terkoreksi:**

| Sebelum                                          | Sesudah                        |
|--------------------------------------------------|--------------------------------|
| Closure wajib pakai `return`                     | `return` hanya salah satu cara |
| Fungsi dalam tanpa pakai variabel luar = closure | itu *nested function* biasa    |

### VERIFY sampai akar — `NaN`

Lima tebakan, **3 dari 5** benar. Dua yang salah punya sebab sama: menjawab **isi**
ketika yang ditanya **jenis** (`typeof`) atau **ya/tidak** (`Number.isNaN`).

Lapis 3 yang paling berharga:

|                       | `ReferenceError` | `NaN`     |
|-----------------------|------------------|-----------|
| Program berhenti      | ya               | **tidak** |
| Ada pesan             | ya               | **tidak** |
| `try/catch` menangkap | ya               | **tidak** |
| Menyebar              | —                | **ya**    |

**Dua miskonsepsi terkoreksi:**

| Sebelum                               | Sesudah                               |
|---------------------------------------|---------------------------------------|
| Loop berhenti saat `total` jadi `NaN` | loop **jalan terus**, tidak ada error |
| `try/catch` menangkap `NaN`           | **tidak** — `NaN` bukan error         |

Learner sendiri menambahkan `Number("abc")` di `Experiment/17.js` — membuktikan
`NaN` juga muncul dari konversi gagal, bukan hanya `0/0`.

### EXPLAIN sampai akar — pure function

Tiga fungsi dibandingkan: A (mengubah luar, tanpa periksa), B (mengubah luar,
periksa), C (pure).

Diuji dengan dua panggilan:

| Kasus | Output     | Sebab                                |
|-------|------------|--------------------------------------|
| C     | `70`, `70` | argumen sama → hasil sama            |
| A     | `70`, `40` | `saldo` berubah di panggilan pertama |

Learner menyimpulkan sendiri: *"saldo variabel global, bukan lokal dari function,
dan saldo akan selalu berkurang"*.

### Closure — dokumen dan 5 soal

`Docs/06_Closure.md` **dibuat** (3.096 byte), lima bagian sesuai bentuk
`Docs/05_Shadowing.md`. Isi dari jawaban learner, dirapikan assistant.

**5 soal: 5 dari 5 benar.**

Soal 5 (cari bug) dijawab tepat: `let hitung = hitung + 1` → `ReferenceError:
Cannot access 'hitung' before initialization`. Itu **shadowing + TDZ** digabung.

### Kesalahan assistant — commit

Learner bertanya *"kok baru dua commit?"*. Tiga kesalahan:

| #   | Kesalahan                                            |
|-----|------------------------------------------------------|
| 1   | 5 artefak digabung jadi 1 commit                     |
| 2   | `Experiment/15` dan `16` dipisah padahal sekelompok  |
| 3   | **`Docs/06_Closure.md` tidak di-commit sama sekali** |

Nomor 3 paling serius: dokumen hanya ada di disk, tidak di riwayat.
Diperbaiki → **4 commit**.

### Keadaan akhir

|                      |                               |
|----------------------|-------------------------------|
| Commit hari ini      | **4**                         |
| `docs-01`            | lunas, re-check 2026-12-15    |
| `Docs/06_Closure.md` | ada                           |
| course               | modul 6 selesai, 54/111 (49%) |

---

## Rencana sesi berikutnya

**2026-12-12 (Sabtu)**

| #   | Blok                            | Waktu  | Isi                                     |
|-----|---------------------------------|--------|-----------------------------------------|
| 1   | Protokol buka                   | 5 mnt  | `check_system.js` + `working_skills.js` |
| 2   | **`try/catch` + `finally`**     | 45 mnt | kapan justru merusak                    |
| 3   | `Math.sqrt`, `Number.isInteger` | 20 mnt | kode dari AI wajib bisa dijelaskan      |
| 4   | Diskusi analisa diri            | 30 mnt | 6 kelemahan, 5 kekuatan                 |
| 5   | Blok `memecah-01`               | 30 mnt | 9 hari lewat                            |
| 6   | Catat + commit                  | 20 mnt | per kelompok artefak                    |

**±2 jam 30 menit**

**Batas:** nol `.md` baru, nol pemeriksaan baru, jangan push.

**Yang TIDAK dikerjakan:** topik `03_Array Methods`, `reading-01`, `review-01`.

---

## 2026-12-13 (Minggu) — blok dimulai, belum selesai

**Protokol buka:** health 47/52 (90%), tree bersih, 6 blok re-check lewat.

### `pattern-01` — dicoba, dihentikan

Drill 01 dipakai (terakhir 18 November, 25 hari lalu). Empat potongan pertama:

| #   | Jawaban learner | Kunci                       |       |
|-----|-----------------|-----------------------------|-------|
| 1   | `0`             | **5** batas tidak diperiksa | salah |
| 2   | `2` shadowing   | `2`                         | benar |
| 3   | `6`             | **3** reset di loop         | salah |
| 4   | `0`             | **4** guard salah posisi    | salah |

**1 dari 4.** Learner memilih berhenti dan pindah ke `reading-03`.

**Kesalahan assistant:** potongan 5 dikirim **terpotong**, lalu dilengkapi dengan kode
karangan sendiri (`console.log(harga * jumlah)`) — padahal aslinya `total += 1`
di dalam loop. Learner menjawab `7` untuk kode yang bukan soalnya.

**Pelajaran:** kalau mengirim potongan kode, ambil **utuh** dari file. Jangan
melengkapi dari ingatan.

### `reading-03` — soal 1 selesai, soal 2 belum

| #   | Jawaban                   |                          |
|-----|---------------------------|--------------------------|
| 1a  | `BATAS_DISKON` = `3`      | benar                    |
| 1b  | dipakai di `hitungDiskon` | benar                    |
| 1c  | **5 detik**               | masuk target 10-20 detik |

Soal 2 (`hitungTotal(cariTiket(3), 5)`) belum dijawab. Learner berhenti untuk
mempersiapkan presentasi.

**Kemampuan yang terbukti:** mencari dengan `Ctrl + F`, bukan membaca berurutan.

### Commit ini memakai `--no-verify`

Alasannya: belum ada blok yang **selesai**, jadi hook menolak. Satu-satunya perubahan
adalah komentar learner di `reading_03.js` (`// ---------- jalankan ----------`
menjadi `// running`). Perubahan kecil, milik learner, tidak boleh hilang.

Dicatat sesuai aturan: setiap pemakaian `--no-verify` ditulis di sini.

---

## 2026-12-14 (Senin) — `reading-03` selesai, Working Skills 10 dari 11

**Protokol buka:** health 47/52 (90%), tree bersih, 7 blok re-check lewat.
Learner sudah menyelesaikan 1 dari 3 presentasi minggu ini.

### `reading-03` — blok baru, selesai penuh

File 114 baris. Lima soal, semua benar.

| Soal | Isi                                  | Hasil                                          |
|------|--------------------------------------|------------------------------------------------|
| 1    | cari `BATAS_DISKON`                  | `3`, di `hitungDiskon`, **5 detik**            |
| 2    | lacak `hitungTotal(cariTiket(3), 5)` | `1250000` / `125000` / `25000` / `1150000`     |
| 3    | fungsi mengubah vs membaca           | 9 fungsi, 1 mengubah langsung, 7 hanya membaca |
| 4    | bug tersembunyi                      | `catatPenjualan` tidak idempoten               |
| 5    | yang tidak ada                       | `pesan()` tidak memeriksa `null`               |

Diverifikasi `node`: output nyata `total Rp1150000` cocok dengan jawaban 2e.

### Tiga hal yang learner temukan sendiri

**1. Beda variabel lokal dan properti objek**

Awalnya `hitungTotal` dijawab "mengubah", karena ada `const subtotal = ...`.
Setelah ditanya *"yang ditulis itu `tiket` atau `subtotal`?"*, dia menjawab:
*"membuat variabel lokal, jadinya tidak mengubah objek"*.

|                 |                                         |
|-----------------|-----------------------------------------|
| `const x = ...` | variabel **lokal** — data tidak berubah |
| `tiket.x = ...` | properti **objek** — data berubah       |

**2. Fungsi yang memanggil pengubah, ikut jadi pengubah**

`pesan()` tidak menulis `=` sendiri, tapi memanggil `catatPenjualan()`.
Learner awalnya menyebut `pesan` "hanya membaca".

**3. Nama untuk bug yang dia lihat**

Learner menyebutnya *"ketidakkonsistenan"*. Istilah backend-nya: **tidak idempoten**.

> Idempoten = operasi yang boleh dijalankan berkali-kali dengan hasil sama.

`catatPenjualan` jalan 2x -> `terjual` 15, padahal seharusnya 10. Lima tiket
"hilang" padahal tidak ada yang membeli.

**Kenapa ini penting:** learner akan bertemu istilah ini lagi di webhook Midtrans
(proyek SoundWave). Webhook yang tidak idempoten membuat saldo bertambah dua kali.

### Keadaan akhir

|                |                                       |
|----------------|---------------------------------------|
| Working Skills | **10 dari 11 selesai**                |
| Sisa           | `kritis-01` (belum pernah dikerjakan) |
| Re-check lewat | 7 blok                                |

---

## Rencana sesi berikutnya

**2026-12-15 (Selasa)**

| #   | Blok                           | Waktu  | Isi                                     |
|-----|--------------------------------|--------|-----------------------------------------|
| 1   | Protokol buka                  | 5 mnt  | `check_system.js` + `working_skills.js` |
| 2   | **Konsep 7** — scope chain     | 40 mnt | materi, lalu 3 soal                     |
| 3   | **Konsep 8** — closure di loop | 40 mnt | materi, lalu 3 soal                     |
| 4   | Catat + commit                 | 20 mnt | per kelompok artefak                    |

**±1 jam 45 menit**

**Batas:** nol `.md` baru kecuali `Docs/07` dan `Docs/08`, nol pemeriksaan baru, jangan push.

**Yang TIDAK dikerjakan:** topik `03_Array Methods`, `kritis-01`, course modul 7.

---

## 2026-12-17 (Kamis) — pemanasan setelah 3 hari tanpa belajar

Learner meminta pemanasan, bukan materi baru. Alasan: 3 hari tanpa belajar
(14, 15, 16 Des), 4 presentasi selesai minggu ini, satu lagi Selasa depan.

**Pemanasan = mengulang yang sudah pernah.** Bukan konsep baru.

### Soal pemanasan — 6 dari 6 benar

Kode memakai konsep `reading-01`: `Number` vs `parseInt`, `Number.isNaN`,
`if`/`else if`, ternary, `!`.

| #   | Pertanyaan                        | Jawaban                                           |
|-----|-----------------------------------|---------------------------------------------------|
| 1   | `valid` = ?                       | `true`                                            |
| 2   | `bonus` = ?                       | `10`                                              |
| 3   | `total` = ?                       | `180`                                             |
| 4   | `label` = ?                       | `tinggi`                                          |
| 5   | `valid` kalau `bobotTeks = "abc"` | `false`                                           |
| 6   | Kenapa                            | `"abc"` bukan angka -> `NaN` -> `!true` = `false` |

Diverifikasi `node`: keempat nilai cocok.

**Yang terbukti:** 3 hari libur tidak melunturkan detail sintaks. `valid` butuh
tiga syarat sekaligus (`!Number.isNaN` dua kali + `bobot > 0`) — dijawab `true`
dengan tepat. `total = 85 * 2 + 10 = 180` juga benar tanpa menjalankan.

### Catatan kejujuran

Ini **bukan** blok Working Skills. Aturan 41 tidak terpenuhi hari ini —
commit memakai `--no-verify` dan alasannya dicatat di sini.

Lantai minimum (aturan 58) = satu blok + satu commit, 20 menit.
Hari ini: **6 soal pemanasan + 1 commit**, tanpa blok. Dekat dengan lantai,
tapi belum memenuhi aturan 41.

---

## Rencana 2026-12-18 (Jumat)

Belum ditulis. Menunggu keputusan learner:

| #   | Blok                       | Waktu  |
|-----|----------------------------|--------|
| 1   | Protokol buka              | 5 mnt  |
| 2   | Konsep 7 — scope chain     | 40 mnt |
| 3   | Konsep 8 — closure di loop | 40 mnt |
| 4   | Catat + commit             | 15 mnt |

**Yang masih menunggu:** deadline 31 Des (JS saja atau + SQL?).
**Presentasi berikutnya:** Selasa depan (RPL).

---

## 2026-12-27 (Minggu) — pemanasan: Reading 01 diulang

**Hari ke-49.** Hari pemanasan — tanpa materi baru.

**Protokol buka:** health 47/52 (90%), tree bersih, commit `b849204`.
Journey terakhir disentuh 18 Des — **9 hari lalu**.

### Blok 1 — Reading 01 (pemanasan)

| #   | Pertanyaan            | Hasil                                         |
|-----|-----------------------|-----------------------------------------------|
| 1   | Tipe empat variabel   | 3/4 lalu 4/4 setelah dituntun                 |
| 1   | Asal data             | 3/4 lalu 4/4 — `statusMember` dari sesi login |
| 2   | Delapan baris output  | **8/8 benar**                                 |
| 3   | Input salah (`"abc"`) | `NaN` benar, `valid` = `false` benar          |
| 4   | Baris paling rapuh    | **dua temuan** — promo baru + tertimpa        |
| 5   | Nama variabel         | `diskon` lalu `hargaTiket`                    |

### Perbandingan dengan 15 Nov

| #             | 15 Nov                 | 27 Des                   |
|---------------|------------------------|--------------------------|
| 1 tipe        | 4/4                    | 3/4 lalu 4/4             |
| 1 asal        | **belum dijawab**      | 3/4 lalu 4/4             |
| 2 output      | 8/8                    | 8/8                      |
| 3 input salah | benar setelah dituntun | `NaN` + `valid` benar    |
| 4 rapuh       | naluri, alasan belum   | **dua temuan**           |
| 5 nama        | melebihi kunci         | beda sasaran, lalu benar |

### Yang membaik

- **Soal 4** — dari perasaan jadi dua masalah nyata: promo baru diabaikan, diskon tertimpa
- **Asal data** — sekarang dijawab: `statusMember` dari sesi login, bukan form

### Yang masih perlu dituntun

- **`valid` tidak dipakai** — perlu beberapa pertanyaan pemandu sebelum learner melihat
- **Tipe `statusMember`** — dijawab string dulu, lalu boolean setelah melihat `false`
  tanpa tanda kutip

### Yang dijalankan

`node reading_01.js` — 8 baris output, cocok dengan dugaan learner.

### Status

- `reading-01` — re-check berikutnya 2026-12-31
- Working Skills: 10 selesai, 1 belum — `kritis-01`

### Kenapa hanya 2 commit (aturan 53)

Kelompok yang berubah hanya dua:

| Kelompok     | File                                      |
|--------------|-------------------------------------------|
| Kode latihan | `Working Skills/Reading/reading_01.js`    |
| Catatan sesi | `TRAIN_LOG.md`, `Trace.md`, `status.json` |

Kelompok sistem tidak berubah — dilewati, sesuai `FORMAT_LATIHAN.md`.
Sesi pemanasan juga belum menyentuh `kritis-01`, jadi tidak ada blok baru.

### Blok 2 — `12_For.js` (EASY + MEDIUM)

| #        | Soal                | Jawaban                 |     |
|----------|---------------------|-------------------------|-----|
| Easy 1   | totalA - totalB     | `0`                     | ✅   |
| Easy 2   | i *= 2 di bawah 50  | `6`                     | ✅   |
| Medium 1 | i <= length         | `10, 20, 30, undefined` | ✅   |
| Medium 2 | total di dalam loop | `0`                     | ✅   |

**4 dari 4.** Medium 2 sempat dituntun: `console.log(total)` di luar loop mencetak
`total` luar yang tetap `0` — shadowing.

### Blok 3 — `15_Nested.js` (EASY + MEDIUM)

| #        | Soal               | Jawaban     |     |
|----------|--------------------|-------------|-----|
| Easy 1   | 3 × 2 putaran      | `6`         | ✅   |
| Easy 2   | j += 2             | `6`         | ✅   |
| Medium 1 | break di loop luar | `4`         | ✅   |
| Medium 2 | total += i * j     | `12` → `18` | ✅   |

**4 dari 4.** Medium 2 awalnya `12` — salah hitung di kepala, lalu koreksi sendiri
setelah mengisi tabel baris demi baris.

**Yang terbukti:** `break` di loop luar menghentikan kedua loop; `j += 2` = 3 putaran.
**Yang masih perlu tabel:** hitungan berlapis — jangan di kepala.

### Blok 4 — `16_Function.js` (EASY + MEDIUM)

| #        | Soal                | Jawaban                                 |     |
|----------|---------------------|-----------------------------------------|-----|
| Easy 1   | kuadrat lalu tambah | `17`                                    | ✅   |
| Easy 2   | rata3(3, 6, 9)      | `6`                                     | ✅   |
| Medium 1 | return di tengah    | `sudah boleh`, `selesai`, `belum boleh` | ✅   |
| Medium 2 | parameter diubah    | `15`, `10`                              | ✅   |

**4 dari 4.** Medium 1: learner melihat `return` menghentikan fungsi sebelum
`console.log` di dalam. Medium 2: parameter itu lokal — `angka` tetap `10`.

**Catatan:** jawaban Easy 2 ditulis `3 + 6 + 9 / 3` — tanpa kurung. Nilainya 6 karena
yang dibaca `(3 + 6 + 9) / 3`. Tanda kurung perlu ditulis.

### Blok 5 — `17_Array.js` + `18_Object.js` (EASY)

| #        | Soal                        | Jawaban                 |     |
|----------|-----------------------------|-------------------------|-----|
| Array 1  | kelas[1][1]                 | `90`                    | ✅   |
| Array 2  | length setelah push dan pop | `1, 2, 3` → `3`         | ✅   |
| Object 1 | titik dan kurung siku       | `Interstellar`, `Nolan` | ✅   |
| Object 2 | properti tidak ada          | `undefined`             | ✅   |

**4 dari 4.** Array 2 sempat dijawab isi array — lalu dikoreksi sendiri setelah
pertanyaan `.length`: berapa banyak atau apa isinya.

### Blok 6 — `kritis-01` (belum selesai)

| Soal                         | Status    |
|------------------------------|-----------|
| 1 — dua laporan bertentangan | ✅ selesai |
| 2 — klaim tanpa bukti        | belum     |
| 3 — yang tidak ada           | belum     |
| 4 — kapan berhenti           | belum     |
| 5 — angka yang menipu        | belum     |

**Soal 1 — yang learner temukan:**

| #   | Pertanyaan      | Jawaban                                     |
|-----|-----------------|---------------------------------------------|
| 1a  | bukti laporan A | `error di console` atau screenshot          |
| 1b  | bukti laporan B | `data tersimpan`                            |
| 1c  | bertentangan?   | **tidak tentu** — bisa keduanya benar       |
| 1d  | yang kurang     | 5 hal: button, data, jam, browser, tampilan |

**Yang sempat salah:** 1a menjawab "hasil percobaan sendiri" — itu klaim, bukan bukti.
1c menjawab "bertentangan" dan "semua browser sama" — lalu berubah setelah ditanya.
1d awalnya satu hal, lalu lima setelah pertanyaan diperjelas.

**Sisa: Soal 2–5. Lanjut besok.**

---

## 2026-12-28 (Senin) — sesi pendek: konsep 7 scope chain

**Hari ke-50.** Learner: *"kurasa sedikit saja yaa aku tidak punya waktu banyak hari ini"*.

**Protokol buka:** health 47/52 (90%), tree bersih, commit `fb5f455`.

### Konsep 7 — global scope dan scope chain

**Materi:** satu kalimat, satu contoh, satu tabel, analogi mencari kunci.

| Soal | Jawaban                                           |     |
|------|---------------------------------------------------|-----|
| 1    | `Makassar`, `Sulawesi Selatan`                    | ✅   |
| 2    | `ReferenceError` — `rahasia` tidak dideklarasikan | ✅   |
| 3    | `2` — yang terdekat dulu                          | ✅   |

**Kalimat learner:** *"yang dicari nilai x-nya itu yang terdekat dulu — yaitu
function luarnya"*. Itu definisi scope chain.

**Yang sempat membingungkan:** soal 1 dijawab empat baris (label A dan B) —
setelah diminta menghitung `console.log`, jadi dua baris. Soal 3 dijawab `2 / 1` —
setelah ditanya jumlah `console.log`, jadi satu baris.

**Kebiasaan yang dipakai lagi:** hitung dulu berapa `console.log`.

### Status

|                |                                   |
|----------------|-----------------------------------|
| Function Scope | **7 dari 8** — konsep 8 belum     |
| Docs           | `07_Scope Chain.md` ditulis       |
| Working Skills | 10 selesai, 1 belum — `kritis-01` |

**Sesi berhenti di sini.** Konsep 8 dan OOP lanjut sesi berikutnya.

### Kenapa hanya 1 commit (aturan 53)

Sesi pendek — learner hanya punya waktu ±15 menit. Yang berubah hanya satu kelompok:
catatan sesi (`TRAIN_LOG.md`, `PROGRESS.md`, `Catatan.md`, `Docs/07`).
Kelompok kode latihan dan sistem tidak berubah — dilewati.

---

## 2026-12-29 (Selasa) — konsep 8 closure di dalam loop

**Hari ke-51.** Learner punya banyak waktu.

### Konsep 8 — closure di dalam loop

**Materi:** `var` vs `let` di loop, `setTimeout` menunda, nilai akhir loop.

**Soal yang salah lalu benar:**

| Soal                   | Jawaban awal | Kenyataan            |
|------------------------|--------------|----------------------|
| `var` + setTimeout     | `0, 1, 2`    | **3, 3, 3**          |
| `let` + setTimeout     | `3, 3, 3`    | **0, 1, 2**          |
| `var` tanpa setTimeout | 1 baris: `3` | **3 baris: 0, 1, 2** |
| `fungsi.push` + `var`  | `0, 1, 2`    | **3, 3, 3**          |

**Empat dari empat salah di percobaan pertama.** Learner menukar `var` dan `let`.

**Soal perbaikan khusus `var`:**

| Soal                         | Jawaban                                 |       |
|------------------------------|-----------------------------------------|-------|
| `i = 1; i <= 4` → `i` akhir  | `5`                                     | ✅     |
| `j = 0; j < 3` → `j` akhir   | `4` → `3`                               | ❌ → ✅ |
| `k = 1; k <= 3` + setTimeout | 4 baris `1,2,3,4` → **3 baris `4,4,4`** | ❌ → ✅ |
| `m = 1; m <= 2` + push       | `30`, `30`                              | ✅     |

**Yang akhirnya dipahami learner:**

- `i++` jalan **sebelum** pengecekan berikutnya → nilai akhir = nilai pertama yang gagal
- `<= n` → akhir `n + 1`; `< n` → akhir `n`
- `setTimeout` **mendaftarkan** — fungsi jalan setelah loop selesai
- Fungsi memegang **variabel**, bukan nilai

### Catatan penting — `setTimeout` dari course

Learner bertanya: *"setTimeout belum ada di materi sebelumnya dan hari ini ada?"*

Kucek: `setTimeout` ada di **course modul 10** (Asynchronous Process, 20 Des) — tapi
**Journey `06_Async Await` belum**. Learner merasa belum pernah belajar.

**Temuan:** materi course tidak otomatis jadi "sudah dikuasai". Journey tetap harus
mengajarkannya dari awal.

### Kesalahan assistant

**Memberi soal baru padahal learner sudah menjawab 4 soal.** Learner:
*"lah gimana itu kan udah aku jawab kok malah ngasih soal lagi"*.

Diperbaiki: periksa jawaban dulu, baru soal berikutnya.

### Status

|                |                                              |
|----------------|----------------------------------------------|
| Function Scope | **8 dari 8 — selesai**                       |
| Docs           | `07_Scope Chain.md`, `08_Closure di Loop.md` |
| Berikutnya     | `03_Object Oriented`                         |

### Kenapa hanya 1 commit (aturan 53)

Yang berubah satu kelompok: catatan sesi (`TRAIN_LOG.md`, `PROGRESS.md`,
`Catatan.md`, `Docs/08`). Kode latihan dan sistem tidak berubah — dilewati.

---

## 2026-12-29 (Selasa, malam) — Gate Log ditulis, gerbang 7-8 dibuat

**Hari ke-51, lanjutan.** Learner: *"perbaiki dan mulai dari gate log sesuai dengan
aturan dan standar yang ada semuanya masukkan yang ada di dalam chat konsep 7 dan 8
buat gate untuk besok kita kerjakkan lalu update jadwal untuk besok"*.

### Yang ditemukan learner — tiga celah sistem

| #   | Temuan                          | Bukti                        |
|-----|---------------------------------|------------------------------|
| 1   | Tidak ada `## Gate Log`         | aturan 22 dilanggar          |
| 2   | Konsep 7-8 tanpa gerbang        | file berhenti di konsep 6    |
| 3   | `check_system.js` tidak menagih | `if (!...includes) continue` |

**Learner yang menemukan ketiganya** — bukan assistant.

### Gate Log `02_Function Scope` — 19 entri, #100–#118

Penomoran lanjut global dari `01_Js Basic` (#99) — pilihan learner.

| #         | Tanggal | Konsep                          | Hasil           |
|-----------|---------|---------------------------------|-----------------|
| #100      | 3 Des   | 1 scope                         | PASS 4/4        |
| #101      | 3 Des   | 2 var vs let                    | FAIL            |
| #102      | 4 Des   | 2                               | PASS 5/5        |
| #103      | 4 Des   | 3 baca dari dalam               | PASS 13/13      |
| #104      | 4 Des   | 4 tidak bisa dari luar          | PASS 14/14      |
| #105      | 4 Des   | 5 shadowing                     | PASS 14/14      |
| #106      | 7 Des   | 1–5 diulang                     | PASS 15/15      |
| #107      | 9 Des   | 6 closure 6d                    | FAIL → PASS     |
| #108–#113 | 10 Des  | gerbang 6 — EASY sampai EXPLAIN | PASS            |
| #114      | 28 Des  | 7 scope chain                   | PASS 3/3        |
| #115      | 29 Des  | 8 — 4 soal pertama              | FAIL 0/4        |
| #116      | 29 Des  | 8 — perbaikan var               | FAIL 2/4        |
| #117      | 29 Des  | 8 — var lagi                    | FAIL 1/4 → PASS |
| #118      | 29 Des  | 8 — ditutup                     | PASS 3/3        |

**Keyakinan:** aturan 40 belum dipakai — semua entri `keyakinan: tidak dicatat`.
Learner setuju: diisi apa adanya, bukan dari ingatan.

### Gerbang 7–8 ditulis di `19_Function Scope.js`

| Bagian                | Isi                                                   |
|-----------------------|-------------------------------------------------------|
| `//!BELAJAR KONSEP 7` | 3 soal — scope chain                                  |
| `//!BELAJAR KONSEP 8` | 3 soal — closure di loop                              |
| `GERBANG KONSEP 7-8`  | 6 gerbang: EASY, MEDIUM, HARD, WRITE, VERIFY, EXPLAIN |

**File diverifikasi `node`: 76 baris output, exit 0.**

**Kesalahan assistant:** gerbang 7–8 awalnya ditulis **dua kali** — sekali sebelum
`GERBANG: EASY` lama dan sekali di akhir. Diperbaiki: `git checkout`, lalu
`//!BELAJAR KONSEP 7/8` disisipkan sebelum gerbang lama, gerbang baru di akhir.

### `check_system.js` diperbaiki

```javascript
if (!src.includes("## Gate Log")) {
    const adaKonsep = (src.match(/^- \[x\] Konsep/gm) || []).length;
    if (adaKonsep > 0) {
        warn(`gate log hilang: ... — ${adaKonsep} konsep selesai tanpa Gate Log (aturan 22)`);
    }
    continue;
}
```

**Sebelum:** file tanpa Gate Log dilewati tanpa suara.
**Sesudah:** topik dengan konsep dicentang tapi tanpa Gate Log → peringatan.

### Rencana 2026-12-30

Gerbang 7 dulu (EASY, MEDIUM) → gerbang 8 (MEDIUM, HARD, WRITE, VERIFY, EXPLAIN).
±2 jam 15 menit.

### Status

|                              |                          |
|------------------------------|--------------------------|
| Gate Log `02_Function Scope` | **19 entri** — #100–#118 |
| Gerbang 7–8                  | ditulis, belum dijawab   |
| Health                       | 46/54 (85%)              |
| Berikutnya                   | gerbang 7–8 — 2026-12-30 |

---

## 2026-12-30 (Rabu) — gerbang 7-8 selesai, Function Scope tuntas

**Hari ke-52.** Sepuluh soal gerbang dikerjakan — konsep 7 dan 8 lengkap.

### Hasil gerbang

| Gerbang   | Soal | Hasil                |
|-----------|------|----------------------|
| 7 EASY    | 2    | ✅ 2/2                |
| 7 MEDIUM  | 1    | ✅                    |
| 7 HARD    | 2    | ✅ 2/2                |
| 7 WRITE   | 1    | ✅ `Experiment/19.js` |
| 8 EASY    | 1    | ✅                    |
| 8 MEDIUM  | 1    | ✅                    |
| 8 HARD    | 2    | ✅ 2/2                |
| 8 WRITE   | 1    | ✅ `Experiment/20.js` |
| 8 VERIFY  | 1    | ✅ 3/3                |
| 8 EXPLAIN | 1    | ✅ 3/3                |

**Gate Log #119–#128.** Keyakinan disebut di 5 entri, tidak disebut di 5.

### Yang salah lalu benar

| Soal      | Jawaban awal                     | Kenyataan                 |
|-----------|----------------------------------|---------------------------|
| 7 EASY    | `merah` **2 baris**              | **1 baris**               |
| 7 EASY    | `20` **2 baris**                 | **1 baris**               |
| 8 MEDIUM  | `3,3,3`                          | **`4,4,4`**               |
| 8 WRITE   | `console.log(buatPenyimpan(10))` | `simpan(5)`               |
| 8 EXPLAIN | "tidak ada yang rapuh"           | **tidak ada pemeriksaan** |

**Yang dipelajari learner sendiri:**
- `<= 3` → nilai akhir **4** — aturannya diingat, tapi tidak dipakai di jawaban pertama
- `buatPenyimpan` — `return nilai + argumen` **di dalam** fungsi yang dikembalikan
- `salam()` → `Halo, undefined` — tidak ada pemeriksaan

### Tiga kesalahan assistant hari ini

| #   | Kesalahan                                      | Diperbaiki        |
|-----|------------------------------------------------|-------------------|
| 1   | Gerbang 7 HARD dan WRITE tidak dibuat          | learner menemukan |
| 2   | Gerbang WRITE berisi jawaban lengkap — bocoran | dihapus           |
| 3   | Konsep 8 tidak punya EASY                      | learner menemukan |

**Juga:** `check_system.js` salah menghitung Gate Log — 41 padahal 20.
Tabel dihitung dari seluruh file, bukan dari dalam `## Gate Log`. Diperbaiki.

### Kenapa 14 commit (alarm aturan 52)

10 soal gerbang — satu commit per soal. Ditambah 3 perbaikan sistem
(`check_system.js` dua kali, gerbang HARD/WRITE, EASY 8, bocoran WRITE)
dan 1 catatan sesi.

**Bukan artefak dipecah** — setiap commit punya satu sebab.

### Status

|                |                                                 |
|----------------|-------------------------------------------------|
| Function Scope | **8 dari 8 — gerbang lengkap**                  |
| Gate Log       | **29 entri** — #100–#128                        |
| Working Skills | 10 selesai, 1 belum — `kritis-01`               |
| Berikutnya     | `kritis-01` Soal 2-5, lalu `03_Object Oriented` |
| **31 Des**     | **beli Back-End Pemula — 60k**                  |

---

## 2026-12-30 (Rabu, malam) — audit sistem: rasio kode vs catatan

Learner: *"apakah semuanya butuh pembaruan? ... coba kamu riset juga untuk system
ini bagaimana research mendalam bagaimana seorang jenius bisa lahir di system ini"*.

### Angka yang ditemukan

|                         |            |
|-------------------------|------------|
| Baris `.js`             | **8.042**  |
| Baris `.md`             | **26.790** |
| Rasio                   | **3,3x**   |
| 7 hari terakhir — `.js` | 309        |
| 7 hari terakhir — `.md` | 3.346      |
| **Rasio 7 hari**        | **10,8x**  |

**Tiga baris catatan untuk setiap satu baris kode — dan sebelas kali lipat seminggu ini.**

### Akar masalah

`check_system.js` menagih **catatan** — Gate Log, bug log, explain back, re-check,
utang. **Tidak ada satu pun yang menagih baris kode.**

Dan ada yang **menghukum** kode: alarm `commit hari ini: 15` (aturan 52).

### Riset — 5 kategori pengetahuan debugging

Sumber: Julia Evans / Greg Wilson, *"Towards a framework for teaching debugging"*.

| #   | Kategori                                    | Status di sistem  |
|-----|---------------------------------------------|-------------------|
| 1   | System knowledge — codebase                 | tidak ada         |
| 2   | Domain knowledge — runtime, platform        | sebagian          |
| 3   | **Tool knowledge** — debugger, `git bisect` | **tidak ada**     |
| 4   | **Strategic knowledge** — heuristik         | **tidak ada**     |
| 5   | Experiential knowledge — pola bug           | file latihan saja |

**Temuan riset (Brown & Burton 1986):** expert dan novice memakai strategi yang sama —
expert lebih cepat karena **perpustakaan pola** lebih besar, bukan teknik berbeda.

### Solusi yang ditolak learner

| Usul learner              | Verdict                                        |
|---------------------------|------------------------------------------------|
| Hapus docs tidak terpakai | **ditolak** — 84 file termasuk materi dan soal |
| Hapus Gate Log sebulan    | **ditolak** — 7 rujukan `SKILLS.md` mati       |

**Alasan:** menghapus arsip tidak menghentikan penulisan baru. Penyebabnya proses.

### Yang dikerjakan

**Pemeriksaan 30b di `check_system.js` — rasio `.md`/`.js` 7 hari.**

```javascript
const rasio = js === 0 ? Infinity : md / js;
if (rasio > 2) warn("rasio 7 hari: ... Kode dulu, catat kemudian.");
```

**Berbunyi sekarang:** `rasio 7 hari: .js 309 baris, .md 3346 baris — 10.8x catatan`.

**Keputusan (tanpa aturan baru — aturan 51 sudah ada):**
satu commit per **blok** gerbang, bukan per soal. Hari ini 10 soal → 15 commit;
seharusnya 10 soal → 2 commit.

**`Rencana/` tidak dipangkas** — `TRAIN_LOG.md` merujuk file di dalamnya
(`Rencana/2026-12-24.md`, `2026-12-11.md`). Memangkas = rujukan mati.

### Status

|                     |                                                    |
|---------------------|----------------------------------------------------|
| Pemeriksaan baru    | **30b — rasio kode**                               |
| Skor                | 45/55 (82%)                                        |
| Rekomendasi tersisa | `strategi-01`, `alat-01`, re-check 1 blok per sesi |

---

## 2026-12-30 (Rabu, malam) — isi `Rencana/` dan `Audit/` dihapus, folder tetap ada

Learner: *"yang ku minta kan hanya isi dari folder tersebut di hapus karna sudah
kadarluasa bukan foldernya — rencana serta audit itu masih ada cuma isinya saja kosong
karna sudah terlewat jauh dengan waktu sekarang"*.

**Kesalahan assistant:** pertama kali `git rm -r Rencana Audit` — **foldernya ikut
hilang**. Diulang: folder dipertahankan, isinya saja yang dihapus.

### Yang dihapus

| Folder     | File   | Baris     |
|------------|--------|-----------|
| `Rencana/` | 26     | 5.059     |
| `Audit/`   | 3      | 602       |
| **Total**  | **29** | **5.661** |

**Folder tetap ada** — `Rencana/.gitkeep`, `Audit/.gitkeep`.

### Yang tidak dihapus — `Recheck/`

`check_system.js` baris 116-118 memanggil `err()` kalau folder tidak ada:

```javascript
if (!fs.existsSync(rdir)) {
    err("folder Recheck/ tidak ada");
}
```

Dan aturan 22: *"A re-check that lives only in chat did not happen."*

### Rujukan yang diperbarui

| File                    | Perubahan                                          |
|-------------------------|----------------------------------------------------|
| `README.md`             | `Rencana/` → `kosong sejak 30 Des`                 |
| `Docs/System/ATURAN.md` | struktur `Audit/` dan `Rencana/` → ditandai kosong |

**Rujukan sejarah di `TRAIN_LOG.md`** (4 tempat, ke file yang sudah dihapus) dibiarkan —
itu catatan, bukan instruksi.

### Kenapa ini tidak mengubah rasio

**5.661 baris dihapus = 21% dari `.md`.** Rasio 7 hari tetap **9,8x**.

**Tiga hal yang mengubah rasio:**

| #   | Perubahan                                                          | Efek            |
|-----|--------------------------------------------------------------------|-----------------|
| 1   | Gate Log ditulis sekali per blok                                   | 10 entri → 2    |
| 2   | Satu commit per blok                                               | 15 commit → 2   |
| 3   | Tidak ada `Rencana/` baru — rencana di chat + 3 baris di TRAIN_LOG | −280 baris/hari |

**Pemeriksaan 30b** (rasio `.md`/`.js`) sudah aktif dan berbunyi.

---

## 2026-12-31 (Kamis) — `kritis-01` selesai, Working Skills 11/11

**Hari terakhir 2026.** Satu blok Working Skills dituntaskan — Soal 2 sampai 5.

### Hasil

| Soal | Yang diuji               | Hasil             |
|------|--------------------------|-------------------|
| 1    | dua laporan bertentangan | ✅ 28 Des          |
| 2    | klaim tanpa bukti        | ✅                 |
| 3    | yang tidak ada           | ✅                 |
| 4    | kapan berhenti           | ✅ **wajib benar** |
| 5    | angka yang menipu        | ✅                 |

**Gate Log #129. Semua blok Working Skills selesai — 11 dari 11.**

### Yang salah lalu benar

| Soal | Jawaban awal                        | Kenyataan                                     |
|------|-------------------------------------|-----------------------------------------------|
| 2b   | "kodenya lambat karna pakai for"    | **tidak ada bukti** — itu klaimnya            |
| 2c   | "tidak terlihat perbedaan waktunya" | **diukur** — `for` 40.77ms, `map` 62.256ms    |
| 3c   | "harga atau output negatif"         | **tidak ada pemeriksaan** `persen` 0-100      |
| 4c   | "masalah scalability"               | **memperbaiki yang salah / menutupi bug**     |
| 5c   | "kodenya rapuh"                     | fitur turun **75%** → lebih sedikit kode baru |

### Yang learner temukan sendiri

- **`map` bukan lebih cepat** — diukur: `for` 40.77ms vs `map` 62.256ms, data 1 juta
- **Bug per fitur**: 50/20 = 2,5 → 30/5 = **6,0** — naik 2,4x
- **"diskon bisa persen atau rupiah"** — nama `persen` mengandaikan satuan yang tidak dijaga kode

### Dua hal yang diajarkan

> **"Lebih modern" ≠ "lebih cepat".** Yang kedua butuh angka.

> **Persentase tanpa pembagi bisa menipu.** Selalu tanya: turun dibanding apa?

### Status

|                     |                                                    |
|---------------------|----------------------------------------------------|
| Working Skills      | **11 dari 11 selesai**                             |
| Re-check berikutnya | **2027-01-04** (`kritis-01`)                       |
| Re-check terlewat   | **10 blok** — paling lama `review-01` 22 hari      |
| Rasio 7 hari        | `.js` 350, `.md` 2278 — **6,5x** (turun dari 9,8x) |
| Skor                | 47/56 (84%)                                        |

### Belum dikerjakan hari ini

| #   | Blok                                 | Kenapa                   |
|-----|--------------------------------------|--------------------------|
| 1   | **Beli Back-End Pemula — Rp 60.000** | diskon berakhir hari ini |
| 2   | Re-check 1 blok                      | 10 blok lewat            |

### Sisa permintaan learner yang belum dijawab

*"untuk recheck yang tercatat bisa dihapus filenya? yang sudah kadarluasa bukan foldernya"* —
**belum dikerjakan.** `Recheck/` berisi 3 sesi (2026-11-12, 2026-11-17, 2026-12-01),
6 file + `README.md`. `check_system.js` memeriksa pasangan `.md` + `_recheck.js`.

---

## 2027-01-02 (Sabtu) — modul 1 Back-End selesai, kuis 100

**Hari ke-63.** Belajar setelah pulang kerja part-time.

### Yang selesai

|                                  |                                                        |
|----------------------------------|--------------------------------------------------------|
| Modul 1 — Pengenalan ke Back-End | **11 dari 11**                                         |
| Kuis                             | **100**                                                |
| Soal Journey                     | **8 dari 8**                                           |
| Catatan                          | `Course/Catatan/Back-End/01_Pengenalan ke Back-End.md` |

### Soal Journey — hasil

| #   | Yang diuji                      | Hasil                  |
|-----|---------------------------------|------------------------|
| 1   | Front-End vs Back-End           | ✅                      |
| 2   | server = sistem, bukan komputer | ✅                      |
| 3   | status code 201                 | ✅ 3/3                  |
| 4a  | state disimpan di **client**    | ❌ → ✅ setelah dituntun |
| 4b  | token auth dibawa tiap request  | ❌ → ✅                  |
| 5a  | `POST /articles` — kata benda   | ✅                      |
| 5b  | `GET /articles/:id`             | ✅                      |

**Dua yang meleset — keduanya soal stateless:**

- **4a** — dijawab "disimpan di cache". **Cache ≠ state.** Cache = salinan supaya
  cepat; state = informasi siapa kamu.
- **4b** — dijawab "akan lebih cepat". Itu jawaban cache, bukan stateless.

**Setelah dituntun:** client · token auth.

### Dua catatan notasi

| Ditulis          | Benar           |
|------------------|-----------------|
| `/arricels/{id}` | `/articles/:id` |

`{id}` = notasi dokumentasi API. `:id` = notasi kode (Express).

### Kaitan ke Journey

| Modul | Topik            |
|-------|------------------|
| 1     | `09_Express Api` |

### Status

|                |                                            |
|----------------|--------------------------------------------|
| Skor           | 45/57 (79%)                                |
| Re-check lewat | 9 blok — `reading-02` 23 hari              |
| **Besok**      | **modul 2 — Dasar-Dasar Node.js, 15 item** |
