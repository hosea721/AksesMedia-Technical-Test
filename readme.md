# Project Hosea Test

Panduan singkat instalasi dan menjalankan aplikasi (backend + frontend).

## Prasyarat
- Node.js dan npm terpasang (disarankan Node 16+)
- PostgreSQL berjalan di mesin lokal

## Struktur singkat
- Backend: [akses](akses)
- Frontend: [frontend](frontend)

## Konfigurasi database
Default koneksi database diset di [akses/config/database.js](akses/config/database.js). Nilai default:

- database: `attendance_db`
- user: `postgres`
- password: `123`
- host: `localhost`

Jika perlu ubah konfigurasi tersebut langsung di file atau sesuaikan dengan pengaturan environment Anda.

File SQL untuk membuat tabel dan sample data ada di [akses/db.sql](akses/db.sql). Untuk membuat database dan menjalankan SQL:

```bash
# buat database (contoh menggunakan psql)
createdb attendance_db
psql -d attendance_db -f akses/db.sql
```

## Menjalankan Backend
1. Masuk ke folder backend:

```bash
cd akses
```
2. Install dependensi:

```bash
npm install
```
3. Jalankan server:

```bash
node server.js
```

Server akan berjalan di http://localhost:3000

## Menjalankan Frontend
1. Masuk ke folder frontend:

```bash
cd frontend
```
2. Install dependensi:

```bash
npm install
```
3. Jalankan development server:

```bash
npm run dev
```

Frontend (Vite) default tersedia di http://localhost:5173 dan dihubungkan ke backend pada origin tersebut.




