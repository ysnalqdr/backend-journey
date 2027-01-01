# Kunci — Re-check Review 01

**Diverifikasi dengan `node` 2027-01-01.**

---

## Jawaban

| #   | Jawaban                                                  |
|-----|----------------------------------------------------------|
| 1   | `diskon` **ditimpa** — 20% + 10% jadi **10**, bukan 30   |
| 2   | Kupon lain **tidak dikenali** — bayar penuh, tanpa error |
| 3   | `diskon` **tidak dibatasi** — 150 → `total` **-112.500** |
| 4   | `potongan` — jenis tanpa isi. Usul: `potonganRupiah`     |

---

## Hitungan

| Skenario              | `diskon` | `total`      |
|-----------------------|----------|--------------|
| Kupon saja            | 20       | 180.000      |
| Pelanggan setia saja  | 10       | 202.500      |
| **Dua-duanya**        | **10**   | **202.500**  |
| Seharusnya (ditambah) | 30       | **157.500**  |
| Kupon tak dikenal     | 0        | 225.000      |
| `diskon` = 150        | 150      | **-112.500** |

---

## Kenapa ini penting

**Tiga dari empat masalah berbentuk "tidak ada":**

| #   | Yang tidak ada                 |
|-----|--------------------------------|
| 1   | aturan penggabungan diskon     |
| 2   | `else` untuk kupon tak dikenal |
| 3   | `if` pembatas `diskon` 0–100   |

**Yang keempat:** nama yang tidak menyebut satuan.

---

## Penilaian

**Lulus kalau 4 dari 4 benar.**

**Yang dicari:** menyebut **angka** — 202.500 vs 157.500 — bukan cuma "diskonnya
tertimpa".
