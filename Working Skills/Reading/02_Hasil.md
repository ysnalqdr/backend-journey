# Reading 02 — Simulasi Stok

**Tanggal:** 2026-11-22 (re-check: 2026-12-06)
**Level:** 2
**Blok Working Skills:** `reading-02` — selesai
**Hasil:** 57% → **74%** setelah uji ulang terarah

---

## Hasil per pertanyaan

| #   | Pertanyaan                | Hasil                                   |
|-----|---------------------------|-----------------------------------------|
| 1   | tipe dan peran variabel   | **salah** — `const` dikira bisa berubah |
| 2   | empat baris output        | benar                                   |
| 3   | ubah `batasKritis` 4 → 2  | belum, diuji ulang                      |
| 4   | baris paling rapuh        | benar setelah dituntun                  |
| 5   | nama yang menjelaskan isi | benar                                   |

---

## Yang meleset

**1. `const` dikira bisa berubah.**

`stokAwal` dan `batasKritis` dijawab "akan berubah" — padahal dua-duanya `const`.

> `const` mengunci **variabelnya**, bukan isinya. Angka `const` tidak pernah berubah.

**2. Baris di dalam `{ }` dikira jalan tiap putaran.**

`catatan++` di dalam `if` dijawab `4` untuk 4 putaran — seharusnya `1`.

**3. Konsep nomor 3** — sebuah nilai hanya mempengaruhi baris yang memakainya.

Diuji ulang terarah: jawaban tepat → **74%**.

---

## Yang dikuasai

|                                |       |
|--------------------------------|-------|
| Telusur `break` dan `continue` | benar |
| Empat baris output             | benar |
| Nama variabel                  | benar |

---

## Re-check 2026-12-06 — soal berbeda

`02b_Simulasi Bensin.md` — domain bensin, bukan stok. Kemampuan sama: `break`, `continue`,
akumulasi.

| #   | Yang diuji                           | Hasil                    |
|-----|--------------------------------------|--------------------------|
| 1   | mana yang tetap, mana yang berubah   | ✅ setelah dikoreksi      |
| 2   | output dan hari peringatan           | ✅ dari `Experiment/7.js` |
| 3   | dampak ubah `batasHemat`             | ✅                        |
| 4   | `break` vs `continue` dari posisinya | ✅ setelah dikoreksi      |
| 5   | menilai nama                         | ✅                        |

**Lulus 5 dari 5** (soal 1 dan 4 setelah dikoreksi).

**Yang meleset di re-check:**

- Soal 1 — `bensinAwal` dijawab berubah, `kebutuhan` dijawab tetap. **Sebaliknya.**
  Dan `Experiment/7.js` sudah menulis `kebutuhan = i + 1; //2, 3, 4, 5` — jawaban di chat
  bertentangan dengan catatannya sendiri.
- Soal 4 — `hariKehabisan` dijawab tidak berubah kalau `break` dihapus. Setelah diuji:
  berubah dari `4` jadi `5`. Tanpa `continue`, `bensin` jadi `-5`, bukan `0`.

**Pertanyaan penutup:**

```javascript
for (let i = 1; i <= 3; i++) {
    if (i === 2) continue;
    console.log(i);
}
```

Dijawab `1, 3` untuk `continue`, dan `1` untuk `break`. **Dua-duanya benar.**

---

## Jatuh tempo berikutnya

Re-check 2026-12-10 — **lewat**. Perlu soal baru.
