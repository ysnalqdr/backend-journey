# 04 — Variabel Dalam Tidak Bisa Dibaca dari Luar

**Konsep 4.** Diajarkan 2026-12-04. Hasil: 14 dari 14 benar.

---

## Satu kalimat

Variabel yang dibuat di dalam fungsi **hilang** begitu fungsi selesai.

---

## Contoh

```javascript
function hitung() {
    const rahasia = 42;
    return rahasia;
}

console.log(hitung());      // 42
console.log(rahasia);       // ReferenceError
```

---

## Tiga jenis deklarasi, satu aturan

```javascript
function tes() {
    var a = 1;
    let b = 2;
    const c = 3;
}
tes();

console.log(a);    // ReferenceError
console.log(b);    // ReferenceError
console.log(c);    // ReferenceError
```

**Semua terkurung.** Untuk `var`, batasnya **fungsi** (bukan blok).
Untuk `let` dan `const`, batasnya **blok**.

---

## Parameter juga variabel lokal

```javascript
function kali(angka) {
    return angka * 2;
}

kali(5);
console.log(angka);    // ReferenceError
```

`angka` hanya hidup selama fungsi berjalan.

---

## Setiap fungsi punya ruang sendiri

```javascript
function satu() {
    let total = 100;
    return total;
}

function dua() {
    let total = 200;
    return total;
}

console.log(satu());    // 100
console.log(dua());     // 200
```

**Dua fungsi boleh punya nama variabel yang sama.** Ruangnya berbeda.

---

## Kenapa ini bagus

Karena fungsi bisa dipakai tanpa khawatir merusak data di tempat lain.

Kalau semua variabel bisa dibaca dari mana saja, satu salah ketik di satu tempat
bisa merusak seluruh program — dan kamu tidak akan tahu di mana.
