'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { createStudent, updateStudent, type Student } from '@/src/lib/api';

interface StudentFormProps {
  initialData?: Student;
}

export default function StudentForm({ initialData }: StudentFormProps) {
  const router = useRouter();
  const isEdit = Boolean(initialData?.id);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    id: initialData?.id ?? '',
    nama: initialData?.nama || '',
    jenisKelamin: initialData?.jenisKelamin || '',
    tanggalLahir: initialData?.tanggalLahir || '',
    jurusanKelas: initialData?.jurusanKelas || '',
    alamat: initialData?.alamat || '',
    email: initialData?.email || '',
    status: initialData?.status || 'Aktif',
    semesterTingkat: initialData?.semesterTingkat || '',
    tahunMasuk: initialData?.tahunMasuk || '',
    nilaiRataRata: initialData?.nilaiRataRata || '',
    catatan: initialData?.catatan || '',
  });

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (!isEdit && String(form.id).trim() === '') {
        throw new Error('ID/NIS wajib diisi');
      }
      if (!form.nama.trim() || !form.jurusanKelas.trim() || !form.email.trim()) {
        throw new Error('Nama, Jurusan/Kelas, dan Email wajib diisi');
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
      if (!emailOk) throw new Error('Format email tidak valid');

      const t = toast.loading(isEdit ? 'Menyimpan perubahan...' : 'Menambah data...');
      
      const data = {
        ...form,
        tahunMasuk: form.tahunMasuk ? Number(form.tahunMasuk) : undefined,
        nilaiRataRata: form.nilaiRataRata ? Number(form.nilaiRataRata) : undefined,
      };

      if (isEdit && initialData) {
        await updateStudent(initialData.id, data);
        toast.success('Perubahan disimpan', { id: t });
      } else {
        await createStudent(data);
        toast.success('Data berhasil ditambahkan', { id: t });
      }
      router.push('/');
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 8,
    border: '1px solid #e2e8f0',
    fontSize: 14,
  };

  const labelStyle = {
    display: 'block',
    marginBottom: 6,
    fontSize: 13,
    fontWeight: 500,
    color: '#64748b',
  };

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 800, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label htmlFor="id" style={labelStyle}>ID / NIS *</label>
          <input
            id="id"
            name="id"
            type="text"
            placeholder="Contoh: 2024001"
            value={form.id}
            onChange={onChange}
            disabled={isEdit}
            required={!isEdit}
            style={{ ...inputStyle, background: isEdit ? '#f1f5f9' : 'white' }}
          />
        </div>
        <div>
          <label htmlFor="nama" style={labelStyle}>Nama Lengkap *</label>
          <input
            id="nama"
            name="nama"
            type="text"
            placeholder="Nama lengkap siswa"
            value={form.nama}
            onChange={onChange}
            required
            style={inputStyle}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label htmlFor="jenisKelamin" style={labelStyle}>Jenis Kelamin</label>
          <select id="jenisKelamin" name="jenisKelamin" value={form.jenisKelamin} onChange={onChange} style={inputStyle}>
            <option value="">Pilih</option>
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
        </div>
        <div>
          <label htmlFor="tanggalLahir" style={labelStyle}>Tanggal Lahir</label>
          <input id="tanggalLahir" name="tanggalLahir" type="date" value={form.tanggalLahir} onChange={onChange} style={inputStyle} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label htmlFor="jurusanKelas" style={labelStyle}>Jurusan / Kelas *</label>
          <input id="jurusanKelas" name="jurusanKelas" type="text" placeholder="Informatika / XII RPL" value={form.jurusanKelas} onChange={onChange} required style={inputStyle} />
        </div>
        <div>
          <label htmlFor="semesterTingkat" style={labelStyle}>Semester / Tingkat</label>
          <input id="semesterTingkat" name="semesterTingkat" type="text" placeholder="Semester 5 / Kelas XII" value={form.semesterTingkat} onChange={onChange} style={inputStyle} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label htmlFor="tahunMasuk" style={labelStyle}>Tahun Masuk</label>
          <input id="tahunMasuk" name="tahunMasuk" type="number" placeholder="2025" value={form.tahunMasuk} onChange={onChange} style={inputStyle} />
        </div>
        <div>
          <label htmlFor="nilaiRataRata" style={labelStyle}>Nilai Rata-rata</label>
          <input id="nilaiRataRata" name="nilaiRataRata" type="number" step="0.01" placeholder="85.5" value={form.nilaiRataRata} onChange={onChange} style={inputStyle} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label htmlFor="alamat" style={labelStyle}>Alamat</label>
          <input id="alamat" name="alamat" type="text" placeholder="Alamat lengkap" value={form.alamat} onChange={onChange} style={inputStyle} />
        </div>
        <div>
          <label htmlFor="email" style={labelStyle}>Email *</label>
          <input id="email" name="email" type="email" placeholder="nama@contoh.com" value={form.email} onChange={onChange} required style={inputStyle} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 16, marginBottom: 24 }}>
        <div>
          <label htmlFor="status" style={labelStyle}>Status</label>
          <select id="status" name="status" value={form.status} onChange={onChange} style={inputStyle}>
            <option>Aktif</option>
            <option>Nonaktif</option>
            <option>Lulus</option>
          </select>
        </div>
        <div>
          <label htmlFor="catatan" style={labelStyle}>Catatan / Keterangan</label>
          <input id="catatan" name="catatan" type="text" placeholder="Catatan tambahan" value={form.catatan} onChange={onChange} style={inputStyle} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
        <button 
          type="button" 
          onClick={() => router.back()}
          style={{ 
            padding: '10px 20px', 
            border: '1px solid #e2e8f0',
            background: 'white',
            borderRadius: 8,
            cursor: 'pointer'
          }}
        >
          Batal
        </button>
        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            background: loading ? '#94a3b8' : '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Siswa'}
        </button>
      </div>
    </form>
  );
}
