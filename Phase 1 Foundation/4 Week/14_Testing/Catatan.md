# Testing

**Status:** belum
**Mulai:** -
**Selesai:** -

## Goal

Memastikan kode **berperilaku seperti yang dijanjikan** — tanpa menjalankannya
dengan mata. Test ditulis sekali, dijalankan berkali-kali, dan menjadi jaring
pengaman saat kode berubah.

## Topics

- [ ] Konsep 1 — kenapa test: kode yang berubah tanpa test = perubahan buta
- [ ] Konsep 2 — unit test: menguji satu fungsi, satu perilaku
- [ ] Konsep 3 — `node:test` — `test()`, `describe()`, `it()`
- [ ] Konsep 4 — `node:assert` — `equal`, `deepEqual`, `throws`
- [ ] Konsep 5 — pola AAA: Arrange, Action, Assert
- [ ] Konsep 6 — skenario positif dan negatif (edge case)
- [ ] Konsep 7 — test untuk kode async: `await`, `rejects`
- [ ] Konsep 8 — test yang baik: satu perilaku, nama jelas, tidak rapuh
- [ ] Konsep 9 — **test dulu, kode kemudian** (TDD)
- [ ] Konsep 10 — integration test: menguji API, bukan hanya fungsi
- [ ] Konsep 11 — coverage: apa yang diukur, apa yang tidak

## Kenapa topik ini ada

Dari riset lowongan 2026-12-22: **unit testing disebut hampir semua lowongan**
backend, dari junior ke senior. Journey belum punya topiknya.

Di Phase 2 nanti: **JUnit + Mockito** (Java). Topik ini adalah dasar yang sama
dalam JavaScript — konsepnya pindah, sintaksnya beda.

| Di sini (JS)      | Di Phase 2 (Java)        |
|-------------------|--------------------------|
| `node:test`       | JUnit 5                  |
| `node:assert`     | AssertJ / `assertEquals` |
| `describe` / `it` | `@Nested` / `@Test`      |
| mock manual       | Mockito                  |

## Yang tidak boleh terjadi

| Larangan                             | Kenapa                                             |
|--------------------------------------|----------------------------------------------------|
| Menulis test yang selalu lulus       | test yang tidak bisa gagal = tidak menguji apa pun |
| Mengubah kode agar test lulus        | itu bukan test — itu menyembunyikan bug            |
| Menguji implementasi, bukan perilaku | test jadi rapuh saat kode dirapikan                |
| Test tanpa nama yang jelas           | nama test adalah dokumentasi perilaku              |

## Utang

- Belum ada konsep yang lulus
- Menunggu giliran setelah topik 13
