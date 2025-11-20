const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

// Ambil semua mahasiswa (tanpa paginasi) – dipertahankan untuk kompatibilitas
export async function getStudents() {
  try {
    const res = await fetch(`${BASE_URL}/students`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  } catch (err) {
    throw new Error(`Gagal memuat data: ${err.message}. Pastikan JSON Server berjalan di ${BASE_URL}`);
  }
}

// Ambil mahasiswa dengan paginasi dan pencarian
// Menggunakan query bawaan JSON Server: _page, _limit, q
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
    const totalHeader = res.headers.get('x-total-count');
    const total = totalHeader ? Number(totalHeader) : data.length;

    return { data, total };
  } catch (err) {
    throw new Error(`Gagal memuat data: ${err.message}. Pastikan JSON Server berjalan di ${BASE_URL}`);
  }
}

export async function getStudent(id) {
  try {
    // Coba akses langsung
    let res = await fetch(`${BASE_URL}/students/${id}`, { cache: 'no-store' });
    if (res.status === 404) {
      // Fallback: cari via query untuk menangani kasus ID bertipe string/angka
      const q1 = await fetch(`${BASE_URL}/students?id=${encodeURIComponent(id)}`, { cache: 'no-store' });
      if (q1.ok) {
        const arr = await q1.json();
        return arr[0] || null;
      }
      return null;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  } catch (err) {
    throw new Error(`Gagal memuat data siswa: ${err.message}`);
  }
}

export async function createStudent(data) {
  try {
    // Backend Python sudah handle validasi ID dan duplikasi
    const res = await fetch(`${BASE_URL}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || `HTTP ${res.status}`);
    }
    return res.json();
  } catch (err) {
    throw new Error(`Gagal menambah data: ${err.message}`);
  }
}

export async function updateStudent(id, data) {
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
    return res.json();
  } catch (err) {
    throw new Error(`Gagal mengubah data: ${err.message}`);
  }
}

export async function deleteStudent(id) {
  try {
    const res = await fetch(`${BASE_URL}/students/${id}`, { method: 'DELETE' });
    if (res.status === 404) return true; // Sudah terhapus
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || `HTTP ${res.status}`);
    }
    return true;
  } catch (err) {
    throw new Error(`Gagal menghapus data: ${err.message}`);
  }
}
