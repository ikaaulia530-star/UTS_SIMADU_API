
const complaints = [];

let nextId = 1;

function findAllComplaints() {
    return complaints;
}

function findComplaintById(id) {
    return complaints.find(
        complaint => complaint.id === Number(id)
    );
}

function findComplaintsByStudent(mahasiswaId) {
    return complaints.filter(
        complaint => complaint.mahasiswaId === mahasiswaId
    );
}

function createComplaint(data) {
    const newComplaint = {
        id: nextId++,
        mahasiswaId: data.mahasiswaId,
        judul: data.judul,
        kategori: data.kategori,
        deskripsi: data.deskripsi,
        status: 'diajukan',
        createdAt: new Date().toISOString()
    };

    complaints.push(newComplaint);

    return newComplaint;
}

function updateComplaint(id, data) {
    const complaint = findComplaintById(id);

    if (!complaint) {
        return null;
    }

    complaint.judul = data.judul;
    complaint.kategori = data.kategori;
    complaint.deskripsi = data.deskripsi;

    return complaint;
}

function updateComplaintStatus(id, status) {
    const complaint = findComplaintById(id);

    if (!complaint) {
        return null;
    }

    complaint.status = status;

    return complaint;
}

function deleteComplaint(id) {
    const index = complaints.findIndex(
        complaint => complaint.id === Number(id)
    );

    if (index === -1) {
        return false;
    }

    complaints.splice(index, 1);

    return true;
}

module.exports = {
    complaints,
    findAllComplaints,
    findComplaintById,
    findComplaintsByStudent,
    createComplaint,
    updateComplaint,
    updateComplaintStatus,
    deleteComplaint
};