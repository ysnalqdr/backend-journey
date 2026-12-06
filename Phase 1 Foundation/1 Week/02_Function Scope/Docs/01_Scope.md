# 01 — Scope Itu Apa

**Konsep 1.** Diajarkan 2026-12-03.

---

## Satu kalimat

Variabel hanya hidup di dalam **kurung kurawal** tempat dia dibuat.

---

## Contoh

```javascript
let total = 100;

{
    let total = 50;
    console.log(total);    // 50
}

console.log(total);        // 100
```

**Dua variabel berbeda, satu nama.** Yang di dalam blok hilang begitu blok selesai.

---

## Analogi

Bayangkan dua lemari dengan label sama, "total".

| Lemari     | Isi | Siapa yang bisa buka                   |
|------------|-----|----------------------------------------|
| luar       | 100 | semua kode di file itu                 |
| dalam blok | 50  | hanya kode di dalam kurung kurawal itu |

Begitu keluar dari blok, **lemarinya hilang** — bukan isinya yang dikosongkan,
tapi lemarinya sendiri tidak ada lagi.

---

## Yang sering salah

| Salah                              | Benar                  |
|------------------------------------|------------------------|
| `let` di dalam mengubah nilai luar | membuat variabel baru  |
| nilainya kembali ke 100            | nilainya tidak berubah |

---

## Kunci

```javascript
let total = 100;
{
    let total = 50;
}
// total = 100
```

Tanpa `let`:

```javascript
let skor = 10;
{
    skor = 99;    // tidak ada let: memakai lemari luar
}
// skor = 99
```
