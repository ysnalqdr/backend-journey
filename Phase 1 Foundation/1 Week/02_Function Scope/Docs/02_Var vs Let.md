# 02 — var vs let

**Konsep 2.** Diajarkan 2026-12-03, lulus 2026-12-04.

---

## Satu kalimat

`var` tidak peduli kurung kurawal. `let` peduli.

---

## Bukti

```javascript
{
    var a = 5;
    let b = 7;
}

console.log(a);    // 5
console.log(b);    // ReferenceError
```

Output asli dari `Experiment/4.js`:

```
5
ReferenceError: b is not defined
```

---

## Analogi: pagar ruangan

|       | Pagar                                          |
|-------|------------------------------------------------|
| `let` | pagar **rapat** — variabel tidak bisa keluar   |
| `var` | pagar **bolong** — variabel lolos ke luar blok |

---

## Tapi var juga terkurung di FUNGSI

Ini yang sering disalahpahami:

```javascript
function tes() {
    var a = 1;
    let b = 2;
}
tes();

console.log(a);    // ReferenceError
console.log(b);    // ReferenceError
```

**Dua-duanya terkurung.** Batas `var` adalah **fungsi**, bukan blok.

| Deklarasi | Batasnya   |
|-----------|------------|
| `let`     | blok `{ }` |
| `const`   | blok `{ }` |
| `var`     | **fungsi** |

---

## var bisa dideklarasikan dua kali

```javascript
var nama = "A";
var nama = "B";    // tidak error
console.log(nama); // "B"
```

```javascript
let umur = 10;
let umur = 20;     // SyntaxError
```

---

## Hoisting

```javascript
console.log(x);    // undefined
var x = 10;
```

```javascript
console.log(y);    // ReferenceError
let y = 10;
```

`var` memberi `undefined`. `let` **menghentikan** program.

---

## Aturan kerja

| Kapan               | Pakai            |
|---------------------|------------------|
| Nilai tidak berubah | `const`          |
| Nilai berubah       | `let`            |
| Selamanya           | **jangan `var`** |

`var` dibuat 1995 dalam 10 hari untuk hal kecil. Permisifnya **cacat desain**,
bukan fitur.

**Cara memutuskan:** tanya *"apakah variabel ini akan diisi ulang?"*
