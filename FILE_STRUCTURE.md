# 📦 PROJECT STRUCTURE & FILES
## Sistem Informasi Sekolah - Complete Overview

```
tugas quis/                                 ← ROOT FOLDER
│
├── 📄 HTML Files (Main Pages)
│   ├── index.html                         ← Halaman utama/landing page
│   ├── login.html                         ← Halaman login
│   └── dashboard.html                     ← Halaman dashboard (main app)
│
├── 📁 css/ (Styling)
│   └── style.css                          ← Semua CSS untuk styling
│
├── 📁 js/ (JavaScript Logic)
│   ├── app.js                             ← Core logic & data management
│   └── dashboard.js                       ← Dashboard-specific functions
│
├── 📁 data/ (Future Use - Folder for Backend)
│   └── (empty - untuk future API/database)
│
├── 📚 Documentation Files
│   ├── README.md                          ← Main documentation
│   ├── PANDUAN_INSTALASI.md              ← Installation & usage guide (Indonesian)
│   ├── QUICK_START.md                    ← Quick reference guide
│   ├── CATATAN_DEVELOPER.md              ← Developer documentation
│   └── PROJECT_COMPLETION.md             ← Project checklist & status
│
└── ⚙️ Configuration Files
    └── .htaccess                          ← Apache server configuration
```

---

## 📄 FILES DESCRIPTION

### HTML FILES

#### 1. **index.html** (Landing Page)
- **Size:** ~2 KB
- **Purpose:** Halaman pertama yang dilihat user
- **Contains:**
  - Hero section dengan judul & deskripsi
  - 4 feature cards (Guru, Siswa, Nilai, Absensi)
  - Tentang sistem section
  - Navigation bar dengan tombol login
  - Footer

#### 2. **login.html** (Login Page)
- **Size:** ~1.5 KB
- **Purpose:** Autentikasi user
- **Contains:**
  - Login form (username & password)
  - Error message display
  - Demo account credentials
  - Session management

#### 3. **dashboard.html** (Main Application)
- **Size:** ~8 KB
- **Purpose:** Main application interface setelah login
- **Contains:**
  - Navigation bar dengan user info & logout
  - Sidebar dengan menu utama (5 sections)
  - 5 Content sections:
    1. Dashboard (Statistik)
    2. Data Guru (CRUD)
    3. Data Siswa (CRUD)
    4. Data Nilai (CRUD)
    5. Absensi (CRUD)
  - 4 Modal dialogs untuk forms (Guru, Siswa, Nilai, Absensi)
  - Tables untuk displaying data

---

### CSS FILE

#### **css/style.css**
- **Size:** ~15 KB
- **Line Count:** ~450+ lines
- **Contains:**
  - Reset & base styles
  - Navbar styling
  - Hero section styling
  - Login form styling
  - Dashboard layout (CSS Grid)
  - Sidebar navigation
  - Card components
  - Table styling
  - Modal dialogs
  - Form elements
  - Button styles (Primary, Danger, Success)
  - Alert messages
  - Responsive breakpoints
  - Color scheme (Purple/Blue gradients)

**Color Palette:**
```css
Primary: #667eea (Purple)
Secondary: #764ba2 (Purple Dark)
Sidebar: #2c3e50 (Dark Blue)
Success: #27ae60 (Green)
Danger: #e74c3c (Red)
Info: #3498db (Blue)
Absensi Status: Hadir (Green), Sakit (Orange), Izin (Blue), Alpa (Red)
```

---

### JAVASCRIPT FILES

#### **js/app.js** (Core Logic)
- **Size:** ~8 KB
- **Line Count:** ~300+ lines
- **Contains:**

**Classes:**

1. **DataManager Class**
   - Methods untuk CRUD guru
   - Methods untuk CRUD siswa
   - Methods untuk CRUD nilai
   - Methods untuk CRUD absensi
   - User validation
   - LocalStorage integration
   - Default data generator

2. **Session Class**
   - Session management
   - User storage/retrieval
   - Logout functionality
   - Login checking

**Utility Functions:**
- `showAlert(message, type)` - Alert notification
- `formatDate(date)` - Date formatting
- `calculateAverage(uts, uas, tugas)` - Nilai rata-rata

#### **js/dashboard.js** (Dashboard Logic)
- **Size:** ~12 KB
- **Line Count:** ~400+ lines
- **Contains:**

**Initialization:**
- `initDashboard()` - Setup initial dashboard
- `setupEventListeners()` - Attach event handlers
- `updateDashboardStats()` - Update counters
- `showSection(sectionId)` - Switch content sections

**Guru Management Functions:**
- `loadGuruTable()` - Display guru data
- `openAddGuruModal()` - Open add form
- `editGuru(id)` - Open edit form
- `saveGuru()` - Save guru (add/update)
- `deleteGuru(id)` - Delete guru

**Siswa Management Functions:**
- `loadSiswaTable()`
- `openAddSiswaModal()`
- `editSiswa(id)`
- `saveSiswa()`
- `deleteSiswa(id)`

**Nilai Management Functions:**
- `loadNilaiTable()`
- `openAddNilaiModal()`
- `editNilai(id)`
- `saveNilai()`
- `deleteNilai(id)`

**Absensi Management Functions:**
- `loadAbsensiTable()`
- `openAddAbsensiModal()`
- `editAbsensi(id)`
- `saveAbsensi()`
- `deleteAbsensi(id)`
- `getStatusColor(status)` - Color code for status

