
# SKENARIO PENGUJIAN SIMADU API

## A. Pengujian Autentikasi

| No. | Skenario | Hasil yang Diharapkan | Status |
|---|---|---|---|
| 1 | Login menggunakan email dan password benar | HTTP 200 dan token JWT diberikan | Belum diuji |
| 2 | Login menggunakan password salah | HTTP 401 | Belum diuji |
| 3 | Mengakses endpoint tanpa token | HTTP 401 | Belum diuji |
| 4 | Mengakses endpoint dengan token tidak valid | HTTP 401 | Belum diuji |

## B. Pengujian Pengaduan Mahasiswa

| No. | Skenario | Hasil yang Diharapkan | Status |
|---|---|---|---|
| 5 | Mahasiswa membuat pengaduan valid | HTTP 201 | Belum diuji |
| 6 | Mahasiswa melihat pengaduan miliknya | HTTP 200 | Belum diuji |
| 7 | Mahasiswa melihat pengaduan milik orang lain | HTTP 403 | Belum diuji |
| 8 | Mahasiswa mencoba mengubah status pengaduan | HTTP 403 | Belum diuji |
| 9 | Mahasiswa mengirim data wajib yang kosong | HTTP 400 | Belum diuji |

## C. Pengujian Administrator

| No. | Skenario | Hasil yang Diharapkan | Status |
|---|---|---|---|
| 10 | Admin melihat seluruh pengaduan | HTTP 200 | Belum diuji |
| 11 | Admin mengubah status pengaduan | HTTP 200 | Belum diuji |

## D. Pengujian Data

| No. | Skenario | Hasil yang Diharapkan | Status |
|---|---|---|---|
| 12 | Mengakses pengaduan dengan ID yang tidak ditemukan | HTTP 404 | Belum diuji |

## Catatan

Pengujian dilakukan menggunakan Swagger UI atau Postman.

Status pengujian diperbarui setelah setiap skenario berhasil diuji.