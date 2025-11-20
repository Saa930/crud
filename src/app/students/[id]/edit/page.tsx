import Link from 'next/link';
import StudentForm from '@/src/components/StudentForm';
import { getStudent } from '@/src/lib/api';

export const dynamic = 'force-dynamic';

export default async function EditStudentPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const student = await getStudent(decodeURIComponent(id));

  if (!student) {
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 24, fontWeight: 600 }}>Data Tidak Ditemukan</h2>
          <Link 
            href="/"
            style={{ 
              padding: '8px 16px', 
              border: '1px solid #e2e8f0',
              borderRadius: 8,
              textDecoration: 'none',
              color: '#0f172a'
            }}
          >
            ← Kembali
          </Link>
        </div>
        
        <div style={{ background: '#fee2e2', padding: 24, borderRadius: 12, color: '#991b1b' }}>
          <p>Siswa dengan ID/NIS <strong>{decodeURIComponent(id)}</strong> tidak ditemukan.</p>
          <p style={{ marginTop: 8 }}>Pastikan backend Python berjalan dan ID/NIS benar.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 600 }}>Ubah Data Siswa</h2>
        <Link 
          href="/"
          style={{ 
            padding: '8px 16px', 
            border: '1px solid #e2e8f0',
            borderRadius: 8,
            textDecoration: 'none',
            color: '#0f172a'
          }}
        >
          ← Kembali
        </Link>
      </div>
      
      <div style={{ background: 'white', padding: 24, borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <StudentForm initialData={student} />
      </div>
    </div>
  );
}
