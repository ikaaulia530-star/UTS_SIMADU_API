
const express = require('express');

const complaintController = require('../controllers/complaint.controller.cjs');

const {
    authenticateToken
} = require('../middleware/auth.middleware.cjs');

const {
    authorizeRole
} = require('../middleware/role.middleware.cjs');

const router = express.Router();

// Semua endpoint pengaduan wajib menggunakan token
router.use(authenticateToken);

// Menampilkan seluruh pengaduan
router.get(
    '/',
    complaintController.getAllComplaints
);

// Menampilkan detail pengaduan berdasarkan ID
router.get(
    '/:id',
    complaintController.getComplaintById
);

// Membuat pengaduan baru - khusus mahasiswa
router.post(
    '/',
    authorizeRole('mahasiswa'),
    complaintController.createComplaint
);

// Memperbarui pengaduan - khusus mahasiswa
router.put(
    '/:id',
    authorizeRole('mahasiswa'),
    complaintController.updateComplaint
);

// Memperbarui status - khusus admin
router.patch(
    '/:id/status',
    authorizeRole('admin'),
    complaintController.updateComplaintStatus
);

// Menghapus pengaduan - khusus mahasiswa
router.delete(
    '/:id',
    authorizeRole('mahasiswa'),
    complaintController.deleteComplaint
);

module.exports = router;