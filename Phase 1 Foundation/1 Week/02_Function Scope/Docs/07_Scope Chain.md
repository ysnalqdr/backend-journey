# Scope Chain

**Materi:** `02_Function Scope`, konsep 7
**Ditulis:** 2026-12-28
**Sumber:** penjelasan learner 2026-12-28

---

## Satu kalimat

Kalau JavaScript tidak menemukan variabel di tempat dia berada, dia mencarinya ke luar —
satu tingkat demi satu tingkat — sampai ketemu atau kehabisan tempat.

---

## Satu contoh

```javascript
const warna = "merah";          // global

function luar() {
    const ukuran = "besar";

    function dalam() {
        console.log(warna);
        console.log(ukuran);
    }

    dalam();
}

luar();
```

---

## Satu tabel

| Langkah | Tempat diperiksa | Ketemu?            |
|---------|------------------|--------------------|
| 1       | scope `dalam`    | tidak              |
| 2       | scope `luar`     | tidak              |
| 3       | **global**       | **ya → `"merah"`** |

**Untuk `ukuran`:**

| Langkah | Tempat diperiksa | Ketemu?            |
|---------|------------------|--------------------|
| 1       | scope `dalam`    | tidak              |
| 2       | scope `luar`     | **ya → `"besar"`** |

**Berhenti di tempat pertama yang ada.** Tidak lanjut ke global kalau sudah ketemu di luar.

---

## Analogi

**Mencari kunci.**

| Langkah | Tempat      |
|---------|-------------|
| 1       | saku — ada? |
| 2       | tas — ada?  |
| 3       | meja — ada? |

Berhenti di tempat pertama yang ada.

---

## Yang sering salah

| #   | Salah                               | Benar                              |
|-----|-------------------------------------|------------------------------------|
| 1   | Memeriksa **semua** scope sekaligus | **berurutan** — dari dalam ke luar |
| 2   | Tidak ketemu → `undefined`          | **`ReferenceError`**               |
| 3   | Scope chain = closure               | **beda** — chain: cara mencari     |

---

## Nama simbol

| Simbol         | Nama          | Fungsi                                |
|----------------|---------------|---------------------------------------|
| `global scope` | scope terluar | bisa dibaca dari mana saja            |
| `scope chain`  | rantai scope  | urutan tempat yang dicari             |
| `lexical`      | lexical scope | rantai ditentukan tempat kode ditulis |

---

## Satu kalimat untuk dibawa

> Variabel dicari dari **yang terdekat dulu** — berhenti di tempat pertama
> yang menemukannya.
