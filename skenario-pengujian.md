# SKENARIO PENGUJIAN SIMADU API

Penomoran mengikuti Soal 4 UTS. Pengujian dilakukan menggunakan Swagger UI. Bukti screenshot ada di laporan UTS.

| No. | Skenario | Diharapkan | Hasil Aktual | Status | Bukti |
|---|---|---|---|---|---|
| 1 | Login dengan kredensial benar | 200, token | 200, token | Sesuai | Gambar 17 |
| 2 | Login dengan password salah | 401 | 401 | Sesuai | Gambar 19 |
| 3 | Akses endpoint tanpa token | 401 | 401 | Sesuai | Gambar 20 |
| 4 | Akses dengan token tidak valid | 401 | 401 | Sesuai | Gambar 21 |
| 5 | Mahasiswa membuat pengaduan valid | 201 | 201 | Sesuai | Gambar 22 |
| 6 | Mahasiswa membaca pengaduan sendiri | 200 | 200 | Sesuai | Gambar 23 |
| 7 | Mahasiswa membaca pengaduan orang lain | 403 | 403 | Sesuai | Gambar 24 |
| 8 | Mahasiswa mengubah status pengaduan | 403 | 403 | Sesuai | Gambar 25 |
| 9 | Admin melihat seluruh pengaduan | 200 | 200 | Sesuai | Gambar 26 |
| 10 | Admin memperbarui status pengaduan | 200 | 200 | Sesuai | Gambar 27 |
| 11 | Membuat pengaduan dengan field wajib kosong | 400 | 400 | Sesuai | Gambar 28 |
| 12 | Mengakses ID yang tidak ditemukan | 404 | 404 | Sesuai | Gambar 29 |

## Pengujian Tambahan

| Skenario | Hasil Aktual | Bukti |
|---|---|---|
| Field yang tidak diizinkan pada POST pengaduan | 400 | Gambar 31 |
| Admin membuat pengaduan | 403 | Gambar 32 |
| Format JSON salah saat login | 400 | Gambar 36 |
| Pemilik menghapus pengaduan berstatus diproses | 403 | Gambar 37b |
| Admin mengubah pengaduan | 403 | Gambar 37c |
| Admin menghapus pengaduan | 403 | Gambar 37d |
