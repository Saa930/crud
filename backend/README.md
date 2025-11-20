# Backend Python (Flask) untuk DATA SISWA

Backend REST API menggunakan Flask + SQLite untuk aplikasi manajemen data siswa.

## Instalasi

1. Pastikan Python 3.8+ terinstal
2. Install dependencies:
```bash
pip install -r requirements.txt
```

## Menjalankan Server

```bash
python app.py
```

Server akan berjalan di: **http://localhost:5000**

## API Endpoints

### Health Check
- `GET /health` - Cek status backend

### CRUD Siswa
- `GET /students` - Ambil daftar siswa (support pagination & search)
  - Query params: 
    - `q` (search keyword)
    - `_page` (page number, default: 1)
    - `_limit` (items per page, default: 5)
  - Response headers: `X-Total-Count` (total records)
  
- `GET /students/:id` - Ambil detail satu siswa
- `POST /students` - Tambah siswa baru
  - Body: JSON dengan field `id`, `nama`, `email`, dll
  - Validasi: `id` wajib dan harus unik
  
- `PUT /students/:id` - Update data siswa
  - Body: JSON dengan field yang ingin diupdate
  
- `DELETE /students/:id` - Hapus siswa
  - Response: 204 No Content

### Statistik & Export
- `GET /students/stats/summary` - Statistik siswa
  - Response: total siswa, per status, per jurusan, rata-rata nilai
  
- `GET /students/export` - Export semua data ke CSV
  - Response: File CSV untuk download

## Database Schema

SQLite (`students.db`) dengan tabel `students`:

| Field | Type | Description |
|-------|------|-------------|
| id | TEXT | PRIMARY KEY, NIS siswa |
| nama | TEXT | Nama lengkap (required) |
| jenisKelamin | TEXT | Laki-laki / Perempuan |
| tanggalLahir | TEXT | Format: YYYY-MM-DD |
| jurusanKelas | TEXT | Contoh: "Informatika / XII RPL" |
| alamat | TEXT | Alamat lengkap |
| email | TEXT | Email (required) |
| status | TEXT | Aktif / Nonaktif / Lulus |
| semesterTingkat | TEXT | Contoh: "Semester 5 / Kelas XII" |
| tahunMasuk | INTEGER | Tahun masuk sekolah |
| nilaiRataRata | REAL | Nilai rata-rata siswa |
| catatan | TEXT | Catatan tambahan |

Data awal (2 siswa) otomatis dibuat saat pertama kali dijalankan.

## Contoh Request

### Tambah Siswa
```bash
curl -X POST http://localhost:5000/students \
  -H "Content-Type: application/json" \
  -d '{
    "id": "2024003",
    "nama": "Ahmad Fauzi",
    "jenisKelamin": "Laki-laki",
    "email": "ahmad@example.com",
    "jurusanKelas": "Informatika / XII RPL",
    "status": "Aktif"
  }'
```

### Cari Siswa
```bash
curl "http://localhost:5000/students?q=ahmad&_page=1&_limit=10"
```

### Statistik
```bash
curl http://localhost:5000/students/stats/summary
```

## Error Handling

Backend mengembalikan JSON error dengan format:
```json
{
  "error": "Pesan error"
}
```

Status codes:
- 200: Success
- 201: Created
- 204: No Content (untuk DELETE)
- 400: Bad Request (validasi gagal)
- 404: Not Found
- 500: Internal Server Error

## CORS

CORS sudah diaktifkan untuk semua origin, cocok untuk development. Untuk production, sebaiknya batasi origin yang diizinkan.

## Development

- Debug mode: ON (auto-reload saat file berubah)
- Database: SQLite (file `students.db`)
- Port: 5000

## Production Deployment

Untuk production, gunakan WSGI server seperti Gunicorn:

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```