**Helper Functions:**
- `openModal(modalId)` - Open modal dialog
- `closeModal(modalId)` - Close modal dialog
- `populateSiswaSelects()` - Update dropdown lists
- Event listeners for modal closing

---

### DOCUMENTATION FILES

#### **README.md**
- **Size:** ~4 KB
- **Purpose:** Main project documentation
- **Contains:**
  - Project overview
  - Features list
  - Technology stack
  - File structure
  - Demo accounts
  - Usage instructions
  - Features in detail
  - Browser compatibility

#### **PANDUAN_INSTALASI.md**
- **Size:** ~12 KB
- **Purpose:** Complete installation & usage guide (Indonesian)
- **Contains:**
  - System requirements
  - Installation steps
  - Complete usage guide untuk setiap fitur
  - Data persistence explanation
  - Troubleshooting section
  - Screenshots reference (described)
  - Folder structure
  - Support information

#### **QUICK_START.md**
- **Size:** ~3 KB
- **Purpose:** Quick reference guide untuk new users
- **Contains:**
  - 5-minute setup
  - Quick actions
  - Quick tips
  - Interface legend
  - Reset data instructions
  - FAQ
  - Next steps

#### **CATATAN_DEVELOPER.md**
- **Size:** ~10 KB
- **Purpose:** Developer documentation & technical details
- **Contains:**
  - Architecture overview
  - Code structure explanation
  - Data structure documentation
  - Flow diagrams (text-based)
  - Security considerations
  - Performance optimization notes
  - Testing checklist
  - Future enhancements
  - Known issues & limitations
  - Deployment notes
  - Developer tools guide

#### **PROJECT_COMPLETION.md**
- **Size:** ~8 KB
- **Purpose:** Project checklist & completion status
- **Contains:**
  - Requirements checklist (100% complete)
  - Design & UX checklist
  - Technical implementation checklist
  - File structure verification
  - Security checklist
  - Testing checklist
  - Documentation checklist
  - Known limitations
  - Final status & completion confirmation

---

### CONFIGURATION FILES

#### **.htaccess**
- **Size:** ~0.8 KB
- **Purpose:** Apache server configuration
- **Contains:**
  - mod_rewrite rules
  - Security headers
  - Compression settings
  - Cache control headers

---

## 📊 FILE STATISTICS

| Category | Count | Size |
|----------|-------|------|
| HTML Files | 3 | ~12 KB |
| CSS Files | 1 | ~15 KB |
| JS Files | 2 | ~20 KB |
| Documentation | 5 | ~37 KB |
| Config | 1 | ~0.8 KB |
| **Total** | **12** | **~84.8 KB** |

---

## 🔗 FILE DEPENDENCIES

```
index.html
├── css/style.css
└── js/app.js

login.html
├── css/style.css
└── js/app.js

dashboard.html
├── css/style.css
├── js/app.js
└── js/dashboard.js
```

**LocalStorage Access:**
```
js/app.js
├── DataManager (write/read to localStorage)
└── Session (write/read to sessionStorage)

js/dashboard.js
└── Uses DataManager for all data operations
```

---

## 💾 DATA STORAGE

### LocalStorage Structure
```javascript
{
  "guru": [
    { id, nama, nip, mata_pelajaran, email },
    ...
  ],
  "siswa": [
    { id, nama, nis, kelas, email },
    ...
  ],
  "nilai": [
    { id, siswa_id, mata_pelajaran, uts, uas, tugas },
    ...
  ],
  "absensi": [
    { id, siswa_id, tanggal, status },
    ...
  ],
  "users": [
    { id, username, password, role },
    ...
  ]
}
```

### SessionStorage Structure
```javascript
{
  "currentUser": {
    id: number,
    username: string,
    password: string,
    role: string
  }
}
```

---

## 🎯 IMPORT/REQUIRE RELATIONSHIPS

**app.js Exports:**
- DataManager (class)
- Session (class)
- showAlert (function)
- formatDate (function)
- calculateAverage (function)

**dashboard.js Requires:**
- DataManager from app.js
- Session from app.js
- showAlert from app.js
- formatDate from app.js
- calculateAverage from app.js

---

## 📈 CODE METRICS

### Lines of Code (LOC)
```
index.html:     ~60 lines
login.html:     ~50 lines
dashboard.html: ~250 lines
style.css:      ~450 lines
app.js:         ~300 lines
dashboard.js:   ~400 lines
─────────────────────────
Total:         ~1,510 lines
```

### Functions Count
```
app.js:      ~20 functions/methods
dashboard.js: ~30 functions/methods
─────────────────────────
Total:       ~50+ functions
```

---

## 🚀 DEPLOYMENT FILES

**Files Needed for Deployment:**
```
✓ index.html
✓ login.html
✓ dashboard.html
✓ css/style.css
✓ js/app.js
✓ js/dashboard.js
✓ .htaccess
```

**Documentation (Optional but Recommended):**
```
✓ README.md
✓ PANDUAN_INSTALASI.md
✓ QUICK_START.md
```

**Total Deployment Size:** ~65 KB (minimal, no dependencies)

---

## 📝 NOTES

- **No External Dependencies:** Aplikasi tidak memerlukan library atau framework eksternal
- **No Database Required:** Menggunakan LocalStorage, tidak perlu backend
- **Completely Standalone:** Bisa dijalankan dari folder lokal
- **Single Folder:** Semua file berada di satu folder `tugas quis`
- **No Build Process:** Tidak perlu compile atau build, langsung siap pakai

---

**Total Project Size:** ~85 KB compressed  
**Ready to Deploy:** ✅ YES  
**Production Ready:** ⚠️ Requires backend for production use
