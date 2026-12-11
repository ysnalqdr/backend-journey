# Closure

**Materi:** `02_Function Scope`, konsep 6
**Ditulis:** 2026-12-11
**Sumber:** penjelasan learner 2026-12-09 sampai 2026-12-11

---

## Satu kalimat

Closure adalah fungsi dalam yang menyebut variabel dari fungsi luar.

---

## Satu contoh

```javascript
function luar() {
    const isi = 21;
    return function dalam() {
        console.log(isi);
    };
}

const simpan = luar();
simpan();
```

---

## Satu tabel

| Langkah                            | Yang terjadi                                      |
|------------------------------------|---------------------------------------------------|
| `function luar() { ... }`          | fungsi `luar` dibuat, belum jalan                 |
| `const isi = 21;`                  | lemari `isi` dibuat di dalam `luar`, isi `21`     |
| `return function dalam() { ... };` | fungsi `dalam` dikembalikan, **belum dijalankan** |
| `const simpan = luar();`           | `luar()` jalan, mengembalikan `dalam`             |
| `simpan();`                        | menjalankan `dalam` → mencetak `21`               |

**Perhatikan:** `simpan` bukan fungsi `luar`. `simpan` adalah fungsi `dalam`
yang **dikembalikan** oleh `luar`.

---

## Kenapa tidak bertentangan dengan konsep 4

Konsep 4 mengajarkan: variabel di dalam fungsi **hilang** saat fungsi selesai.

Itu tetap benar. Yang ditambahkan closure:

> Variabel hilang **kalau tidak ada lagi yang memegangnya**.

`isi` dipegang oleh `dalam`. Selama `dalam` masih ada — dan `dalam` disimpan di
`simpan` — `isi` tetap hidup.

|          |                                               |
|----------|-----------------------------------------------|
| Konsep 4 | variabel hilang kalau tidak ada yang memegang |
| Closure  | fungsi dalam memegang — jadi bertahan         |

---

## Dua hal yang sering salah

### 1. `return` tidak wajib

```javascript
function luar() {
    const isi = 21;
    function dalam() {
        console.log(isi);
    }
    dalam();
}
luar();
```

Ini **juga closure** — `dalam` menyebut `isi`. Tidak ada `return`.

`return` hanya salah satu cara memakainya, supaya fungsinya bisa dipanggil dari luar.

### 2. Fungsi dalam tanpa memakai variabel luar bukan closure

```javascript
function luar() {
    let rahasia = 42;
    function dalam() {
        console.log("halo");
    }
    dalam();
}
```

Ini **fungsi bersarang** (*nested function*), bukan closure.

|                  | Menyebut variabel luar | Disebut         |
|------------------|------------------------|-----------------|
| Fungsi bersarang | tidak                  | nested function |
| Closure          | ya                     | closure         |

---

## Kenapa versi "dipanggil di dalam" tidak membuktikan apa pun

```javascript
function luar() {
    const isi = 21;
    function dalam() {
        console.log(isi);
    }
    dalam();
}
```

Saat `dalam()` dipanggil, `luar()` **belum selesai**. Jadi `isi` memang masih ada —
tidak ada yang dibuktikan.

Yang membuktikan adalah versi `return`: `dalam()` baru jalan **setelah** `luar()`
selesai, dan `isi` masih bisa dicetak.

---

## Nama simbol yang dipakai

| Simbol                   | Nama                       | Fungsi                              |
|--------------------------|----------------------------|-------------------------------------|
| `function`               | kata kunci fungsi          | membuat fungsi                      |
| `return function () { }` | fungsi tanpa nama          | mengembalikan fungsi sebagai nilai  |
| `console.log`            | fungsi cetak               | menampilkan nilai ke terminal       |
| `const`                  | kata kunci deklarasi tetap | menyimpan nilai, tidak bisa diganti |

---

## Satu kalimat untuk dibawa

> Fungsi mengingat **lokasi** variabel, bukan nilainya — dan lokasi itu tetap
> hidup selama fungsinya masih ada.
