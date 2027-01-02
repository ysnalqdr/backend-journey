# 01 — Pengenalan ke Back-End

**Modul:** 1 · **Item:** 11 · **Selesai:** 2027-01-02
**Status:** 10 dari 11 — kuis belum

---

## Konsep

**2.1 Apa itu Back-End**

- Front-End: bagian yang **terlihat** dan dipakai langsung pengguna
- Back-End: bagian yang **tidak terlihat** — menyimpan, mengolah, menransaksikan data
- Analogi kedai kopi: interior, kasir, pelayan = front-end; dapur, mesin kopi,
  laporan keuangan = back-end
- Front-End fokus: performa, aksesibilitas, tampilan
- Back-End fokus: business logic, database, keamanan data, kestabilan server

**2.2 Server**

- Server = **sistem** yang menyediakan data, layanan, atau program ke komputer lain
- **Bukan perangkat keras** — "server" menunjuk ke sistemnya, bukan komputernya
- Perantara: front-end tidak boleh akses database langsung
- Tipe: file server, application server, DNS server, web server, database server
- DNS server: nama domain → IP address

**2.3 Web Server dan Web Service**

- Web server: server yang menjalankan program dan bisa diakses lewat internet/intranet
- Web service: program yang dijalankan di web server untuk memenuhi kebutuhan bisnis
- Analogi: SOP kedai kopi — beda bisnis, beda SOP
- Web service berjalan **di dalam** web server

**2.4 Komunikasi Client-Server**

- HTTP/HTTPS: pola **request-response** — server tidak mengirim apa pun tanpa diminta
- Request: **request line** (method, path, versi HTTP), **header**, **body** (opsional)
- Response: **status line** (versi, status code, reason phrase), **header**, **body**
- Status code diawali 1, 2, atau 3 → berhasil; selain itu gagal

**2.5 Latihan — HTTP Request dengan cURL**

- `curl -X GET <url> -i` — ambil data
- `-X POST` — kirim data
- `-H "Content-Type: application/json"` — header
- `-d '{...}'` — body
- `-i` — tampilkan header response
- 200 OK · 201 Created · 404 Not Found

**2.6 REST Web Service**

- REST = REpresentational State Transfer — gaya arsitektur web service
- RESTful API = web service yang menerapkan REST
- Sifat kunci: **Client-Server**, **Stateless**, **Cacheable**, **Layered**
- Stateless: **tidak ada session** — state disimpan di client
- Empat hal yang harus diperhatikan: format, HTTP verbs, response code, URL design

**2.7 Format Request dan Response**

- JSON — JavaScript Object Notation — format terpopuler, mengalahkan XML
- Key JSON **selalu** pakai kutip dua
- Value: string, number, boolean, object, array
- `Content-Type: application/json` — penanda format

**2.8 HTTP Verbs dan Response Code**

- GET ambil · POST kirim baru · PUT perbarui · DELETE hapus
- 200 OK · 201 Created · 400 Bad Request · 401 Unauthorized
- 403 Forbidden · 404 Not Found · 500 Internal Server Error · 503 Service Unavailable

**2.9 URL Design**

- **Kata benda**, bukan kata kerja — `GET /articles`, bukan `/getArticles`
- **Kata jamak** untuk collection — `/articles`
- **Path parameter** untuk satu data — `/articles/:id`
- **Endpoint berantai** untuk relasi — `/articles/:id/comments`

**2.10 Rangkuman**

**2.11 Kuis** — belum dikerjakan

---

## Istilah

| Istilah        | Arti singkat                                      |
|----------------|---------------------------------------------------|
| Front-End      | bagian yang terlihat pengguna                     |
| Back-End       | bagian yang tak terlihat — data, logika, keamanan |
| Server         | sistem yang melayani permintaan                   |
| Web server     | server yang menjalankan program                   |
| Web service    | program di dalam web server                       |
| HTTP           | protokol request-response                         |
| Request line   | method + path + versi                             |
| Status code    | 3 digit — berhasil atau gagal                     |
| REST           | gaya arsitektur web service                       |
| Stateless      | tidak menyimpan state client                      |
| JSON           | format data key-value                             |
| Endpoint       | alamat path API                                   |
| Path parameter | bagian URL yang berisi nilai                      |
| cURL           | alat HTTP lewat terminal                          |

---

## Refleksi

- **Server bukan komputer** — itu sistem. Bedanya penting: satu komputer bisa menjalankan
  banyak server.
- **Front-End tidak boleh akses database langsung** — harus lewat server.
- **Stateless** — REST tidak menyimpan session. Setiap request harus membawa
  informasinya sendiri.
- **Status code diawali 1, 2, 3 → berhasil.** Angka pertama yang menentukan.
- **URL pakai kata benda** — aksinya sudah ditentukan HTTP verb.
- **201 Created** untuk POST yang berhasil — bukan 200.
- **403 vs 401** — 401 belum login, 403 sudah login tapi tidak berhak.

---

## Pertanyaan

- Kenapa REST harus stateless — apa yang hilang kalau tidak?
- Kapan 403 lebih tepat daripada 401?
- Kenapa `PUT` bukan `PATCH` — apa bedanya?
- Apa bedanya web server dan application server?

---

## Kaitan ke Journey

| Modul | Topik Journey                              |
|-------|--------------------------------------------|
| 1     | `09_Express Api` — HTTP, request, response |
| 2     | `Nodejs Basics`                            |
| 3     | `09_Express Api`                           |
| 4     | `09_Express Api`                           |
| 5     | `14_Testing`                               |
