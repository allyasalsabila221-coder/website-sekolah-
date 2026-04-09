# PANDUAN INSTALASI DAN PENGGUNAAN
## Sistem Informasi Sekolah

### ⚙️ PRASYARAT

Sebelum menjalankan aplikasi, pastikan Anda sudah menginstal:
- XAMPP (atau Apache + PHP)
- Web Browser modern (Chrome, Firefox, Safari, Edge)

### 📦 INSTALASI

#### Langkah 1: Download dan Extract
1. Download file project atau copy ke folder `c:\xampp\htdocs\`
2. Folder harus bernama `tugas quis` (sesuai dengan path saat ini)

#### Langkah 2: Mulai XAMPP
1. Buka XAMPP Control Panel
2. Klik tombol "Start" untuk Apache dan MySQL (MySQL opsional karena aplikasi menggunakan LocalStorage)

#### Langkah 3: Akses Aplikasi
Buka browser dan akses salah satu URL berikut:
- `http://localhost/tugas%20quis/` (dengan encoding spasi)
- `http://localhost/tugas quis/` (direktori dengan spasi)

### 🚀 CARA MENGGUNAKAN

#### A. HALAMAN UTAMA (Index.html)

**Tampilan Pertama:**
- Hero section dengan judul dan deskripsi aplikasi
- 4 stat card menampilkan fitur utama (Guru, Siswa, Nilai, Absensi)
- Informasi lengkap tentang sistem
- Tombol "Mulai Sekarang" untuk ke halaman login

#### B. LOGIN (Login.html)

**Langkah Login:**
1. Klik tombol "Login" dari halaman utama
2. Masukkan username dan password

**Akun Demo yang Tersedia:**
```
Admin:
  Username: admin
  Password: admin123
  Role: admin

Guru:
  Username: guru
  Password: guru123
  Role: guru

Siswa:
  Username: siswa
  Password: siswa123
  Role: siswa
```

**Tips:**
- Akun demo sudah tersedia saat aplikasi pertama kali dibuka
- Gunakan salah satu akun untuk login
- Jika gagal, periksa kembali username dan password

#### C. DASHBOARD (Dashboard.html)

Setelah login berhasil, Anda akan masuk ke dashboard dengan 5 menu utama:

##### 1. **DASBOR (Dashboard)**
- Menampilkan statistik jumlah data
  - Total Guru
  - Total Siswa
  - Total Data Nilai
  - Total Data Absensi
- Informasi pengguna yang sedang login
- Tombol logout di pojok kanan atas

##### 2. **DATA GURU** (👨‍🏫)

**Menambah Guru:**
1. Klik menu "Data Guru" di sidebar
2. Klik tombol "+ Tambah Guru"
3. Isi form:
   - Nama: Masukkan nama guru
   - NIP: Nomor Induk Pegawai
   - Mata Pelajaran: Subjek yang diampu
   - Email: Email guru
4. Klik "Simpan"

**Mengedit Guru:**
1. Cari guru di tabel
2. Klik tombol "Edit" (warna biru)
3. Ubah data yang diperlukan
4. Klik "Simpan"

**Menghapus Guru:**
1. Cari guru di tabel
2. Klik tombol "Hapus" (warna merah)
3. Konfirmasi penghapusan
4. Data akan dihapus

**Tabel Data Guru menampilkan:**
- No urutan
- Nama guru
- NIP
- Mata Pelajaran
- Email
- Tombol aksi (Edit/Hapus)

##### 3. **DATA SISWA** (👨‍🎓)

**Menambah Siswa:**
1. Klik menu "Data Siswa" di sidebar
2. Klik tombol "+ Tambah Siswa"
3. Isi form:
   - Nama: Masukkan nama siswa
   - NIS: Nomor Induk Siswa
   - Kelas: Kelas siswa (contoh: 10A, 10B, 11A)
   - Email: Email siswa
4. Klik "Simpan"

**Mengedit Siswa:**
1. Cari siswa di tabel
2. Klik tombol "Edit"
3. Ubah data yang diperlukan
4. Klik "Simpan"

**Menghapus Siswa:**
1. Cari siswa di tabel
2. Klik tombol "Hapus"
3. Konfirmasi penghapusan

**Tabel Data Siswa menampilkan:**
- No urutan
- Nama siswa
- NIS
- Kelas
- Email
- Tombol aksi

**Catatan:** Saat menambah nilai atau absensi, nama siswa akan otomatis tersedia di dropdown.

##### 4. **DATA NILAI** (📈)

**Menambah Nilai:**
1. Klik menu "Data Nilai" di sidebar
2. Klik tombol "+ Tambah Nilai"
3. Isi form:
   - Pilih Siswa: Dropdown berisi daftar siswa
   - Mata Pelajaran: Nama subjek (contoh: Matematika, Bahasa Indonesia)
   - Nilai UTS: Nilai Ujian Tengah Semester (0-100)
   - Nilai UAS: Nilai Ujian Akhir Semester (0-100)
   - Nilai Tugas: Nilai tugas/penugasan (0-100)
4. Klik "Simpan"

**Mengedit Nilai:**
1. Cari nilai di tabel
2. Klik tombol "Edit"
3. Ubah nilai yang diperlukan
4. Klik "Simpan"

**Menghapus Nilai:**
1. Cari nilai di tabel
2. Klik tombol "Hapus"
3. Konfirmasi penghapusan

