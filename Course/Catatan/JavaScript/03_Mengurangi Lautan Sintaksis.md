# 03 — Mengurangi Lautan Sintaksis

**Modul:** 3 · **Selesai:** sebelum 23 Nov 2026

---

## Konsep

- Expression dan statement
- Comment: satu baris dan banyak baris
- Variabel: `const` dan `let`
- Aturan penamaan variabel
- Konversi tipe eksplisit: `String()`, `Number()`, `parseInt()`, `parseFloat()`, `Boolean()`
- Konversi tipe implisit (type coercion)
- Nilai truthy dan falsy
- Operator: assignment, arithmetic, comparison, logical, string
- Operator unary, binary, ternary

---

## Istilah

| Istilah       | Arti singkat                                               |
|---------------|------------------------------------------------------------|
| Statement     | instruksi yang dieksekusi                                  |
| Expression    | bagian statement yang menghasilkan nilai                   |
| Truthy        | jadi `true` saat dikonversi                                |
| Falsy         | `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined`, `NaN` |
| Type coercion | konversi tipe otomatis                                     |

---

## Refleksi

- `'5' + 4` → `"54"`, tapi `'5' - 4` → `1`. Operator `+` menggabung, bukan menjumlah.
- `Number("abc")` → `NaN` — tidak error, tapi tidak berguna.

---

## Pertanyaan

- Kapan type coercion berbahaya dan kapan berguna?
