// Check if user is logged in
if (!Session.isLoggedIn()) {
    window.location.href = 'login.html';
}

const currentUser = Session.getUser();

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    initDashboard();
    setupEventListeners();
    updateDashboardStats();
    loadGuruTable();
    loadSiswaTable();
    loadNilaiTable();
    loadAbsensiTable();
    populateSiswaSelects();
});

function initDashboard() {
    // Display user info
    document.getElementById('userDisplay').textContent = `Welcome, ${currentUser.username} (${currentUser.role})`;
    document.getElementById('currentUsername').textContent = currentUser.username;
    document.getElementById('currentRole').textContent = currentUser.role;

    // Setup sidebar navigation
    const sidebarBtns = document.querySelectorAll('.sidebar-btn');
    sidebarBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            showSection(section);
            sidebarBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', function() {
        if (confirm('Apakah Anda yakin ingin logout?')) {
            Session.logout();
        }
    });
}

function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

function updateDashboardStats() {
    document.getElementById('guruCount').textContent = dataManager.guru.length;
    document.getElementById('siswaCount').textContent = dataManager.siswa.length;
    document.getElementById('nilaiCount').textContent = dataManager.nilai.length;
    document.getElementById('absensiCount').textContent = dataManager.absensi.length;
}

// ==================== GURU MANAGEMENT ====================
function loadGuruTable() {
    const table = document.getElementById('guruTable');
    table.innerHTML = '';
    
    dataManager.guru.forEach((guru, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${guru.nama}</td>
            <td>${guru.nip}</td>
            <td>${guru.mata_pelajaran}</td>
            <td>${guru.email}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editGuru(${guru.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteGuru(${guru.id})">Hapus</button>
            </td>
        `;
        table.appendChild(row);
    });
}

function setupEventListeners() {
    // Guru
    document.getElementById('addGuruBtn').addEventListener('click', openAddGuruModal);
    document.getElementById('saveGuruBtn').addEventListener('click', saveGuru);

    // Siswa
    document.getElementById('addSiswaBtn').addEventListener('click', openAddSiswaModal);
    document.getElementById('saveSiswaBtn').addEventListener('click', saveSiswa);

    // Nilai
    document.getElementById('addNilaiBtn').addEventListener('click', openAddNilaiModal);
    document.getElementById('saveNilaiBtn').addEventListener('click', saveNilai);

    // Absensi
    document.getElementById('addAbsensiBtn').addEventListener('click', openAddAbsensiModal);
    document.getElementById('saveAbsensiBtn').addEventListener('click', saveAbsensi);
}

function openAddGuruModal() {
    document.getElementById('guruId').value = '';
    document.getElementById('guruNama').value = '';
    document.getElementById('guruNip').value = '';
    document.getElementById('guruMatapelajaran').value = '';
    document.getElementById('guruEmail').value = '';
    document.getElementById('guruModalTitle').textContent = 'Tambah Guru';
    openModal('guruModal');
}

function editGuru(id) {
    const guru = dataManager.guru.find(g => g.id === id);
    if (guru) {
        document.getElementById('guruId').value = guru.id;
        document.getElementById('guruNama').value = guru.nama;
        document.getElementById('guruNip').value = guru.nip;
        document.getElementById('guruMatapelajaran').value = guru.mata_pelajaran;
        document.getElementById('guruEmail').value = guru.email;
        document.getElementById('guruModalTitle').textContent = 'Edit Guru';
        openModal('guruModal');
    }
}

function saveGuru() {
    const id = document.getElementById('guruId').value;
    const guru = {
        nama: document.getElementById('guruNama').value,
        nip: document.getElementById('guruNip').value,
        mata_pelajaran: document.getElementById('guruMatapelajaran').value,
        email: document.getElementById('guruEmail').value
    };

    if (!guru.nama || !guru.nip || !guru.mata_pelajaran || !guru.email) {
        showAlert('Semua field harus diisi!', 'error');
        return;
    }

    if (id) {
        dataManager.updateGuru(parseInt(id), guru);
        showAlert('Data guru berhasil diperbarui!', 'success');
    } else {
        dataManager.addGuru(guru);
        showAlert('Data guru berhasil ditambahkan!', 'success');
    }

    closeModal('guruModal');
    loadGuruTable();
    updateDashboardStats();
}

function deleteGuru(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data guru ini?')) {
        dataManager.deleteGuru(id);
        showAlert('Data guru berhasil dihapus!', 'success');
        loadGuruTable();
        updateDashboardStats();
    }
}

// ==================== SISWA MANAGEMENT ====================
function loadSiswaTable() {
    const table = document.getElementById('siswaTable');
    table.innerHTML = '';
    
    dataManager.siswa.forEach((siswa, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${siswa.nama}</td>
            <td>${siswa.nis}</td>
            <td>${siswa.kelas}</td>
            <td>${siswa.email}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editSiswa(${siswa.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteSiswa(${siswa.id})">Hapus</button>
            </td>
        `;
        table.appendChild(row);
    });
}

function openAddSiswaModal() {
    document.getElementById('siswaId').value = '';
    document.getElementById('siswaNama').value = '';
    document.getElementById('siswaNis').value = '';
    document.getElementById('siswaKelas').value = '';
    document.getElementById('siswaEmail').value = '';
    document.getElementById('siswaModalTitle').textContent = 'Tambah Siswa';
    openModal('siswaModal');
}

function editSiswa(id) {
    const siswa = dataManager.siswa.find(s => s.id === id);
    if (siswa) {
        document.getElementById('siswaId').value = siswa.id;
        document.getElementById('siswaNama').value = siswa.nama;
        document.getElementById('siswaNis').value = siswa.nis;
        document.getElementById('siswaKelas').value = siswa.kelas;
        document.getElementById('siswaEmail').value = siswa.email;
        document.getElementById('siswaModalTitle').textContent = 'Edit Siswa';
        openModal('siswaModal');
    }
}

function saveSiswa() {
    const id = document.getElementById('siswaId').value;
    const siswa = {
        nama: document.getElementById('siswaNama').value,
        nis: document.getElementById('siswaNis').value,
        kelas: document.getElementById('siswaKelas').value,
        email: document.getElementById('siswaEmail').value
    };

    if (!siswa.nama || !siswa.nis || !siswa.kelas || !siswa.email) {
        showAlert('Semua field harus diisi!', 'error');
        return;
    }

    if (id) {
        dataManager.updateSiswa(parseInt(id), siswa);
        showAlert('Data siswa berhasil diperbarui!', 'success');
    } else {
        dataManager.addSiswa(siswa);
        showAlert('Data siswa berhasil ditambahkan!', 'success');
    }

    closeModal('siswaModal');
    loadSiswaTable();
    populateSiswaSelects();
    updateDashboardStats();
}

function deleteSiswa(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data siswa ini?')) {
        dataManager.deleteSiswa(id);
        showAlert('Data siswa berhasil dihapus!', 'success');
        loadSiswaTable();
        updateDashboardStats();
    }
}

// ==================== NILAI MANAGEMENT ====================
function loadNilaiTable() {
    const table = document.getElementById('nilaiTable');
    table.innerHTML = '';
    
    dataManager.nilai.forEach((nilai, index) => {
        const siswa = dataManager.siswa.find(s => s.id === nilai.siswa_id);
        const siswaNama = siswa ? siswa.nama : 'Unknown';
        const rata = calculateAverage(nilai.uts, nilai.uas, nilai.tugas);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${siswaNama}</td>
            <td>${nilai.mata_pelajaran}</td>
            <td>${nilai.uts}</td>
            <td>${nilai.uas}</td>
            <td>${nilai.tugas}</td>
            <td><strong>${rata}</strong></td>
            <td>
                <button class="action-btn edit-btn" onclick="editNilai(${nilai.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteNilai(${nilai.id})">Hapus</button>
            </td>
        `;
        table.appendChild(row);
    });
}

function openAddNilaiModal() {
    document.getElementById('nilaiId').value = '';
    document.getElementById('nilaiSiswaId').value = '';
    document.getElementById('nilaiMatapelajaran').value = '';
    document.getElementById('nilaiUts').value = '';
    document.getElementById('nilaiUas').value = '';
    document.getElementById('nilaiTugas').value = '';
    document.getElementById('nilaiModalTitle').textContent = 'Tambah Nilai';
    openModal('nilaiModal');
}

function editNilai(id) {
    const nilai = dataManager.nilai.find(n => n.id === id);
    if (nilai) {
        document.getElementById('nilaiId').value = nilai.id;
        document.getElementById('nilaiSiswaId').value = nilai.siswa_id;
        document.getElementById('nilaiMatapelajaran').value = nilai.mata_pelajaran;
        document.getElementById('nilaiUts').value = nilai.uts;
        document.getElementById('nilaiUas').value = nilai.uas;
        document.getElementById('nilaiTugas').value = nilai.tugas;
        document.getElementById('nilaiModalTitle').textContent = 'Edit Nilai';
        openModal('nilaiModal');
    }
}

function saveNilai() {
    const id = document.getElementById('nilaiId').value;
    const nilai = {
        siswa_id: parseInt(document.getElementById('nilaiSiswaId').value),
        mata_pelajaran: document.getElementById('nilaiMatapelajaran').value,
        uts: parseInt(document.getElementById('nilaiUts').value),
        uas: parseInt(document.getElementById('nilaiUas').value),
        tugas: parseInt(document.getElementById('nilaiTugas').value)
    };

    if (!nilai.siswa_id || !nilai.mata_pelajaran || !nilai.uts || !nilai.uas || !nilai.tugas) {
        showAlert('Semua field harus diisi!', 'error');
        return;
    }

    if (nilai.uts < 0 || nilai.uts > 100 || nilai.uas < 0 || nilai.uas > 100 || nilai.tugas < 0 || nilai.tugas > 100) {
        showAlert('Nilai harus antara 0-100!', 'error');
        return;
    }

    if (id) {
        dataManager.updateNilai(parseInt(id), nilai);
        showAlert('Data nilai berhasil diperbarui!', 'success');
    } else {
        dataManager.addNilai(nilai);
        showAlert('Data nilai berhasil ditambahkan!', 'success');
    }

    closeModal('nilaiModal');
    loadNilaiTable();
    updateDashboardStats();
}

function deleteNilai(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data nilai ini?')) {
        dataManager.deleteNilai(id);
        showAlert('Data nilai berhasil dihapus!', 'success');
        loadNilaiTable();
        updateDashboardStats();
    }
}

// ==================== ABSENSI MANAGEMENT ====================
function loadAbsensiTable() {
    const table = document.getElementById('absensiTable');
    table.innerHTML = '';
    
    dataManager.absensi.forEach((absensi, index) => {
        const siswa = dataManager.siswa.find(s => s.id === absensi.siswa_id);
        const siswaNama = siswa ? siswa.nama : 'Unknown';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${siswaNama}</td>
            <td>${absensi.tanggal}</td>
            <td><span style="padding: 0.3rem 0.6rem; border-radius: 4px; background: ${getStatusColor(absensi.status)}; color: white;">${absensi.status}</span></td>
            <td>
                <button class="action-btn edit-btn" onclick="editAbsensi(${absensi.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteAbsensi(${absensi.id})">Hapus</button>
            </td>
        `;
        table.appendChild(row);
    });
}

function getStatusColor(status) {
    const colors = {
        'Hadir': '#27ae60',
        'Sakit': '#f39c12',
        'Izin': '#3498db',
        'Alpa': '#e74c3c'
    };
    return colors[status] || '#95a5a6';
}

function openAddAbsensiModal() {
    document.getElementById('absensiId').value = '';
    document.getElementById('absensiSiswaId').value = '';
    document.getElementById('absensiTanggal').value = formatDate(new Date());
    document.getElementById('absensiStatus').value = '';
    document.getElementById('absensiModalTitle').textContent = 'Tambah Absensi';
    openModal('absensiModal');
}

function editAbsensi(id) {
    const absensi = dataManager.absensi.find(a => a.id === id);
    if (absensi) {
        document.getElementById('absensiId').value = absensi.id;
        document.getElementById('absensiSiswaId').value = absensi.siswa_id;
        document.getElementById('absensiTanggal').value = absensi.tanggal;
        document.getElementById('absensiStatus').value = absensi.status;
        document.getElementById('absensiModalTitle').textContent = 'Edit Absensi';
        openModal('absensiModal');
    }
}

function saveAbsensi() {
    const id = document.getElementById('absensiId').value;
    const absensi = {
        siswa_id: parseInt(document.getElementById('absensiSiswaId').value),
        tanggal: document.getElementById('absensiTanggal').value,
        status: document.getElementById('absensiStatus').value
    };

    if (!absensi.siswa_id || !absensi.tanggal || !absensi.status) {
        showAlert('Semua field harus diisi!', 'error');
        return;
    }

    if (id) {
        dataManager.updateAbsensi(parseInt(id), absensi);
        showAlert('Data absensi berhasil diperbarui!', 'success');
    } else {
        dataManager.addAbsensi(absensi);
        showAlert('Data absensi berhasil ditambahkan!', 'success');
    }

    closeModal('absensiModal');
    loadAbsensiTable();
    updateDashboardStats();
}

function deleteAbsensi(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data absensi ini?')) {
        dataManager.deleteAbsensi(id);
        showAlert('Data absensi berhasil dihapus!', 'success');
        loadAbsensiTable();
        updateDashboardStats();
    }
}

// ==================== MODAL FUNCTIONS ====================
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function populateSiswaSelects() {
    const nilaiSelect = document.getElementById('nilaiSiswaId');
    const absensiSelect = document.getElementById('absensiSiswaId');
    
    nilaiSelect.innerHTML = '<option value="">-- Pilih Siswa --</option>';
    absensiSelect.innerHTML = '<option value="">-- Pilih Siswa --</option>';
    
    dataManager.siswa.forEach(siswa => {
        const option1 = document.createElement('option');
        option1.value = siswa.id;
        option1.textContent = siswa.nama;
        nilaiSelect.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = siswa.id;
        option2.textContent = siswa.nama;
        absensiSelect.appendChild(option2);
    });
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});
