'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createStudent, updateStudent } from '@/lib/api';
import toast from 'react-hot-toast';

export default function StudentForm({ initialData }) {
  const router = useRouter();
  const [form, setForm] = useState({
    id: initialData?.id ?? '',
    nama: initialData?.nama || '',
    jenisKelamin: initialData?.jenisKelamin || '',
    tanggalLahir: initialData?.tanggalLahir || '',
    jurusan: initialData?.jurusan || '',
    alamat: initialData?.alamat || '',
    email: initialData?.email || '',
    status: initialData?.status || 'Aktif',
    semester: initialData?.semester || '',
    tahunMasuk: initialData?.tahunMasuk || '',
    nilaiRataRata: initialData?.nilaiRataRata || '',
    catatan: initialData?.catatan || '',
  });
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(initialData?.id);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      if (!isEdit && String(form.id).trim() === '') {
        throw new Error('ID/NIS wajib diisi');
      }
      if (!form.nama.trim() || !form.jurusan.trim() || !form.email.trim()) {
        throw new Error('Semua field wajib diisi');
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
      if (!emailOk) throw new Error('Format email tidak valid');

      const t = toast.loading(isEdit ? 'Menyimpan perubahan...' : 'Menambah data...');
      if (isEdit) {
        await updateStudent(initialData.id, form);
        toast.success('Perubahan disimpan', { id: t });
      } else {
        await createStudent(form);
        toast.success('Data berhasil ditambahkan', { id: t });
      }
      router.push('/');
      router.refresh();
    } catch (err) {
      toast.error(err.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="grid" style={{gridTemplateColumns:'1fr 2fr', gap:12}}>
        <div className="field">
          <label htmlFor="id">ID / NIS</label>
          <input
            id="id"
            name="id"
            type="text"
            placeholder="Contoh: 202501001"
            value={form.id}
            onChange={onChange}
            disabled={isEdit}
            required={!isEdit}
          />
        </div>
        <div className="field">
          <label htmlFor="nama">Nama Lengkap</label>
          <input
            id="nama"
            name="nama"
            type="text"
            placeholder="Nama lengkap"
            value={form.nama}
            onChange={onChange}
            required
          />
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:12}}>
        <div className="field">
          <label htmlFor="jenisKelamin">Jenis Kelamin</label>
          <select id="jenisKelamin" name="jenisKelamin" value={form.jenisKelamin} onChange={onChange}>
            <option value="">Pilih</option>
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="tanggalLahir">Tanggal Lahir</label>
          <input id="tanggalLahir" name="tanggalLahir" type="date" value={form.tanggalLahir} onChange={onChange} />
        </div>
        <label htmlFor="jurusan">Jurusan</label>
        <input
          id="jurusan"
          name="jurusan"
          type="text"
          placeholder="Contoh: Informatika"
          value={form.jurusan}
          onChange={onChange}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="nama@contoh.com"
          value={form.email}
          onChange={onChange}
          required
        />
        <div className="helper">Gunakan email aktif dan valid.</div>
      </div>

      <div className="actions" style={{ marginTop: 12 }}>
        <button className="btn" type="button" onClick={() => router.push('/')}>Batal</button>
        <button className="btn primary" type="submit" disabled={loading}>
          {loading ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah'}
        </button>
      </div>
    </form>
  );
}
