
require('dotenv').config();

const app = require('./app.cjs');

const { initializeSeedUsers } = require('./src/services/seed.service.cjs');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await initializeSeedUsers();

        const { findAllUsers } = require('./src/repositories/user.repository.cjs');

console.log('DATA PENGGUNA:', findAllUsers().map(user => ({
    id: user.id,
    email: user.email,
    passwordHashTersedia: Boolean(user.password)
})));

        app.listen(PORT, () => {
            console.log(`SIMADU API berjalan di http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Gagal menjalankan SIMADU API:', error.message);
        process.exitCode = 1;
    }
}

startServer();