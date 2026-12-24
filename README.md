# FleetTrack Backend — REST API Logistik & Manajemen Armada

Backend REST API untuk sistem terpadu **FleetTrack** (Proyek Pengembangan Web Service / PWS & API untuk Aplikasi Mobile Android PAM 2026).  
Penyusun: **Al-Bukhari Insan Kamil** — Universitas Muhammadiyah Yogyakarta.

---

## Teknologi Inti

- **Runtime & Framework:** Node.js + Express.js (arsitektur MVC)
- **Database & ORM:** PostgreSQL (Supabase) + Sequelize ORM (`pg`, `pg-hstore`)
- **Keamanan & Autentikasi:** `bcryptjs` + JWT (`access_token` ±15 menit & `refresh_token` 7 hari)
- **Upload Foto Struk:** Multer + Supabase Storage *(tahap fitur biaya)*
- **Dokumentasi API:** Swagger / OpenAPI di `/api-docs` dengan Bearer Token *(tahap dokumentasi)*
- **Deployment:** Serverless Vercel (`api/index.js` + `vercel.json`)
- **Format Respons Standar SRS:** `{ "status": "success | error", "message": "...", "data": ... }`

---

## Struktur Direktori

```text
backend/
├── api/
│   └── index.js            # Entry point serverless Vercel
├── src/
│   ├── config/
│   │   └── database.js     # Koneksi Sequelize ke PostgreSQL Supabase (SSL + pool serverless)
│   ├── controllers/        # Handler request/response per modul
│   ├── middlewares/        # Auth JWT, RBAC role, upload Multer, dll.
│   ├── models/             # 6 model Sequelize & relasi ERD sesuai SRS
│   ├── routes/             # Definisi endpoint /api/*
│   ├── utils/
│   │   └── response.js     # Helper respons standar { status, message, data }
│   ├── app.js              # Setup Express, CORS, JSON parser, /api/health, error handler
│   └── server.js           # Entry point server lokal
├── .env.example            # Template environment variables
├── .gitignore
├── package.json
├── vercel.json             # Rewrite routing ke api/index.js
└── README.md
```

---

## Menjalankan Secara Lokal

1. Salin `.env.example` menjadi `.env` dan isi kredensial database Supabase & secret JWT.
2. Pasang dependency:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Uji kesehatan server dan koneksi database:
   ```text
   GET http://localhost:3000/api/health
   ```

---

## Checklist 8 Fitur FleetTrack (Sesuai SRS v0.5)

| No | Fitur Utama | Kode SRS | Status Backend | Status Swagger |
| --- | --- | --- | --- | --- |
| 1 | Autentikasi & Manajemen Sesi (Register, Login, Refresh JWT, Logout) | `REQ-AUTH-1..8` | [ ] Belum dimulai | [ ] Belum dimulai |
| 2 | Dashboard Ringkasan (Rekap Dispatcher & Driver) | `REQ-DSH-1..3` | [ ] Belum dimulai | [ ] Belum dimulai |
| 3 | Manajemen Armada Kendaraan (CRUDS `kendaraan`) | `REQ-ARM-1..5` | [ ] Belum dimulai | [ ] Belum dimulai |
| 4 | Manajemen Order Pengiriman (CRUDS `pengiriman`) | `REQ-PGR-1..6` | [ ] Belum dimulai | [ ] Belum dimulai |
| 5 | Manajemen Penugasan Armada (CRUDS `penugasan_armada`) | `REQ-TGS-1..5` | [ ] Belum dimulai | [ ] Belum dimulai |
| 6 | Pencatatan Biaya Operasional BBM & Tol + Upload Struk (`log_biaya_operasional`) | `REQ-BYA-1..6` | [ ] Belum dimulai | [ ] Belum dimulai |
| 7 | Jadwal Servis Berkala (CRUDS `jadwal_servis`) | `REQ-SRV-1..5` | [ ] Belum dimulai | [ ] Belum dimulai |
| 8 | Penyimpanan File Lokal (Galeri Struk & Ekspor `.txt`/`.csv`) | `REQ-FIL-1..4` | N/A (Mobile-only) | N/A |

---

## Log Progres Mingguan (Pertemuan 9–16)

- [x] **Pertemuan 9:** Inisialisasi proyek Node.js/Express (MVC), konfigurasi koneksi Sequelize ke PostgreSQL Supabase (SSL + pool serverless), helper respons `{ status, message, data }`, endpoint `GET /api/health`, global error handler, dan konfigurasi deployment Vercel.
- [ ] **Pertemuan 10:** Implementasi 6 model Sequelize & relasi ERD sesuai SRS + modul Autentikasi JWT (`register`, `login`, `refresh`, `logout`) dan middleware RBAC (`dispatcher`/`driver`).
- [ ] **Pertemuan 11:** Implementasi CRUDS Manajemen Armada Kendaraan (`/api/kendaraan`) dan Manajemen Order Pengiriman (`/api/pengiriman`).
- [ ] **Pertemuan 12:** Implementasi CRUDS Manajemen Penugasan Armada (`/api/penugasan`) beserta validasi status armada & filter per driver.
- [ ] **Pertemuan 13:** Implementasi CRUDS Pencatatan Biaya Operasional (`/api/biaya`) dengan upload multipart Multer + Supabase Storage & verifikasi Dispatcher.
- [ ] **Pertemuan 14:** Implementasi CRUDS Jadwal Servis Berkala (`/api/servis`) dan dukungan ringkasan Dashboard.
- [ ] **Pertemuan 15:** Dokumentasi lengkap Swagger/OpenAPI di `/api-docs` (dengan Bearer Auth JWT) dan deployment ke Vercel.
- [ ] **Pertemuan 16:** Pengujian integrasi end-to-end dengan aplikasi Android FleetTrack (`fleetrack/`), uji skenario dua peran, uji kedaluwarsa token, dan finalisasi dokumentasi.
