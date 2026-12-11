# FORMAT_LATIHAN.md

Bentuk baku file latihan. Dua jenis file, dua bentuk, satu cara memeriksa.

Sumber: 2026-12-07, tiga kali bentuk file salah dalam satu sesi — blok `{ }` tidak
seragam, nama variabel bentrok, soal error dikomentari sampai file berhenti.

---

## Dua jenis file

| Jenis | Nama                | Habis | Tanda wajib        |
|-------|---------------------|-------|--------------------|
| Nilai | `NN_Topic.js`       | ya    | tidak perlu        |
| Error | `NN_Topic Error.js` | tidak | `// SENGAJA-ERROR` |

**Kenapa dipisah:** `node` berhenti di error pertama. Satu file hanya bisa memuat satu
error. Kalau soal error dicampur ke file nilai, semua soal setelahnya tidak pernah jalan.

---

## Cara memeriksa

```bash
node "19_Function Scope.js"
echo "exit: $?"
```

| `exit` | Tanda              | Status         |
|--------|--------------------|----------------|
| `0`    | —                  | valid          |
| `1`    | tidak ada          | **rusak**      |
| `1`    | `// SENGAJA-ERROR` | valid, sengaja |

Satu angka, tidak perlu tafsir.

---

## File nilai

### Urutan

```
//!BELAJAR KONSEP 1: <judul>

// Konsep soal 1 <deskripsi>
    <kode>
    console.log(<hasil>);

// Konsep soal 2 <deskripsi>
    <kode>
    console.log(<hasil>);

//!BELAJAR KONSEP 2: <judul>

// Konsep soal 1 <deskripsi>
    <kode>
    console.log(<hasil>);

... sampai konsep terakhir ...

//!GERBANG: EASY
//!GERBANG: MEDIUM
//!GERBANG: HARD
//!GERBANG: WRITE
//!GERBANG: VERIFY
//!GERBANG: EXPLAIN
```

### Aturan

| #   | Aturan                           | Alasan                         |
|-----|----------------------------------|--------------------------------|
| 1   | `//!BELAJAR KONSEP N: <judul>`   | memisah bagian                 |
| 2   | Deskripsi satu baris tiap soal   | ringkas                        |
| 3   | Kode indentasi **4 spasi**       | beda dari komentar             |
| 4   | Tiap soal diakhiri `console.log` | jawaban terlihat               |
| 5   | **Tanpa** `{ }` pembungkus       | dibaca berurutan               |
| 6   | Nama variabel berakhiran         | `let` tidak bisa dua kali      |
| 7   | Variabel hilang diuji `typeof`   | tidak menghentikan program     |
| 8   | Pertanyaan minta **nilai**       | README 43                      |
| 9   | **Tanpa** kode dikomentari       | kode mati tak bisa dibedakan   |
| 10  | **Tanpa** `try/catch`            | menahan error = menyembunyikan |
| 11  | Enam gerbang di akhir            | EASY sampai EXPLAIN            |
| 12  | Harus `exit 0`                   | soal setelahnya harus jalan    |

### Contoh

```javascript
//!BELAJAR KONSEP 1: scope itu apa

// Konsep soal 1 ada dua variabel bernama nilai1. Yang di luar blok berisi apa?
    let nilai1 = 7;
    {
        let nilai1 = 3;
    }
    console.log(nilai1);

// Konsep soal 3 blok berisi let, lalu dibaca di luar. Apa yang tercetak?
    {
        let nilai3 = 3;
    }
    console.log(typeof nilai3);
```

Keluaran: `7` lalu `undefined`. File lanjut sampai habis.

---

## File error

### Urutan

```
// SENGAJA-ERROR
// <pesan error yang akan muncul>

//!BELAJAR KONSEP 1: <apa yang disiapkan>

<kode persiapan>

//!BELAJAR KONSEP 2: baris ini yang error

<baris yang error>

//!BELAJAR KONSEP 3: kode setelah error tidak jalan

<kode yang tidak akan jalan>
```

### Aturan

| #   | Aturan                            | Alasan                         |
|-----|-----------------------------------|--------------------------------|
| 1   | Baris 1: `// SENGAJA-ERROR`       | pembeda dari file rusak        |
| 2   | Baris 2: pesan error-nya          | pembaca tahu yang dicari       |
| 3   | **Satu** error per file           | error kedua tak tercapai       |
| 4   | Kode setelah error ditulis        | menunjukkan yang tidak jalan   |
| 5   | Baca **langsung**, bukan `typeof` | supaya error terlihat          |
| 6   | Harus `exit 1`                    | kalau `exit 0`, tandanya salah |

### Contoh

```javascript
// SENGAJA-ERROR
// ReferenceError: varFungsi is not defined

//!BELAJAR KONSEP 1: variabel di dalam fungsi hilang setelah fungsi selesai

function tesVar() {
    var varFungsi = 5;
}

tesVar();

//!BELAJAR KONSEP 2: baris ini yang error

console.log(varFungsi);
```

---

## Dua perilaku untuk variabel yang sama

Materi yang sering terlewat:

| Cara baca                | Hasil            | Ada di     |
|--------------------------|------------------|------------|
| `typeof varFungsi`       | `"undefined"`    | file nilai |
| `console.log(varFungsi)` | `ReferenceError` | file error |

`typeof` aman untuk nama yang tidak ada. Baca langsung menghentikan program.

---

## Yang tidak boleh

| Larangan                                   | Kenapa                              |
|--------------------------------------------|-------------------------------------|
| Dua error dalam satu file                  | error kedua tak tercapai            |
| Kode dikomentari ganti file error          | kode mati tak bisa dibedakan        |
| `try/catch` menahan error                  | menyembunyikan bug, bukan mengatasi |
| Nama variabel sama tanpa akhiran           | `SyntaxError`                       |
| `{ }` di satu konsep, tidak di konsep lain | bentuk tak seragam                  |

---

## Kelompok artefak untuk commit

Satu commit = satu **kelompok**, bukan satu file. Diputuskan 2026-12-11.

| Kelompok           | Isi                                                        | Commit |
|--------------------|------------------------------------------------------------|--------|
| Kode latihan       | satu file latihan                                          | 1      |
| Catatan sesi       | `Catatan.md`, `TRAIN_LOG.md`, `PROGRESS.md`, `status.json` | 1      |
| Experiment         | `Experiment/*.js`                                          | 1      |
| Sistem (kalau ada) | `ATURAN.md`, `check_system.js`, `working_skills.js`        | 1      |

**Wajar 3 commit per sesi belajar. Tidak dipaksa.**

Kalau satu kelompok tidak berubah, commit itu dilewati.

**Kenapa bukan 1 commit untuk semua:** kalau digabung, revert catatan ikut membatalkan
kode latihan. Riwayat jadi tidak bisa dipakai untuk kembali ke satu bagian saja.

**Kenapa bukan 1 commit per file:** `Catatan.md` dan `TRAIN_LOG.md` mencatat hal yang
sama. Memisahnya jadi dua commit tanpa guna.

**Sebelum melapor selesai:** jalankan `git status`, cocokkan jumlah file dengan jumlah
commit yang direncanakan. Jangan melapor sebelum memeriksa.
