import Link from 'next/link';
import StudentForm from '@/src/components/StudentForm';

export default function NewStudentPage() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 600 }}>Tambah Siswa Baru</h2>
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
        <StudentForm />
      </div>
    </div>
  );
}
