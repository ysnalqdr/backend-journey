# 09 — Functional Programming

**Modul:** 9 · **Item:** 9 · **Selesai:** 20 Des 2026

---

## Konsep

- Pengantar functional programming
- Berkenalan dengan FP
- Pure function
- High-order function
- Recursive
- Immutability
- Mutator function dan cara menghindarinya
- Immutable array methods: `map`, `filter`, `reduce`
- `Object.freeze`
- Rangkuman dan kuis

---

## Istilah

| Istilah       | Arti singkat                                      |
|---------------|---------------------------------------------------|
| Pure function | hasil sama untuk argumen sama, tanpa efek samping |
| Efek samping  | mengubah keadaan di luar fungsi                   |
| HOF           | fungsi yang menerima/mengembalikan fungsi         |
| Rekursi       | fungsi memanggil dirinya sendiri                  |
| Immutability  | nilai tidak diubah                                |
| Mutator       | method yang mengubah data asli                    |
| `map`         | mengubah tiap elemen → array baru                 |
| `filter`      | menyaring → array baru                            |
| `reduce`      | meringkas → satu nilai                            |

---

## Refleksi

- `sort` dan `pop` mengubah array asli — `max()` terlihat pure tapi tidak.
- Spread `[...arr]` membuat salinan sebelum diubah.
- `Object.freeze` hanya membekukan tingkat pertama.

---

## Pertanyaan

- Kapan mutasi justru lebih baik daripada salinan?
