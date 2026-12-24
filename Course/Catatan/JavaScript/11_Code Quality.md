# 11 — Code Quality

**Modul:** 11 · **Item:** 13 · **Selesai:** 20 Des 2026

---

## Konsep

- Type system: static vs dynamic
- JavaScript sebagai dynamic dan weakly-typed
- Type coercion
- JSDoc: dokumentasi lewat komentar
- Flow: type check library
- TypeScript: superset JavaScript
- TypeScript dengan Bun
- Style guide
- Linter: ESLint, StandardJS, JSHint
- Rule ESLint: off, warn, error
- Pengujian program: manual vs otomatis
- Unit test
- Testing di Node.js: `node:test`, `node:assert`
- Testing di Bun: `bun:test`, `expect`, matcher
- Pola AAA: Arrange, Action, Assert
- Strategi testing: skenario positif dan negatif
- Rangkuman dan kuis

---

## Istilah

| Istilah        | Arti singkat                           |
|----------------|----------------------------------------|
| Static typing  | tipe diperiksa saat compile            |
| Dynamic typing | tipe diperiksa saat runtime            |
| Weakly-typed   | tipe bisa berubah otomatis             |
| JSDoc          | dokumentasi dari komentar `/** */`     |
| Flow           | library type checker                   |
| TypeScript     | bahasa superset JavaScript             |
| Linter         | alat pemeriksa gaya penulisan          |
| Unit test      | menguji satu fungsi                    |
| Assertion      | pernyataan pembanding hasil            |
| AAA            | Arrange, Action, Assert                |
| Edge case      | kasus tidak biasa yang bisa bermasalah |

---

## Refleksi

- `function f() {}` tidak butuh `;` — deklarasi, bukan statement bernilai.
- Test yang selalu lulus tidak menguji apa-apa.
- Nama test harus jujur — kalau bilang 6, nilainya harus 6.

---

## Pertanyaan

- Kapan TypeScript layak dipakai, kapan tidak?
