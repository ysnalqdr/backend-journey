# Re-check Review 01 — Hitung Total Belanja

**Tanggal:** 2027-01-01
**Level:** 1
**Blok Working Skills:** `review-01` — re-check
**Jeda:** 23 hari (jatuh tempo 2026-12-09)

---

## Aturan

1. Baca `review_01b.js`. **Jangan jalankan.**
2. Periksa berurutan: Design → Functionality → Complexity → Tests → Naming → Style.
3. Setiap temuan diberi label `[blocking]` atau `[nit]`, **beserta alasan**.
4. Baru ubah `sudahReview` jadi `true` dan jalankan.

---

## Kode

```javascript
const hargaBarang = 75000;
const jumlahBarang = 3;
const kodeKupon = "GRATISONGKIR";
const isPelangganSetia = true;

let diskon = 0;

if (kodeKupon === "GRATISONGKIR") {
    diskon = 20;
}

if (isPelangganSetia) {
    diskon = 10;
}

const potongan = hargaBarang * jumlahBarang * diskon / 100;
const total = hargaBarang * jumlahBarang - potongan;

console.log("total", total);
```

Kode ini **sudah berjalan di produksi**. Tidak ada laporan bug.

---

## Ada 4 masalah

| #   | Lapisan       | Pertanyaan                                                        |
|-----|---------------|-------------------------------------------------------------------|
| 1   | Functionality | Apa yang salah kalau kupon dan pelanggan setia dua-duanya aktif?  |
| 2   | Functionality | Apa yang terjadi kalau kupon berisi kode lain, misal `"HEMAT10"`? |
| 3   | Functionality | Apa yang terjadi kalau `diskon` berisi 150?                       |
| 4   | Naming        | Nama mana yang menjelaskan **jenis** tapi tidak **isi**-nya?      |

---

## Komentarku

> Tulis di sini.

---

## Setelah selesai

1. Ubah `const sudahReview = false;` → `true`
2. `node review_01b.js`
3. Bandingkan dengan `Working Skills/Kunci/Review 01b.md`
