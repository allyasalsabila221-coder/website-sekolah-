# Sistem Informasi Sekolah

Sistem Informasi Sekolah adalah aplikasi web yang dirancang untuk mengelola data sekolah secara terpadu dan efisien.

## Fitur Utama

✅ **Halaman Utama** - Tampilan awal website dengan informasi dan fitur sistem
✅ **Login** - Sistem autentikasi dengan role-based access control
✅ **Dashboard** - Dasbor utama dengan statistik data
✅ **Data Guru** - Kelola informasi guru (Tambah, Edit, Hapus)
✅ **Data Siswa** - Kelola informasi siswa (Tambah, Edit, Hapus)
✅ **Data Nilai** - Input dan kelola nilai siswa dari berbagai mata pelajaran
✅ **Absensi** - Rekam kehadiran siswa dengan status yang beragam

## Teknologi yang Digunakan

- **HTML5** - Struktur halaman
- **CSS3** - Styling dan responsive design
- **JavaScript (Vanilla)** - Logika aplikasi dan manipulasi DOM
- **LocalStorage** - Penyimpanan data lokal di browser

## Struktur File

```
tugas quis/
├── index.html           # Halaman utama/welcome
├── login.html           # Halaman login
├── dashboard.html       # Halaman dashboard
├── css/
│   └── style.css        # File CSS utama
└── js/
    ├── app.js           # Logika aplikasi & data manager
    └── dashboard.js     # Logika dashboard
```

## Akun Demo

Sistem menyediakan 3 akun demo untuk testing:

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | Admin |
| guru | guru123 | Guru |
| siswa | siswa123 | Siswa |

## Cara Penggunaan

### 1. Setup
- Copy folder `tugas quis` ke direktori `c:\xampp\htdocs\`
- Pastikan XAMPP sudah berjalan

### 2. Akses Aplikasi
- Buka browser dan akses: `http://localhost/tugas%20quis/` atau `http://localhost/tugas quis/`
- Anda akan dibawa ke halaman utama (index.html)

### 3. Login
- Klik tombol "Login" atau "Mulai Sekarang"
- Gunakan salah satu akun demo di atas
- Anda akan diarahkan ke dashboard

### 4. Kelola Data
Setelah login, Anda dapat:
- Melihat statistik di dashboard
- Menambah, mengedit, dan menghapus data guru
- Menambah, mengedit, dan menghapus data siswa
- Input nilai siswa untuk berbagai mata pelajaran
- Mencatat absensi siswa dengan status (Hadir, Sakit, Izin, Alpa)

## Fitur Detail

### Dashboard
- Menampilkan jumlah data guru, siswa, nilai, dan absensi
- Informasi pengguna yang sedang login
- Quick access ke semua menu utama

### Data Guru
- Kelola nama, NIP, mata pelajaran, dan email guru
- CRUD (Create, Read, Update, Delete) lengkap

### Data Siswa
- Kelola nama, NIS, kelas, dan email siswa
- CRUD lengkap

### Data Nilai
- Input nilai UTS, UAS, dan Tugas
- Otomatis menghitung rata-rata dengan formula: (UTS×0.3) + (UAS×0.3) + (Tugas×0.4)
- Validasi nilai 0-100

### Absensi
- Catat kehadiran dengan status: Hadir, Sakit, Izin, Alpa
- Berwarna berbeda untuk setiap status
- Per tanggal dan per siswa

## Penyimpanan Data

Semua data disimpan di **LocalStorage** browser, sehingga:
- ✅ Data persisten selama browser tidak dihapus cache
- ✅ Tidak memerlukan database server
- ✅ Akses cepat tanpa koneksi internet

**Note:** Data akan hilang jika cache browser dihapus. Untuk backup, data disimpan dalam format JSON.

## Keamanan

- Username dan password disimpan di LocalStorage (untuk demo)
- Sistem cek session untuk mencegah akses langsung ke dashboard
- Logout akan menghapus session yang aktif

## Responsive Design

Website ini responsive dan dapat diakses dari:
- ✅ Desktop/Laptop
- ✅ Tablet
- ✅ Mobile Phone

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Catatan Penting

1. **Data Lokal**: Data hanya tersimpan di browser lokal (LocalStorage)
2. **First Load**: Saat pertama kali membuka aplikasi, data sample akan dimuat otomatis
3. **Session**: Anda akan logout otomatis jika menutup tab/browser
4. **Reset Data**: Untuk reset data, buka DevTools Console dan jalankan:
   ```javascript
   localStorage.removeItem('schoolData');
   location.reload();
   ```

## Pengembangan Lebih Lanjut

Untuk upgrade ke sistem yang lebih advanced:
- Tambahkan backend (PHP, Node.js, Python)
- Implementasikan database (MySQL, PostgreSQL)
- Tambahkan fitur export ke PDF/Excel
- Implementasikan sistem notifikasi
- Tambahkan dashboard analytics yang lebih kompleks

## Support & Feedback

Jika ada pertanyaan atau saran untuk pengembangan lebih lanjut, silakan hubungi tim pengembang.

---

**Version:** 1.0  
**Last Updated:** April 2025  
**Author:** Tim Pengembang Sistem Informasi Sekolah
