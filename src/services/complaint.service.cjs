
const complaintRepository = require('../repositories/complaint.repository.cjs');

const ALLOWED_CATEGORIES = [
    'Fasilitas',
    'Akademik',
    'TI'
];

const ALLOWED_STATUSES = [
    'diajukan',
    'diproses',
    'selesai'
];

function createError(message, statusCode) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

// Mengambil seluruh pengaduan sesuai hak akses
function getAllComplaints(user) {
    if (user.role === 'admin') {
        return complaintRepository.findAllComplaints();
    }

    return complaintRepository.findComplaintsByStudent(user.id);
}

// Mengambil pengaduan berdasarkan ID
function getComplaintById(id, user) {
    const complaint = complaintRepository.findComplaintById(id);

    if (!complaint) {
        throw createError('Pengaduan tidak ditemukan', 404);
    }

    if (
        user.role !== 'admin' &&
        complaint.mahasiswaId !== user.id
    ) {
        throw createError('Anda tidak memiliki akses ke pengaduan ini', 403);
    }

    return complaint;
}

// Memvalidasi data pengaduan
function validateComplaintData(data, requireAllFields = true) {
    if (
        !data ||
        typeof data !== 'object' ||
        Array.isArray(data)
    ) {
        throw createError('Data pengaduan harus berupa objek', 400);
    }

    const allowedFields = [
        'judul',
        'kategori',
        'deskripsi'
    ];

    const unknownFields = Object.keys(data).filter(
        field => !allowedFields.includes(field)
    );

    if (unknownFields.length > 0) {
        throw createError('Terdapat field yang tidak diizinkan', 400);
    }

    const requiredFields = requireAllFields
        ? allowedFields
        : Object.keys(data);

    if (requiredFields.length === 0) {
        throw createError('Data pengaduan tidak boleh kosong', 400);
    }

    for (const field of requiredFields) {
        if (
            typeof data[field] !== 'string' ||
            !data[field].trim()
        ) {
            throw createError(`${field} wajib diisi dengan benar`, 400);
        }
    }

    if (
        data.kategori !== undefined &&
        !ALLOWED_CATEGORIES.includes(data.kategori)
    ) {
        throw createError('Kategori pengaduan tidak valid', 400);
    }
}

// Membuat pengaduan baru
function createComplaint(data, user) {
    validateComplaintData(data);

    return complaintRepository.createComplaint({
        mahasiswaId: user.id,
        judul: data.judul.trim(),
        kategori: data.kategori,
        deskripsi: data.deskripsi.trim()
    });
}

// Memperbarui pengaduan milik mahasiswa
function updateComplaint(id, data, user) {
    const complaint = getComplaintById(id, user);

    if (user.role !== 'mahasiswa') {
        throw createError('Hanya mahasiswa yang dapat mengubah pengaduan', 403);
    }

    if (complaint.status !== 'diajukan') {
        throw createError('Pengaduan tidak dapat diubah karena sudah diproses', 403);
    }

    validateComplaintData(data);

    return complaintRepository.updateComplaint(id, {
        judul: data.judul.trim(),
        kategori: data.kategori,
        deskripsi: data.deskripsi.trim()
    });
}

// Mengubah status pengaduan oleh admin
function updateComplaintStatus(id, status, user) {
    if (user.role !== 'admin') {
        throw createError('Hanya admin yang dapat mengubah status pengaduan', 403);
    }

    if (!ALLOWED_STATUSES.includes(status)) {
        throw createError('Status pengaduan tidak valid', 400);
    }

    const complaint = complaintRepository.findComplaintById(id);

    if (!complaint) {
        throw createError('Pengaduan tidak ditemukan', 404);
    }

    return complaintRepository.updateComplaintStatus(id, status);
}

// Menghapus pengaduan milik mahasiswa
function deleteComplaint(id, user) {
    const complaint = getComplaintById(id, user);

    if (user.role !== 'mahasiswa') {
        throw createError('Hanya mahasiswa yang dapat menghapus pengaduan', 403);
    }

    if (complaint.status !== 'diajukan') {
        throw createError('Pengaduan tidak dapat dihapus karena sudah diproses', 403);
    }

    complaintRepository.deleteComplaint(id);

    return true;
}

module.exports = {
    getAllComplaints,
    getComplaintById,
    createComplaint,
    updateComplaint,
    updateComplaintStatus,
    deleteComplaint
};