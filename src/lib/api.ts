const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

export interface Student {
  id: string;
  nama: string;
  jenisKelamin?: string;
  tanggalLahir?: string;
  jurusanKelas: string;
  alamat?: string;
  email: string;
  status: string;
  semesterTingkat?: string;
  tahunMasuk?: number;
  nilaiRataRata?: number;
  catatan?: string;
}

// Ambil daftar siswa dengan pagination dan search
export async function getStudentsPaginated({ q = '', page = 1, limit = 5 } = {}) {
  try {
    const params = new URLSearchParams();
    params.set('_page', String(page));
    params.set('_limit', String(limit));
    if (q) params.set('q', q);

    const url = `${BASE_URL}/students?${params.toString()}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const total = Number(res.headers.get('x-total-count') || data.length);

    return { data, total };
  } catch (err: any) {
    throw new Error(`Gagal memuat data: ${err.message}. Pastikan backend berjalan di ${BASE_URL}`);
  }
}

// Ambil satu siswa
export async function getStudent(id: string) {
  try {
    const res = await fetch(`${BASE_URL}/students/${id}`, { cache: 'no-store' });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err: any) {
    throw new Error(`Gagal memuat data siswa: ${err.message}`);
  }
}

// Tambah siswa
export async function createStudent(data: Partial<Student>) {
  try {
    const res = await fetch(`${BASE_URL}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || `HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err: any) {
    throw new Error(`Gagal menambah data: ${err.message}`);
  }
}

// Update siswa
export async function updateStudent(id: string, data: Partial<Student>) {
  try {
    const res = await fetch(`${BASE_URL}/students/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || `HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err: any) {
    throw new Error(`Gagal mengubah data: ${err.message}`);
  }
}

// Hapus siswa
export async function deleteStudent(id: string) {
  try {
    const res = await fetch(`${BASE_URL}/students/${id}`, { method: 'DELETE' });
    if (res.status === 404) return true;
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || `HTTP ${res.status}`);
    }
    return true;
  } catch (err: any) {
    throw new Error(`Gagal menghapus data: ${err.message}`);
  }
}

// Statistik
export async function getStats() {
  try {
    const res = await fetch(`${BASE_URL}/students/stats/summary`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err: any) {
    throw new Error(`Gagal memuat statistik: ${err.message}`);
  }
}
