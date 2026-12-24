# 07 — Modularisasi Harmonis

**Modul:** 7 · **Item:** 10 · **Selesai:** 18 Des 2026

---

## Konsep

- Mengenal modularisasi
- `import`
- `export`: named dan default
- Menggunakan module
- Modularisasi ESM di Node.js
- Modularisasi ESM di browser
- Rangkuman dan kuis

---

## Istilah

| Istilah         | Arti singkat                 |
|-----------------|------------------------------|
| Module          | berkas terpisah berisi kode  |
| Named export    | `export { nama }`            |
| Default export  | `export default`             |
| ESM             | ECMAScript Module            |
| `.mjs`          | ekstensi berkas ESM          |
| `type="module"` | atribut `<script>` untuk ESM |

---

## Refleksi

- `import { x }` untuk named export; `import x` untuk default export.
- Node.js butuh `"type": "module"` di `package.json` atau ekstensi `.mjs`.

---

## Pertanyaan

- Kenapa ESM butuh konfigurasi di Node.js, tapi tidak di browser?
