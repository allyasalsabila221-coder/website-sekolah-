# ⚡ QUICK START GUIDE
## Sistem Informasi Sekolah

### 🎯 5 MENIT SETUP

#### 1. Buka Browser
```
http://localhost/tugas%20quis/
```

#### 2. Klik "Mulai Sekarang" atau "Login"

#### 3. Login dengan Akun Demo
| Gunakan | Untuk |
|---------|-------|
| `admin` / `admin123` | Akses penuh |
| `guru` / `guru123` | Login guru |
| `siswa` / `siswa123` | Login siswa |

#### 4. Anda Sudah di Dashboard! ✓

---

### 📊 QUICK ACTIONS

**Tambah Data:**
- Guru: Menu Guru → "+ Tambah Guru"
- Siswa: Menu Siswa → "+ Tambah Siswa"
- Nilai: Menu Nilai → "+ Tambah Nilai"
- Absensi: Menu Absensi → "+ Tambah Absensi"

**Edit Data:**
- Cari di tabel
- Klik tombol "Edit" (biru)
- Ubah data
- Klik "Simpan"

**Hapus Data:**
- Cari di tabel
- Klik tombol "Hapus" (merah)
- Konfirmasi
- Done!

---

### 💡 QUICK TIPS

✅ **Cara Cepat Tambah Siswa:**
1. Klik "Data Siswa"
2. "+ Tambah Siswa"
3. Isi nama, NIS, kelas, email
4. Simpan

✅ **Cara Input Nilai:**
1. Klik "Data Nilai"
2. "+ Tambah Nilai"
3. Pilih siswa
4. Isi mata pelajaran dan nilai (UTS, UAS, Tugas)
5. Rata-rata otomatis dihitung!

✅ **Cara Input Absensi:**
1. Klik "Absensi"
2. "+ Tambah Absensi"
3. Pilih siswa dan tanggal
4. Pilih status: Hadir/Sakit/Izin/Alpa
5. Simpan

---

### 🎨 INTERFACE LEGEND

| Icon | Tombol | Fungsi |
|------|--------|--------|
| 📊 | Dashboard | Lihat statistik |
| 👨‍🏫 | Data Guru | Kelola guru |
| 👨‍🎓 | Data Siswa | Kelola siswa |
| 📈 | Data Nilai | Input nilai |
| 📋 | Absensi | Catat kehadiran |

| Warna | Tombol | Aksi |
|-------|--------|------|
| 🟢 Hijau | Success | Tambah data |
| 🔵 Biru | Edit | Edit data |
| 🔴 Merah | Hapus | Hapus data |

---

### 🔄 RESET DATA

Jika ingin kembali ke data contoh:

**Cara 1: Via Browser Console**
1. Tekan `F12` (buka DevTools)
2. Klik tab "Console"
3. Ketik:
```javascript
localStorage.removeItem('schoolData');
location.reload();
```
4. Tekan Enter
5. Data reset! ✓

**Cara 2: Manual**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Refresh halaman

---

### ❓ FREQUENTLY ASKED

**Q: Data saya hilang?**
A: Data disimpan di browser lokal. Jika hapus cache, data hilang. Gunakan reset data cara di atas.

**Q: Bisa akses dari perangkat lain?**
A: Tidak, data hanya di browser lokal. Perlu backend untuk sinkronisasi.

**Q: Bisa print/export?**
A: Belum, tapi bisa dikembangkan. Untuk sekarang, screenshot atau copy tabel manual.

**Q: Berapa banyak data yang bisa disimpan?**
A: Browser biasanya support ~5MB LocalStorage. Cukup untuk ribuan records.

**Q: Logout dan login lagi, data masih ada?**
A: Ya, data tersimpan di LocalStorage, bukan di session.

---

### 📞 NEXT STEPS

1. **Explore** - Coba semua fitur
2. **Add Data** - Masukkan data sekolah Anda
3. **Test CRUD** - Tambah, edit, hapus untuk familiarize
4. **Read Docs** - Lihat README.md untuk detail lebih

---

### 📁 FILE STRUCTURE

```
tugas quis/
├── index.html           ← Mulai dari sini
├── login.html           
├── dashboard.html       
├── css/style.css        
└── js/
    ├── app.js           
    └── dashboard.js     
```

---

### 🚀 YOU'RE READY!

Selamat! Anda sudah siap menggunakan Sistem Informasi Sekolah.

Nikmati dan jangan ragu untuk explore semua fitur! 🎓

---

**Need Help?** Baca PANDUAN_INSTALASI.md untuk guide lengkap
