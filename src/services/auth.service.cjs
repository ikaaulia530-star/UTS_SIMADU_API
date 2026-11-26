const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const {
    findUserByEmail
} = require('../repositories/user.repository.cjs');

async function login(email, password) {
    // Mencari pengguna berdasarkan email
    const user = findUserByEmail(email);

    if (!user) {
        const error = new Error('Email atau password salah');
        error.statusCode = 401;
        throw error;
    }

    // Memeriksa password menggunakan hash bcrypt
    const passwordMatch = await bcrypt.compare(
        password,
        user.password
    );

    if (!passwordMatch) {
        const error = new Error('Email atau password salah');
        error.statusCode = 401;
        throw error;
    }

    // Memastikan JWT_SECRET tersedia
    if (!process.env.JWT_SECRET) {
        const error = new Error('Konfigurasi keamanan server belum tersedia');
        error.statusCode = 500;
        throw error;
    }

    // Membuat token JWT
    const token = jwt.sign(
        {
            role: user.role,
            email: user.email
        },
        process.env.JWT_SECRET,
        {
            subject: user.id,
            expiresIn: process.env.JWT_EXPIRES_IN || '1h'
        }
    );

    // Mengembalikan data pengguna tanpa password
    return {
        token,
        user: {
            id: user.id,
            nama: user.nama,
            email: user.email,
            role: user.role
        }
    };
}

module.exports = {
    login
};