# 10 — Asynchronous Process

**Modul:** 10 · **Item:** 12 · **Selesai:** 20 Des 2026

---

## Konsep

- Apa itu asynchronous process
- Simulasi asynchronous: `setTimeout`
- Penanganan dengan callback
- Penanganan error dengan callback
- Apa itu Promise: pending, fulfilled, rejected
- Penanganan dengan Promise: `then`
- Chaining dan `catch`
- Async-await
- Error handling dengan `try/catch` di async
- Concurrency: `Promise.all`, `Promise.allSettled`
- Rangkuman dan kuis

---

## Istilah

| Istilah              | Arti singkat                           |
|----------------------|----------------------------------------|
| Asynchronous         | tidak ditunggu — tugas lain jalan dulu |
| Blocking             | proses yang menahan tugas berikutnya   |
| Callback             | fungsi yang dijadikan argumen          |
| Callback hell        | callback bersarang dalam               |
| Promise              | objek penentu berhasil/gagal           |
| Pending              | kondisi awal                           |
| Fulfilled            | berhasil — `resolve`                   |
| Rejected             | gagal — `reject`                       |
| `then`               | menangani hasil Promise                |
| `catch`              | menangani error Promise                |
| `await`              | menunggu Promise selesai               |
| `Promise.all`        | semua harus berhasil                   |
| `Promise.allSettled` | semua hasil dikembalikan               |

---

## Refleksi

- `then` berikutnya tidak jalan kalau tidak ada `return` Promise.
- `Promise.all` gagal satu = gagal semua; `allSettled` tidak.

---

## Pertanyaan

- Kapan `Promise.all` lebih tepat daripada `allSettled`?
