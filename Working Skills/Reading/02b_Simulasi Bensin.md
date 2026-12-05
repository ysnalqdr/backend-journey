# Reading 02b — Simulasi Bensin (re-check)

**Level:** 2
**Materi:** variabel, `if`, `break`, `continue`, `for`, akumulasi
**Untuk:** re-check `reading-02`
**Dibuat:** 2026-12-05

---

## Cara pakai

1. Baca `reading_02b.js` **tanpa menjalankan**.
2. Jawab lima pertanyaan di bawah.
3. Baru ubah `sudahMenjawab` jadi `true`, lalu jalankan.
4. Bandingkan dugaanmu dengan kenyataan.

---

## Konteks

Tangki bensin berisi 12 liter. Setiap hari kebutuhan naik: hari 1 butuh 2 liter,
hari 2 butuh 3, dan seterusnya. Kalau bensin tidak cukup, yang terpakai hanya
sebisanya. Kode mencatat total yang terpakai dan kapan bensin habis.

---

## Lima pertanyaan

### 1. Apa yang masuk, apa yang berubah?

> Sebutkan tipe `bensinAwal`, `batasHemat`, dan `kebutuhan`.
> Mana yang berubah selama program jalan, mana yang tetap?

### 2. Apa yang keluar?

> Ada empat baris yang dicetak. Sebutkan isinya, dan **hari ke berapa** peringatan
> "bensin menipis" muncul.

### 3. Kalau `batasHemat` diubah dari 5 jadi 2, apa yang berubah?

> Sebutkan `bensin akhir`, `total terpakai`, `hari habis`, dan apa yang terjadi
> pada peringatan "bensin menipis".

### 4. Baris mana yang paling rapuh?

> Ada satu baris yang membuat program **berhenti memproses** sisa hari, dan satu baris
> lain yang membuat program **melewati** sisa proses di hari itu. Sebutkan keduanya,
> dan jelaskan bedanya menurut **posisinya** di kode.

### 5. Nama mana yang perlu diganti?

> Ada satu nama yang menjelaskan **jenis** tapi tidak menjelaskan **isi**-nya.
> Sebutkan, dan usulkan nama penggantinya.

---

## Setelah menjawab

1. Ubah `const sudahMenjawab = false;` jadi `true`
2. `node Working Skills/Reading/reading_02b.js`
3. Bandingkan dengan `Working Skills/Kunci/Reading 02b.md`

---

## Yang diuji

| Kemampuan                                        | Pertanyaan |
|--------------------------------------------------|------------|
| membaca tipe dan peran variabel                  | 1          |
| melacak akumulasi dan cetak bersyarat            | 2          |
| memprediksi dampak perubahan nilai               | 3          |
| membedakan `break` dan `continue` dari posisinya | 4          |
| menilai kualitas nama                            | 5          |

---

## Kenapa soal ini dibuat

Re-check `reading-02` sudah **9 hari lewat**. Aturan sistem: re-check memakai soal
**BERBEDA**, bukan soal awal.

Soal ini dibuat **sebelum** dipakai, dan di-commit — supaya bisa diverifikasi. Itu
pelajaran dari INSTAN ke-11 (5 Des): soal tidak boleh dikarang di tengah sesi.
