# Kunci — Reading 02b (Simulasi Bensin)

**Diverifikasi dengan `node` 2026-12-05.**

---

## Output asli

```
hari 3: bensin menipis, sisa 3
bensin akhir  : 0
total terpakai: 12
hari habis    : 4
```

---

## Soal 1 — apa yang masuk, apa yang berubah

| Nama         | Tipe         | Berubah?                           |
|--------------|--------------|------------------------------------|
| `bensinAwal` | angka (`12`) | **tetap** — `const`                |
| `batasHemat` | angka (`5`)  | **tetap** — `const`                |
| `kebutuhan`  | angka        | **berubah** tiap putaran — `i + 1` |

**Yang berubah selama program:** `bensin`, `totalTerpakai`, `hariKehabisan`, `kebutuhan`.

**Yang tetap:** `bensinAwal`, `batasHemat`.

---

## Soal 2 — apa yang keluar

| #   | Baris            | Isi                              |
|-----|------------------|----------------------------------|
| 1   | peringatan       | `hari 3: bensin menipis, sisa 3` |
| 2   | `bensin akhir`   | `0`                              |
| 3   | `total terpakai` | `12`                             |
| 4   | `hari habis`     | `4`                              |

**Peringatan muncul di hari ke-3**, bukan hari lain.

**Kenapa hari 3:** setelah hari 3, bensin sisa `3`. Dan `3 < 5` (`batasHemat`).

---

## Telusuran lengkap

| Hari | `kebutuhan` | `bensin` sebelum | Cukup?    | `bensin` sesudah | `totalTerpakai` | Peringatan?                      |
|------|-------------|------------------|-----------|------------------|-----------------|----------------------------------|
| 1    | 2           | 12               | ya        | 10               | 2               | tidak — `10 < 5` salah           |
| 2    | 3           | 10               | ya        | 7                | 5               | tidak — `7 < 5` salah            |
| 3    | 4           | 7                | ya        | **3**            | 9               | **ya** — `3 < 5` benar           |
| 4    | 5           | 3                | **tidak** | **0**            | **12**          | tidak — `continue` melewati sisa |
| 5    | 6           | 0                | —         | —                | —               | `break` di atas                  |

---

## Soal 3 — kalau `batasHemat` jadi 2

```
bensin akhir  : 0
total terpakai: 12
hari habis    : 4
```

**Peringatan "bensin menipis" HILANG sama sekali.**

|                  | `batasHemat = 5` | `batasHemat = 2` |
|------------------|------------------|------------------|
| `bensin akhir`   | `0`              | `0`              |
| `total terpakai` | `12`             | `12`             |
| `hari habis`     | `4`              | `4`              |
| Peringatan       | **ada** (hari 3) | **tidak ada**    |

**Kenapa:** sisa bensin setelah hari 3 adalah `3`. Dan `3 < 2` itu **salah**, jadi
peringatan tidak tercetak.

**Yang berubah cuma peringatannya** — angka lainnya sama. Artinya `batasHemat`
**hanya** memengaruhi kapan peringatan muncul, bukan perhitungan.

---

## Soal 4 — baris paling rapuh

| Baris                                          | Yang dilakukan                                                       |
|------------------------------------------------|----------------------------------------------------------------------|
| `if (bensin <= 0) { break; }`                  | **berhenti memproses** sisa hari — keluar dari loop sepenuhnya       |
| `continue;` di dalam `if (kebutuhan > bensin)` | **melewati** sisa proses **di hari itu** — lanjut ke hari berikutnya |

**Bedanya menurut posisi:**

|            | Posisi                                                     | Akibat                                                 |
|------------|------------------------------------------------------------|--------------------------------------------------------|
| `break`    | di **atas** loop, sebelum proses apa pun                   | semua hari sesudahnya **tidak diproses**               |
| `continue` | di **tengah**, setelah `totalTerpakai` dan `bensin` diubah | hari itu **selesai**, tapi hari berikutnya tetap jalan |

**Yang harus disebut:** `continue` ada **setelah** `totalTerpakai += bensin` dan
`bensin = 0`. Kalau `continue` ditaruh **sebelum** dua baris itu, sisa bensin **tidak
tercatat** dan `totalTerpakai` jadi salah.

---

## Soal 5 — nama yang perlu diganti

| Nama                | Masalah                                                          |
|---------------------|------------------------------------------------------------------|
| **`hariKehabisan`** | menjelaskan **jenis** (hari), tapi tidak menjelaskan **isi**-nya |

**Kenapa:** isinya adalah **nomor hari**, bukan hari itu sendiri. Dan nilainya `0`
kalau bensin tidak pernah habis — jadi `0` berarti "tidak ada", bukan "hari ke-0".

**Usulan nama:**

| Usulan            | Kenapa lebih baik             |
|-------------------|-------------------------------|
| `hariBensinHabis` | lebih jelas                   |
| `nomorHariHabis`  | menyebut "nomor"              |
| `hariKe`          | pendek, dan `0` = tidak habis |

**Jawaban lain yang juga diterima:** `totalTerpakai` — karena satuannya tidak disebut
(liter). Usulan: `totalTerpakaiLiter`.

---

## Ringkas

| Soal | Jawaban                                                                                 |
|------|-----------------------------------------------------------------------------------------|
| 1    | `bensinAwal` dan `batasHemat` tetap; `bensin`, `totalTerpakai`, `hariKehabisan` berubah |
| 2    | peringatan hari 3 (sisa 3), akhir 0, terpakai 12, habis hari 4                          |
| 3    | peringatan **hilang**; angka lain sama                                                  |
| 4    | `break` = berhenti semua; `continue` = lewati sisa hari itu                             |
| 5    | `hariKehabisan` -> `nomorHariHabis`                                                     |

---

## Penilaian

**Lulus kalau 4 dari 5 benar.**

**Soal 4 wajib benar** — itu inti level 2: membedakan `break` dan `continue` **dari
posisinya**, bukan dari hafalan.
