// Data Management System
class DataManager {
    constructor() {
        this.loadData();
    }

    loadData() {
        const savedData = localStorage.getItem('schoolData');
        if (savedData) {
            const data = JSON.parse(savedData);
            this.guru = data.guru || [];
            this.siswa = data.siswa || [];
            this.nilai = data.nilai || [];
            this.absensi = data.absensi || [];
            this.users = data.users || this.getDefaultUsers();
        } else {
            this.guru = this.getDefaultGuru();
            this.siswa = this.getDefaultSiswa();
            this.nilai = this.getDefaultNilai();
            this.absensi = this.getDefaultAbsensi();
            this.users = this.getDefaultUsers();
            this.saveData();
        }
    }

    saveData() {
        const data = {
            guru: this.guru,
            siswa: this.siswa,
            nilai: this.nilai,
            absensi: this.absensi,
            users: this.users
        };
        localStorage.setItem('schoolData', JSON.stringify(data));
    }

    getDefaultUsers() {
        return [
            { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
            { id: 2, username: 'guru', password: 'guru123', role: 'guru' },
            { id: 3, username: 'siswa', password: 'siswa123', role: 'siswa' }
        ];
    }

    getDefaultGuru() {
        return [
            { id: 1, nama: 'Budi Santoso', nip: '19800101', mata_pelajaran: 'Matematika', email: 'budi@sekolah.com' },
            { id: 2, nama: 'Siti Nurhaliza', nip: '19850205', mata_pelajaran: 'Bahasa Indonesia', email: 'siti@sekolah.com' },
            { id: 3, nama: 'Ahmad Wijaya', nip: '19900315', mata_pelajaran: 'IPA', email: 'ahmad@sekolah.com' }
        ];
    }

    getDefaultSiswa() {
        return [
            { id: 1, nama: 'Andi Pratama', nis: '001', kelas: '10A', email: 'andi@siswa.com' },
            { id: 2, nama: 'Bela Cahyani', nis: '002', kelas: '10A', email: 'bela@siswa.com' },
            { id: 3, nama: 'Citra Dewi', nis: '003', kelas: '10B', email: 'citra@siswa.com' },
            { id: 4, nama: 'Doni Rahman', nis: '004', kelas: '10B', email: 'doni@siswa.com' }
        ];
    }

    getDefaultNilai() {
        return [
            { id: 1, siswa_id: 1, mata_pelajaran: 'Matematika', uts: 85, uas: 88, tugas: 90 },
            { id: 2, siswa_id: 1, mata_pelajaran: 'Bahasa Indonesia', uts: 80, uas: 82, tugas: 85 },
            { id: 3, siswa_id: 2, mata_pelajaran: 'Matematika', uts: 78, uas: 80, tugas: 82 },
            { id: 4, siswa_id: 2, mata_pelajaran: 'Bahasa Indonesia', uts: 88, uas: 90, tugas: 92 }
        ];
    }

    getDefaultAbsensi() {
        return [
            { id: 1, siswa_id: 1, tanggal: '2025-04-01', status: 'Hadir' },
            { id: 2, siswa_id: 1, tanggal: '2025-04-02', status: 'Hadir' },
            { id: 3, siswa_id: 2, tanggal: '2025-04-01', status: 'Sakit' },
            { id: 4, siswa_id: 2, tanggal: '2025-04-02', status: 'Hadir' }
        ];
    }

    // Guru Methods
    addGuru(guru) {
        guru.id = Math.max(...this.guru.map(g => g.id), 0) + 1;
        this.guru.push(guru);
        this.saveData();
        return guru;
    }

    updateGuru(id, guru) {
        const index = this.guru.findIndex(g => g.id === id);
        if (index !== -1) {
            this.guru[index] = { ...this.guru[index], ...guru };
            this.saveData();
        }
    }

    deleteGuru(id) {
        this.guru = this.guru.filter(g => g.id !== id);
        this.saveData();
    }

    // Siswa Methods
    addSiswa(siswa) {
        siswa.id = Math.max(...this.siswa.map(s => s.id), 0) + 1;
        this.siswa.push(siswa);
        this.saveData();
        return siswa;
    }

    updateSiswa(id, siswa) {
        const index = this.siswa.findIndex(s => s.id === id);
        if (index !== -1) {
            this.siswa[index] = { ...this.siswa[index], ...siswa };
            this.saveData();
        }
    }

    deleteSiswa(id) {
        this.siswa = this.siswa.filter(s => s.id !== id);
        this.saveData();
    }

    // Nilai Methods
    addNilai(nilai) {
        nilai.id = Math.max(...this.nilai.map(n => n.id), 0) + 1;
        this.nilai.push(nilai);
        this.saveData();
        return nilai;
    }

    updateNilai(id, nilai) {
        const index = this.nilai.findIndex(n => n.id === id);
        if (index !== -1) {
            this.nilai[index] = { ...this.nilai[index], ...nilai };
            this.saveData();
        }
    }

    deleteNilai(id) {
        this.nilai = this.nilai.filter(n => n.id !== id);
        this.saveData();
    }

    getNilaiByStudent(siswa_id) {
        return this.nilai.filter(n => n.siswa_id === siswa_id);
    }

    // Absensi Methods
    addAbsensi(absensi) {
        absensi.id = Math.max(...this.absensi.map(a => a.id), 0) + 1;
        this.absensi.push(absensi);
        this.saveData();
        return absensi;
    }

    updateAbsensi(id, absensi) {
        const index = this.absensi.findIndex(a => a.id === id);
        if (index !== -1) {
            this.absensi[index] = { ...this.absensi[index], ...absensi };
            this.saveData();
        }
    }

    deleteAbsensi(id) {
        this.absensi = this.absensi.filter(a => a.id !== id);
        this.saveData();
    }

    getAbsensiByStudent(siswa_id) {
        return this.absensi.filter(a => a.siswa_id === siswa_id);
    }

    // User Methods
    validateUser(username, password) {
        return this.users.find(u => u.username === username && u.password === password);
    }
}

// Initialize Data Manager
const dataManager = new DataManager();

// Session Management
class Session {
    static setUser(user) {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
    }

    static getUser() {
        const user = sessionStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    static logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    }

    static isLoggedIn() {
        return this.getUser() !== null;
    }
}

// Utility Functions
function showAlert(message, type = 'success') {
    const alert = document.getElementById('alert');
    if (alert) {
        alert.textContent = message;
        alert.className = `alert active alert-${type}`;
        setTimeout(() => {
            alert.classList.remove('active');
        }, 3000);
    }
}

function formatDate(date) {
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
}

function calculateAverage(uts, uas, tugas) {
    return ((uts * 0.3) + (uas * 0.3) + (tugas * 0.4)).toFixed(2);
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DataManager, Session, showAlert, formatDate, calculateAverage };
}
