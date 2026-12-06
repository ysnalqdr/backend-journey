# Komentar Scope — 08

**Level:** EXPLAIN
**Sumber:** `Exercises/19_Function Scope.js` level EXPLAIN
**Dikerjakan:** -

---

## Kode yang harus dikomentari

```javascript
let saldo = 1000;

function tarik(jumlah) {
    saldo = saldo - jumlah;
    return saldo;
}

console.log(tarik(200));
console.log(saldo);
```

---

## Tugas

Tulis komentar review. **Maksimal 3 kalimat.**

Komentarmu wajib menyebut tiga hal:

| #   | Yang wajib disebut |
|-----|--------------------|
| 1   | Apa yang terjadi   |
| 2   | Kenapa berbahaya   |
| 3   | Cara memperbaiki   |

**Dinilai:** apakah orang lain bisa memperbaiki kode ini **hanya** dari komentarmu.

---

## Jawaban

-

---

## Penilaian

-

---

## Kenapa soal ini ada

Fungsi `tarik` **mengubah** `saldo` di luar dirinya. Itu namanya **side effect**.

Di backend, ini sumber bug terbesar: satu fungsi mengubah data yang dipakai
fungsi lain, dan tidak ada yang tahu kapan berubah.
