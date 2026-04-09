# CATATAN DEVELOPER
## Sistem Informasi Sekolah

### 📋 OVERVIEW ARSITEKTUR

Aplikasi ini menggunakan arsitektur **Client-Side MVC** dengan:
- **Model**: Class `DataManager` mengelola semua data
- **View**: HTML templates dan modal dialogs
- **Controller**: Event listeners dan functions di dashboard.js

### 🏗️ STRUKTUR KODE

#### app.js - Core Application Logic

**Class: DataManager**
- Mengelola semua data (guru, siswa, nilai, absensi)
- Menyimpan/memuat data dari LocalStorage
- Menyediakan method CRUD untuk setiap tipe data

**Class: Session**
- Mengelola autentikasi pengguna
- Menyimpan user di sessionStorage
- Menyediakan method logout

**Utility Functions**
- `showAlert()`: Menampilkan pesan sukses/error
- `formatDate()`: Format tanggal
- `calculateAverage()`: Hitung rata-rata nilai

#### dashboard.js - Dashboard Logic

**Initialization**
- `initDashboard()`: Setup awal dashboard
- `setupEventListeners()`: Attach event ke tombol
- `updateDashboardStats()`: Update statistik

**Guru Management**
- `loadGuruTable()`: Load daftar guru
- `openAddGuruModal()`: Buka modal tambah guru
- `editGuru()`: Buka modal edit guru
- `saveGuru()`: Simpan guru (tambah/edit)
- `deleteGuru()`: Hapus guru

**Siswa Management**
- `loadSiswaTable()`: Load daftar siswa
- `openAddSiswaModal()`: Buka modal tambah siswa
- `editSiswa()`: Buka modal edit siswa
- `saveSiswa()`: Simpan siswa (tambah/edit)
- `deleteSiswa()`: Hapus siswa

**Nilai Management**
- `loadNilaiTable()`: Load daftar nilai
- `openAddNilaiModal()`: Buka modal tambah nilai
- `editNilai()`: Buka modal edit nilai
- `saveNilai()`: Simpan nilai (tambah/edit)
- `deleteNilai()`: Hapus nilai
- Validasi: Nilai harus 0-100

**Absensi Management**
- `loadAbsensiTable()`: Load daftar absensi
- `openAddAbsensiModal()`: Buka modal tambah absensi
- `editAbsensi()`: Buka modal edit absensi
- `saveAbsensi()`: Simpan absensi (tambah/edit)
- `deleteAbsensi()`: Hapus absensi
- Status berbeda ditampilkan dengan warna berbeda

**Helper Functions**
- `showSection()`: Switch antar section
- `openModal()`: Buka modal dialog
- `closeModal()`: Tutup modal dialog
- `populateSiswaSelects()`: Update dropdown siswa
- `getStatusColor()`: Get warna untuk status absensi

### 💾 DATA STRUCTURE

**Guru Object**
```javascript
{
    id: number,
    nama: string,
    nip: string,
    mata_pelajaran: string,
    email: string
}
```

**Siswa Object**
```javascript
{
    id: number,
    nama: string,
    nis: string,
    kelas: string,
    email: string
}
```

**Nilai Object**
```javascript
{
    id: number,
    siswa_id: number (foreign key ke Siswa),
    mata_pelajaran: string,
    uts: number (0-100),
    uas: number (0-100),
    tugas: number (0-100)
}
```

**Absensi Object**
```javascript
{
    id: number,
    siswa_id: number (foreign key ke Siswa),
    tanggal: string (YYYY-MM-DD),
    status: string (Hadir|Sakit|Izin|Alpa)
}
```

**User Object**
```javascript
{
    id: number,
    username: string,
    password: string,
    role: string (admin|guru|siswa)
}
```

### 🎯 FLOW APLIKASI

#### 1. Halaman Pertama Load
```
index.html
    ↓
CSS dimuat (style.css)
    ↓
JavaScript dimuat (app.js)
    ↓
DataManager instance dibuat
    ↓
Default data dimuat jika pertama kali
    ↓
Tampilkan hero section dan fitur
```

#### 2. Login Flow
```
login.html
    ↓
User input username & password
    ↓
Validasi user via DataManager.validateUser()
    ↓
Jika valid: Simpan ke sessionStorage via Session.setUser()
Jika invalid: Tampilkan error message
    ↓
Redirect ke dashboard.html
```

#### 3. Dashboard Flow
```
dashboard.html
    ↓
Check Session via Session.isLoggedIn()
Jika belum login → redirect ke login.html
    ↓
Load app.js dan dashboard.js
    ↓
initDashboard() dipanggil
    ↓
Load semua data (guru, siswa, nilai, absensi)
    ↓
Tampilkan statistik di dashboard
    ↓
User interact dengan menu sidebar
    ↓
showSection() memilih section yang ditampilkan
```

