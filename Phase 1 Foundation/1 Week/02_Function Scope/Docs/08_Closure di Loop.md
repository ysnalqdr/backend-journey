# Closure di Dalam Loop

**Materi:** `02_Function Scope`, konsep 8
**Ditulis:** 2026-12-28
**Sumber:** penjelasan learner 2026-12-28

---

## Satu kalimat

Kalau fungsi dibuat di dalam loop, fungsi itu memegang **variabelnya**, bukan nilainya —
`var` (satu variabel untuk semua putaran) memberi nilai akhir, `let` (variabel baru
tiap putaran) memberi nilai masing-masing.

---

## Satu contoh

```javascript
for (var i = 0; i < 3; i++) {
    setTimeout(function () {
        console.log(i);
    }, 100);
}
```

**Output:** `3`, `3`, `3`

```javascript
for (let i = 0; i < 3; i++) {
    setTimeout(function () {
        console.log(i);
    }, 100);
}
```

**Output:** `0`, `1`, `2`

Diverifikasi `node` 2026-12-28.

---

## Satu tabel

|                         | `var`                        | `let`                 |
|-------------------------|------------------------------|-----------------------|
| Variabel `i`            | **satu** untuk semua putaran | **baru** tiap putaran |
| Yang dipegang fungsi    | variabel yang sama           | variabel berbeda      |
| Nilai saat fungsi jalan | **3** — nilai akhir          | **0, 1, 2**           |

**Kenapa 3:**

| Langkah | Yang terjadi                                       |
|---------|----------------------------------------------------|
| 1       | loop jalan cepat: `i` = 0, 1, 2, lalu 3 → berhenti |
| 2       | `setTimeout` menunda — fungsi belum jalan          |
| 3       | 100 ms kemudian fungsi jalan — `i` sudah **3**     |
| 4       | ketiga fungsi membaca variabel yang sama → 3, 3, 3 |

---

## Nilai akhir loop

Loop berhenti di **nilai pertama yang membuat kondisi FALSE**.

| Kondisi              | Nilai yang lolos | Nilai pertama gagal |
|----------------------|------------------|---------------------|
| `i = 1; i <= 4; i++` | 1, 2, 3, 4       | **5**               |
| `i = 1; i < 4; i++`  | 1, 2, 3          | **4**               |
| `j = 0; j < 3; j++`  | 0, 1, 2          | **3**               |
| `k = 1; k <= 3; k++` | 1, 2, 3          | **4**               |

**Cara cepat:** `<= n` → akhir `n + 1`; `< n` → akhir `n`.

`i++` jalan **sebelum** pengecekan berikutnya. Nilai yang gagal tetap tersimpan.

---

## Analogi

|           |                                                                    |
|-----------|--------------------------------------------------------------------|
| **`var`** | satu papan tulis untuk semua putaran → semua lihat angka terakhir  |
| **`let`** | papan tulis baru tiap putaran → tiap fungsi punya papannya sendiri |

---

## Yang sering salah

| #   | Salah                                   | Benar                                    |
|-----|-----------------------------------------|------------------------------------------|
| 1   | `var` dan `let` sama di loop            | **tidak** — `var` function scope         |
| 2   | `setTimeout` jalan langsung             | **ditunda** — jalan setelah loop selesai |
| 3   | Closure menyalin nilai                  | Closure memegang **variabel**            |
| 4   | Nilai akhir = nilai terakhir yang lolos | nilai pertama yang **gagal**             |
| 5   | `<=` selalu benar                       | benar **sampai** melewati batas          |

---

## Tanpa `setTimeout` — `var` juga 0, 1, 2

```javascript
for (var i = 0; i < 3; i++) {
    console.log(i);
}
```

**Bedanya:** `console.log` jalan **saat itu juga** — `i` masih 0, 1, 2.

Yang membuat `3, 3, 3` bukan `var`-nya saja — tapi **`var` + fungsi yang jalan nanti**.

---

## Nama simbol

| Simbol       | Nama           | Fungsi                                    |
|--------------|----------------|-------------------------------------------|
| `var`        | function scope | satu variabel untuk seluruh fungsi        |
| `let`        | block scope    | variabel baru tiap `{ }`                  |
| `setTimeout` | penunda        | menjalankan fungsi setelah waktu tertentu |
| closure      | —              | fungsi memegang variabel luar             |

---

## Satu kalimat untuk dibawa

> Fungsi memegang **variabel**, bukan nilainya — jadi yang penting adalah
> **kapan** fungsi itu jalan, bukan kapan dia dibuat.
