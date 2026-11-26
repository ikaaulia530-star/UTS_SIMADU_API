
const express = require('express');

const swaggerUi = require('swagger-ui-express');
const openapiDocument = require('./docs/openapi.json');

const app = express();

// Mengimpor seluruh route API
const authRoutes = require('./src/routes/auth.routes.cjs');
const complaintRoutes = require('./src/routes/complaint.routes.cjs');

// Middleware untuk membaca request JSON
app.use(express.json());

// Dokumentasi API menggunakan Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

// Endpoint utama
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'SIMADU API berhasil dijalankan',
        application: 'Sistem Layanan Informasi dan Pengaduan Mahasiswa'
    });
});

// Endpoint pemeriksaan kesehatan API
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        status: 'OK',
        message: 'Server SIMADU API dalam kondisi aktif'
    });
});

// Menghubungkan route autentikasi
app.use('/api/auth', authRoutes);

// Menghubungkan route pengaduan
app.use('/api/pengaduan', complaintRoutes);

// Menangani endpoint yang tidak ditemukan
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint tidak ditemukan'
    });
});

// Menangani kesalahan aplikasi
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    if (statusCode === 500) {
        console.error('Kesalahan server:', err.message);
    }

    res.status(statusCode).json({
        success: false,
        message: statusCode === 500
            ? 'Terjadi kesalahan pada server'
            : err.message
    });
});

module.exports = app;