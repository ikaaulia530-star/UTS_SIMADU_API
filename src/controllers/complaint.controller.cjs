
const complaintService = require('../services/complaint.service.cjs');

// Menampilkan seluruh pengaduan sesuai hak akses
function getAllComplaints(req, res, next) {
    try {
        const complaints = complaintService.getAllComplaints(req.user);

        return res.status(200).json({
            success: true,
            message: 'Data pengaduan berhasil ditampilkan',
            data: complaints
        });
    } catch (error) {
        next(error);
    }
}

// Menampilkan detail pengaduan
function getComplaintById(req, res, next) {
    try {
        const complaint = complaintService.getComplaintById(
            req.params.id,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Detail pengaduan berhasil ditampilkan',
            data: complaint
        });
    } catch (error) {
        next(error);
    }
}

// Membuat pengaduan baru
function createComplaint(req, res, next) {
    try {
        const complaint = complaintService.createComplaint(
            req.body,
            req.user
        );

        return res.status(201).json({
            success: true,
            message: 'Pengaduan berhasil dibuat',
            data: complaint
        });
    } catch (error) {
        next(error);
    }
}

// Memperbarui data pengaduan
function updateComplaint(req, res, next) {
    try {
        const complaint = complaintService.updateComplaint(
            req.params.id,
            req.body,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Pengaduan berhasil diperbarui',
            data: complaint
        });
    } catch (error) {
        next(error);
    }
}

// Memperbarui status pengaduan
function updateComplaintStatus(req, res, next) {
    try {
        const complaint = complaintService.updateComplaintStatus(
            req.params.id,
            req.body.status,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Status pengaduan berhasil diperbarui',
            data: complaint
        });
    } catch (error) {
        next(error);
    }
}

// Menghapus pengaduan
function deleteComplaint(req, res, next) {
    try {
        complaintService.deleteComplaint(
            req.params.id,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Pengaduan berhasil dihapus'
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllComplaints,
    getComplaintById,
    createComplaint,
    updateComplaint,
    updateComplaintStatus,
    deleteComplaint
};