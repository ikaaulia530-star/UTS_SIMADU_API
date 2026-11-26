
const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    // Memeriksa keberadaan token Bearer
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Token autentikasi tidak ditemukan'
        });
    }

    const token = authHeader.split(' ')[1];

    // Memeriksa apakah token tersedia
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Format token tidak valid'
        });
    }

    // Memeriksa validitas dan masa berlaku token
    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Menyimpan identitas pengguna dari token
        req.user = {
            id: decoded.sub,
            role: decoded.role,
            email: decoded.email
        };

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Token tidak valid atau sudah kedaluwarsa'
        });
    }
}

module.exports = {
    authenticateToken
};