**Rumus Perhitungan Rata-rata:**
```
Rata-rata = (UTS × 0.3) + (UAS × 0.3) + (Tugas × 0.4)

Contoh:
UTS: 80, UAS: 90, Tugas: 85
Rata-rata = (80 × 0.3) + (90 × 0.3) + (85 × 0.4)
          = 24 + 27 + 34
          = 85.00
```

**Tabel Data Nilai menampilkan:**
- No urutan
- Nama Siswa
- Mata Pelajaran
- Nilai UTS
- Nilai UAS
- Nilai Tugas
- Rata-rata (otomatis dihitung)
- Tombol aksi

##### 5. **ABSENSI** (📋)

**Menambah Absensi:**
1. Klik menu "Absensi" di sidebar
2. Klik tombol "+ Tambah Absensi"
3. Isi form:
   - Pilih Siswa: Dropdown berisi daftar siswa
   - Tanggal: Tanggal kehadiran (format YYYY-MM-DD)
   - Status: Pilih salah satu:
     - Hadir (hijau)
     - Sakit (oranye)
     - Izin (biru)
     - Alpa (merah)
4. Klik "Simpan"

**Mengedit Absensi:**
1. Cari record absensi di tabel
2. Klik tombol "Edit"
3. Ubah data yang diperlukan
4. Klik "Simpan"

**Menghapus Absensi:**
1. Cari record absensi di tabel
2. Klik tombol "Hapus"
3. Konfirmasi penghapusan

**Tabel Absensi menampilkan:**
- No urutan
- Nama Siswa
- Tanggal
- Status (dengan warna latar berbeda)
- Tombol aksi

**Warna Status:**
- 🟢 Hadir = Hijau
- 🟠 Sakit = Oranye
- 🔵 Izin = Biru
- 🔴 Alpa = Merah

### 💾 PENYIMPANAN DATA

**Bagaimana data disimpan?**
- Semua data disimpan di **LocalStorage** browser
- Data bersifat lokal dan persisten
- Data tidak dihapus sampai Anda menghapus cache browser

**Backup Data:**
Data secara otomatis tersimpan di browser. Untuk backup manual:
1. Buka DevTools (F12 atau Ctrl+Shift+I)
2. Tab Console
3. Salin output dari: `localStorage.getItem('schoolData')`

**Reset Data ke Default:**
Jika ingin mengembalikan data ke contoh awal:
1. Buka DevTools (F12)
2. Tab Console
3. Ketik: `localStorage.removeItem('schoolData')`
4. Tekan Enter
5. Refresh halaman (F5)

### ⚠️ BATASAN & CATATAN PENTING

1. **Data Lokal**: Data hanya tersimpan di browser lokal, bukan di server
2. **Multi-Tab**: Jika membuka di tab berbeda, pastikan sinkronisasi data
3. **Cache Browser**: Jika menghapus cache/cookies, data akan hilang
4. **Session**: Logout akan menghapus session, Anda harus login ulang
5. **Export**: Fitur export belum tersedia (bisa dikembangkan di masa depan)

### 🎨 INTERFACE DESIGN

**Warna Tema:**
- Primary: Purple (#667eea)
- Secondary: Dark (#2c3e50)
- Success: Green (#27ae60)
- Danger: Red (#e74c3c)
- Info: Blue (#3498db)

**Responsive Design:**
- Desktop: Layout penuh dengan sidebar
- Tablet: Layout responsive dengan elemen yang dapat diatur
- Mobile: Menu sidebar dapat disembunyikan (dapat dikembangkan)

### 🔒 KEAMANAN DASAR

Aplikasi ini menggunakan:
- Session storage untuk autentikasi
- Validasi form sederhana
- Konfirmasi dialog untuk aksi berbahaya (hapus)

**Catatan:** Untuk production, implementasikan keamanan yang lebih ketat dengan backend server.

### 📁 STRUKTUR FOLDER

```
tugas quis/
├── index.html              # Halaman utama
├── login.html              # Halaman login
├── dashboard.html          # Halaman dashboard
├── README.md              # Dokumentasi utama
├── PANDUAN_INSTALASI.md  # File ini
├── .htaccess             # Konfigurasi Apache
├── css/
│   └── style.css         # Semua styling CSS
├── js/
│   ├── app.js            # Logika aplikasi & data manager
│   └── dashboard.js      # Logika dashboard
└── data/
    └── (folder untuk data jika dikembangkan dengan backend)
```

### 🐛 TROUBLESHOOTING

**Masalah: Halaman tidak muncul**
- Pastikan XAMPP Apache sudah berjalan
- Cek URL: `http://localhost/tugas%20quis/`
- Clear browser cache (Ctrl+Shift+Delete)

**Masalah: Login gagal**
- Pastikan username dan password benar
- Gunakan akun demo yang sudah disediakan
- Jika masih gagal, reset data (lihat bagian Reset Data)

**Masalah: Data tidak tersimpan**
- Pastikan browser mengizinkan LocalStorage
- Cek apakah mode Private/Incognito aktif (LocalStorage tidak bekerja)
- Cek kapasitas penyimpanan browser

**Masalah: Modal tidak tertutup**
- Klik tombol X di pojok kanan atas modal
- Klik area di luar modal

### 📞 SUPPORT

Untuk bantuan lebih lanjut atau pertanyaan, silakan:
- Periksa README.md untuk informasi umum
- Tinjau kode di js/app.js dan js/dashboard.js

---

**Selamat menggunakan Sistem Informasi Sekolah! 🎓**
