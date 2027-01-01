# Kunci — Re-check Review 01

**Diverifikasi dengan `node` 2027-01-01.**

---

## Jawaban

| #   | Jawaban                                                                                                                          |
|-----|----------------------------------------------------------------------------------------------------------------------------------|
| 1   | `diskon` **ditimpa**. Kupon 20% + pelanggan setia 10% → `diskon` = **10**, bukan 30. Total 225.000 → 202.500, seharusnya 157.500 |
| 2   | Kupon lain **tidak dikenali** — `diskon` tetap 0, pelanggan bayar penuh. Tidak ada error, tidak ada log                          |
| 3   | `diskon` **tidak dibatasi**. 150 → `potongan` 337.500, `total` **-112.500**. Tercetak angka negatif, tanpa error                 |
| 4   | `potongan` — menyebut **jenis** (potongan) tapi tidak **isi**-nya (rupiah atau persen). Usul: `potonganRupiah`                   |

---

## Hitungan

| Skenario              | `diskon` | `potongan` | `total`      |
|-----------------------|----------|------------|--------------|
| Kupon saja            | 20       | 45.000     | 180.000      |
| Pelanggan setia saja  | 10       | 22.500     | 202.500      |
| **Dua-duanya**        | **10**   | 22.500     | **202.500**  |
| Seharusnya (ditambah) | 30       | 67.500     | **157.500**  |
| Kupon tak dikenal     | 0        | 0          | 225.000      |
| `diskon` = 150        | 150      | 337.500    | **-112.500** |

---

## Kenapa ini penting

**Tiga dari empat masalah berbentuk "tidak ada":**

| #   | Yang tidak ada                           |
|-----|------------------------------------------|
| 1   | tidak ada aturan penggabungan diskon     |
| 2   | tidak ada `else` untuk kupon tak dikenal |
| 3   | tidak ada `if` pembatas `diskon` 0–100   |

**Yang keempat:** nama yang tidak menyebut satuan.

---

## Penilaian

**Lulus kalau 4 dari 4 benar.**

**Yang dicari:** menyebut **angka** (202.500 vs 157.500), bukan cuma "diskonnya tertimpa".