#### 4. CRUD Flow (Contoh: Tambah Guru)
```
User klik "Tambah Guru"
    ↓
openAddGuruModal() dipanggil
    ↓
Modal dialog ditampilkan
    ↓
User input data guru
    ↓
User klik "Simpan"
    ↓
saveGuru() dipanggil
    ↓
Validasi input
    ↓
dataManager.addGuru(guru) atau updateGuru()
    ↓
Modal ditutup
    ↓
loadGuruTable() refresh tabel
    ↓
updateDashboardStats() update statistik
    ↓
showAlert() tampilkan pesan sukses
```

### 🔐 SECURITY CONSIDERATIONS

**Current Implementation:**
- Session-based authentication (sessionStorage)
- Konfirmasi dialog untuk aksi berbahaya
- Input validation sederhana

**For Production, Add:**
- Backend API dengan authentication token
- Password hashing (bcrypt)
- SQL injection prevention (jika pakai database)
- CORS protection
- Rate limiting
- Data encryption
- HTTPS

### 📈 PERFORMANCE OPTIMIZATION

**Current Optimizations:**
- LocalStorage untuk akses data cepat
- Event delegation (untuk future scaling)
- Minimal DOM manipulation

**Potential Improvements:**
- Pagination untuk tabel besar
- Lazy loading untuk data besar
- Virtual scrolling
- Service workers untuk offline mode
- Minify CSS/JS

### 🧪 TESTING

**Manual Testing Checklist:**

**Login:**
- ✓ Test valid credentials
- ✓ Test invalid credentials
- ✓ Test semua akun demo

**Guru CRUD:**
- ✓ Tambah guru baru
- ✓ Edit guru existing
- ✓ Hapus guru dengan konfirmasi
- ✓ Tabel update otomatis
- ✓ Validasi input (semua field required)

**Siswa CRUD:**
- ✓ Tambah siswa baru
- ✓ Edit siswa existing
- ✓ Hapus siswa dengan konfirmasi
- ✓ Tabel update otomatis
- ✓ Validasi input

**Nilai CRUD:**
- ✓ Tambah nilai baru
- ✓ Edit nilai existing
- ✓ Hapus nilai dengan konfirmasi
- ✓ Rata-rata dihitung otomatis
- ✓ Validasi nilai 0-100
- ✓ Dropdown siswa populated

**Absensi CRUD:**
- ✓ Tambah absensi baru
- ✓ Edit absensi existing
- ✓ Hapus absensi dengan konfirmasi
- ✓ Status ditampilkan dengan warna
- ✓ Dropdown siswa populated

**General:**
- ✓ Data persisten refresh browser
- ✓ Session logout bekerja
- ✓ Responsive di berbagai ukuran
- ✓ Modal dialog buka/tutup dengan benar

### 🚀 FUTURE ENHANCEMENTS

1. **Backend Integration**
   - Migrate ke PHP/Node.js backend
   - Implement proper database (MySQL)
   - RESTful API

2. **Features to Add**
   - Export data ke PDF/Excel
   - Import data dari file
   - Dashboard analytics & charts
   - Searching dan filtering
   - Pagination untuk tabel
   - User management & roles
   - Notification system
   - Report generation

3. **Improvements**
   - Better error handling
   - Loading states
   - Undo/Redo functionality
   - Bulk operations
   - Advanced filtering
   - User preferences/settings
   - Dark mode

4. **Security**
   - SSL/HTTPS
   - Password reset mechanism
   - 2FA (Two-Factor Authentication)
   - Audit logging
   - Data backup & recovery

5. **Performance**
   - Pagination
   - Lazy loading
   - Caching strategies
   - Database indexing
   - CDN for assets

### 🐛 KNOWN ISSUES & LIMITATIONS

1. **Data Persistence**
   - Data hanya tersimpan di browser lokal
   - Tidak sync antar tab/browser
   - Deleted jika clear cache

2. **No Backend**
   - Tidak ada real authentication
   - Password stored plain text
   - No server-side validation

3. **Features Not Implemented**
   - Export/Import
   - Print/PDF
   - Reporting
   - Advanced search
   - User role restrictions

4. **Browser Limitations**
   - LocalStorage size limit (~5MB)
   - Not work in private/incognito mode
   - No offline support yet

### 📝 DEPLOYMENT

**For Local Development:**
1. Copy ke htdocs
2. Buka `http://localhost/tugas%20quis/`

**For Production:**
1. Setup proper web server (Nginx/Apache)
2. Implement backend API
3. Setup database
4. Configure HTTPS
5. Setup proper authentication
6. Implement logging & monitoring

### 📚 BROWSER DEVELOPER TOOLS

**Inspect LocalStorage:**
1. Open DevTools (F12)
2. Go to Application/Storage tab
3. Expand LocalStorage
4. Find `http://localhost` entry
5. View/Edit `schoolData` key

**Reset Data:**
```javascript
// In console:
localStorage.removeItem('schoolData');
location.reload();
```

**Export Data:**
```javascript
// In console:
JSON.stringify(JSON.parse(localStorage.getItem('schoolData')), null, 2)
```

**Import Data:**
```javascript
// In console:
localStorage.setItem('schoolData', '{"guru":[],...}');
location.reload();
```

---

**Last Updated:** April 2025  
**Version:** 1.0  
**Compatibility:** All modern browsers with ES6 support
