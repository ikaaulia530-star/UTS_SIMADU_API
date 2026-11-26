
const bcrypt = require('bcryptjs');

const {
    findUserByEmail,
    createUser
} = require('../repositories/user.repository.cjs');

async function initializeSeedUsers() {
    const initialUsers = [
        {
            id: 'MHS001',
            nama: 'Andi Mahasiswa',
            email: 'mahasiswa1@simadu.ac.id',
            password: 'Mhs12345!',
            role: 'mahasiswa'
        },
        {
            id: 'MHS002',
            nama: 'Budi Mahasiswa',
            email: 'mahasiswa2@simadu.ac.id',
            password: 'Mhs12345!',
            role: 'mahasiswa'
        },
        {
            id: 'ADM001',
            nama: 'Administrator SIMADU',
            email: 'admin@simadu.ac.id',
            password: 'Admin12345!',
            role: 'admin'
        }
    ];

    for (const user of initialUsers) {
        const existingUser = findUserByEmail(user.email);

        if (existingUser) {
            continue;
        }

        const hashedPassword = await bcrypt.hash(
            user.password,
            12
        );

        createUser({
            id: user.id,
            nama: user.nama,
            email: user.email,
            password: hashedPassword,
            role: user.role
        });
    }

    console.log('Data awal pengguna berhasil disiapkan.');
}

module.exports = {
    initializeSeedUsers
};