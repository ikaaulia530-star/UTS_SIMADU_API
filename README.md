
# SIMADU API

## Sistem Layanan Informasi dan Pengaduan Mahasiswa

### 1. Deskripsi Proyek

SIMADU API merupakan layanan Web Service berbasis REST API yang digunakan untuk mengelola pengaduan mahasiswa. Sistem ini menyediakan fitur autentikasi pengguna, pengajuan pengaduan, pengelolaan data pengaduan, serta pembaruan status pengaduan oleh administrator.

### 2. Teknologi yang Digunakan

- Node.js
- Express.js 5
- JSON
- JWT (JSON Web Token)
- BcryptJS
- Swagger UI
- OpenAPI 3.0

### 3. Struktur Pengguna

Sistem memiliki dua jenis pengguna:

- Mahasiswa: melakukan login, membuat pengaduan, melihat pengaduan miliknya, serta mengubah atau menghapus pengaduan yang masih berstatus diajukan.
- Admin: melihat seluruh pengaduan dan memperbarui status pengaduan.

### 4. Instalasi

Pastikan Node.js dan npm sudah terpasang.

Jalankan perintah berikut pada terminal:

```bash
npm install
```

Salin file `.env.example` menjadi `.env`, kemudian sesuaikan konfigurasi rahasia JWT.

### 5. Menjalankan Server

Gunakan perintah:

```bash
npm start
```

Server berjalan pada:

```text
http://localhost:3000
```

### 6. Dokumentasi API

Dokumentasi Swagger dapat diakses melalui:

```text
http://localhost:3000/api-docs
```

### 7. Daftar Endpoint

| Metode | Endpoint | Keterangan |
|---|---|---|
| POST | /api/auth/login | Login pengguna |
| GET | /api/pengaduan | Menampilkan daftar pengaduan |
| GET | /api/pengaduan/:id | Menampilkan detail pengaduan |
| POST | /api/pengaduan | Membuat pengaduan |
| PUT | /api/pengaduan/:id | Memperbarui pengaduan |
| PATCH | /api/pengaduan/:id/status | Memperbarui status |
| DELETE | /api/pengaduan/:id | Menghapus pengaduan |

### 8. Akun Pengujian

**Mahasiswa 1**
- Email: mahasiswa1@simadu.ac.id
- Password: Mhs12345!

**Mahasiswa 2**
- Email: mahasiswa2@simadu.ac.id
- Password: Mhs12345!

**Administrator**
- Email: admin@simadu.ac.id
- Password: Admin12345!

### 9. Keamanan API

- Password pengguna disimpan dalam bentuk hash menggunakan BcryptJS.
- Autentikasi menggunakan JWT.
- Token memiliki masa berlaku sesuai konfigurasi.
- Endpoint pengaduan dilindungi oleh middleware autentikasi.
- Hak akses dibedakan berdasarkan peran pengguna.
- Mahasiswa hanya dapat mengelola pengaduan miliknya sesuai aturan status.

### 10. Pengujian

Skenario pengujian API terdapat pada folder:

```text
tests/skenario-pengujian.md
```

Pengujian dilakukan menggunakan Swagger UI atau Postman.

### 11. Penyimpanan Data

Data pengguna dan pengaduan pada versi ini disimpan sementara menggunakan array di dalam memori aplikasi. Data akan kembali ke kondisi awal ketika server dijalankan ulang.

### 12. Penutup

SIMADU API dibuat sebagai implementasi Web Service berbasis REST API untuk mendukung pengelolaan pengaduan mahasiswa dengan autentikasi, pembatasan hak akses, validasi data, dan dokumentasi API.