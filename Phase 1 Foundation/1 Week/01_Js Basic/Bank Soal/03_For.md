# Bank Soal — Loop For, Break, Continue

**Folder:** `01_Js Basic/Exercises/`
**Dibuat:** 2026-12-06

Jawaban dipindah dari file latihan supaya `.js` bersih. Jawaban yang
pernah salah tetap disimpan, sesuai README #10.

## `09_Challenge.js` — 0 dari 25 terjawab

- **Soal 1.** A1. for (let i = 0; i < 4; i++). Berapa baris, isinya apa?
  - Jawabanku: belum
- **Soal 2.** A2. for (let i = 1; i <= 4; i++). Berapa baris, bedanya dengan soal 1?
  - Jawabanku: belum
- **Soal 3.** A3. let i = 5, while (i > 0), i -= 2. Berapa baris, isinya apa?
  - Jawabanku: belum
- **Soal 4.** A4. let i = 10, while (i < 5). Berapa baris tercetak?
  - Jawabanku: belum
- **Soal 5.** A5. Sama seperti soal 4 tapi do...while. Berapa baris, kenapa beda?
  - Jawabanku: belum
- **Soal 6.** A6. continue di i===2, break di i===4. Berapa baris, isinya apa?
  - Jawabanku: belum
- **Soal 7.** A7. nested loop 2x2. Berapa baris, isinya apa?
  - Jawabanku: belum
- **Soal 8.** B1. Developer ingin mencetak 0,1,2. Ada bug? Di mana?
  - Jawabanku: belum
- **Soal 9.** B2. Apa yang terjadi saat dijalankan? Di mana masalahnya?
  - Jawabanku: belum
- **Soal 10.** B3. Apa yang terjadi? Kenapa?
  - Jawabanku: belum
- **Soal 11.** B4. Developer ingin berhenti total saat j===2. Apakah kode ini
  - Jawabanku: belum
- **Soal 12.** C1. Dua versi ini mencetak hal yang sama. Mana yang lebih baik, kenapa?
  - Jawabanku: belum
- **Soal 13.** C2. Kode ini benar, tapi rapuh kalau syarat berubah. Apa yang rapuh?
  - Jawabanku: belum
- **Soal 14.** D1. Tulis tabel: nilai i, hasil kondisi, yang tercetak.
  - Jawabanku: belum
- **Soal 15.** D2. Berapa nilai akhir total? Telusuri, jangan tebak.
  - Jawabanku: belum
- **Soal 16.** D3. Berapa baris tercetak? Telusuri tabel i dan j.
  - Jawabanku: belum
- **Soal 17.** E1. Cetak angka 1 sampai 10. Pakai for.
  - Jawabanku: belum
- **Soal 18.** E2. Cetak angka genap dari 2 sampai 10. Pakai for dan %.
  - Jawabanku: belum
- **Soal 19.** E3. Cetak angka 10 sampai 1 (mundur). Pakai for.
  - Jawabanku: belum
- **Soal 20.** E4. Jumlahkan 1 sampai 5, cetak hasilnya. Pakai for.
  - Jawabanku: belum
- **Soal 21.** E5. Cetak pola bintang bertingkat 3 baris. Pakai nested loop.
  - Jawabanku: belum
- **Soal 22.** F1. Kenapa for lebih sering dipakai daripada while?
  - Jawabanku: belum
- **Soal 23.** F2. Kalau ada for (;;) tanpa break, apa kesimpulanmu?
  - Jawabanku: belum
- **Soal 24.** F3. Loop 1 juta kali butuh 2 detik. Apa yang diperiksa dulu
  - Jawabanku: belum
- **Soal 25.** F4. Kenapa do...while jarang dipakai padahal menyelesaikan
  - Jawabanku: belum

## `10_ForBuild.js` — 10 dari 10 terjawab

- **A1** i mulai 2, dikali 2 terus, selama di bawah 20. Berapa putaran?
  - Jawabanku: 4
- **A2** Sama, tapi mulai 5 dan batas 100. Berapa putaran?
  - Jawabanku: 5
- **A3** i mulai 10, dikurangi 3 terus, selama di atas 0.
  - Jawabanku: 4
- **B1** i dari 5 sampai 25, langkah 5. Berapa totalnya?
  - Jawabanku: 75
- **B2** i dari 1 sampai 10, langkah 2. Berapa putaran?
  - Jawabanku: 5
- **B3** i mulai 10, syaratnya i < 5. Berapa totalnya?
  - Jawabanku: 0
- **B4** i dari 0 sampai 10, langkah 5. Berapa putaran?
  - Jawabanku: 3
- **C1** i dari 3 turun ke 1, tambah i * i. Berapa totalnya?
  - Jawabanku: 14
- **C2** i dari 1 sampai 4, tambah i * 100.
  - Jawabanku: 1000
- **C3** i dari 2 sampai 8 langkah 2, tambah i * 10.
  - Jawabanku: 200

## `11_BreakContinue.js` — 9 dari 9 terjawab

- **S1** Berapa nilai total.
  - Jawabanku: 3 (salah, berhenti di i=3 padahal 3 === 4 false)
- **S2** Berapa nilai total.
  - Jawabanku: 12
- **S3** Apa isi array hasil.
  - Jawabanku: [1, 3, 5]
- **S4** Berapa nilai total. Ini yang salah, diulang di akhir sesi.
  - Jawabanku: 19 (salah, dua kekeliruan: i % 3 disangka ganjil, dan break disangka continue)
- **S5** Berapa nilai hitung.
  - Jawabanku: 20
- **S6** Apa isi array out. Dua if dalam satu loop.
  - Jawabanku: [1, 3, 4]
- **S7** Soal pendek setelah koreksi.
  - Jawabanku: [1, 2, 4, 5]
- **S8** break dengan % 5.
  - Jawabanku: 10, dengan trace 0+1, 1+2, 3+3, 6+4
- **S9** continue dengan % 3. Ini yang salah.
  - Jawabanku: 10, setelah sempat menjawab 45 (mengira j selalu tiga)

## `12_For.js` — 10 dari 11 terjawab

- **E1** Akumulasi sederhana.
  - Jawabanku: null
- **E2** Mundur dengan langkah 4.
  - Jawabanku: null
- **E3** Perubahan berlipat.
  - Jawabanku: null
- **M1** Batas terlalu longgar pada array.
  - Jawabanku: null
- **M2** Variabel penampung ditulis ulang di dalam loop.
  - Jawabanku: null
- **M3** continue pada putaran tertentu.
  - Jawabanku: null
- **H1** break dan continue dalam satu loop.
  - Jawabanku: 12
- **H2** Ternary di dalam loop.
  - Jawabanku: [1, 20, 3, 40, 5]
- **W1** Tulis loop yang menjumlahkan 1 sampai n.
  - Jawabanku: belum
- **V1** AI menulis ini untuk "jumlahkan semua isi array".
  - Jawabanku: "NaN"
- **E1** Tulis komentar review untuk kode ini.
  - Jawabanku: jawab
