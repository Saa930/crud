# DATA SISWA (Next.js + JSON Server)

  Aplikasi CRUD Data Siswa menggunakan Next.js (App Router) sebagai frontend dan JSON Server sebagai backend.

## Fitur Tambahan
- **Pencarian**: cari berdasarkan nama/jurusan/email dengan query `?q=`.
- **Paginasi**: 5 data per halaman, tombol `Previous`/`Next`.
- **Validasi Form**: semua field wajib diisi, email harus valid.
- **Toast Notifikasi**: sukses/gagal (react-hot-toast).
- **Dark Mode**: toggle tema pada pojok kanan atas.

  ## Menjalankan Lokal
  1. Install dependensi:
  ```bash
  npm install
  ```
  2. Jalankan JSON Server dan Next.js secara bersamaan:
  ```bash
  npm run dev:all
  ```
  3. Akses:
  - Frontend: http://localhost:3000
  - Backend: http://localhost:5000/students

  ## Endpoints JSON Server
  - GET    /students
  - GET    /students/:id
  - POST   /students
  - PUT    /students/:id
  - DELETE /students/:id

  ## Format Data
  ```json
  {
    "id": 1,
    "nama": "Contoh",
    "jurusan": "Informatika",
    "email": "contoh@example.com"
  }
  ```

  ## Cara Menguji Fitur Baru
- **Pencarian**: gunakan input cari di halaman utama atau tambahkan `?q=kata` ke URL. Contoh: `http://localhost:3000/?q=info`.
- **Paginasi**: gunakan tombol `Previous`/`Next`. Perhatikan indikator "Halaman X dari Y".
- **Tambah**: klik `+ Tambah`, isi semua field, submit. Lihat toast sukses dan data muncul pada tabel.
- **Ubah**: klik `Ubah`, edit field, simpan. Lihat toast sukses dan data ter-update.
- **Hapus**: klik `Hapus`, konfirmasi. Lihat toast hasil dan baris hilang.
- **Dark Mode**: klik tombol `☼ Light`/`☾ Dark` di header.

  ## Catatan
  - Port: Next.js di 3000, JSON Server di 5000.
  - Jika port 5000 terpakai, ubah script `server` di `package.json` dan `BASE_URL` di `lib/api.js`.
