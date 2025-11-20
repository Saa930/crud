import Link from 'next/link';
import { getStudentsPaginated } from '@/src/lib/api';
import DeleteButton from '@/src/components/DeleteButton';

export const dynamic = 'force-dynamic';

export default async function Home({ searchParams }: { searchParams: { q?: string; page?: string } }) {
  const q = searchParams?.q || '';
  const page = Number(searchParams?.page) || 1;
  const limit = 10;

  let students: any[] = [];
  let total = 0;
  let error = '';

  try {
    const result = await getStudentsPaginated({ q, page, limit });
    students = result.data;
    total = result.total;
  } catch (err: any) {
    error = err.message;
  }

  const totalPages = Math.max(1, Math.ceil(total / limit));

  const buildUrl = (nextPage: number) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    params.set('page', String(nextPage));
    return `/?${params.toString()}`;
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <form action="/" method="get" style={{ display: 'flex', gap: 8, flex: 1 }}>
          <input 
            type="text" 
            name="q" 
            placeholder="Cari NIS, nama, jurusan, email..." 
            defaultValue={q}
            style={{ 
              flex: 1, 
              padding: '10px 12px', 
              borderRadius: 8, 
              border: '1px solid #e2e8f0' 
            }}
          />
          <button 
            type="submit"
            style={{ 
              padding: '10px 20px', 
              background: '#64748b', 
              color: 'white', 
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer'
            }}
          >
            Cari
          </button>
        </form>
        <Link 
          href="/students/new" 
          style={{ 
            padding: '10px 20px', 
            background: '#2563eb', 
            color: 'white', 
            borderRadius: 8, 
            textDecoration: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          + Tambah Siswa
        </Link>
      </div>

      {error ? (
        <div style={{ padding: 24, background: '#fee2e2', borderRadius: 12, color: '#991b1b' }}>
          <p><strong>Error:</strong> {error}</p>
          <p style={{ marginTop: 8 }}>Pastikan backend Python berjalan: <code>cd backend && python app.py</code></p>
        </div>
      ) : students.length === 0 ? (
        <div style={{ padding: 24, background: '#f8fafc', borderRadius: 12 }}>
          <p>Tidak ada data siswa{q ? ` dengan kata kunci "${q}"` : ''}.</p>
        </div>
      ) : (
        <>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                <th style={{ padding: 12, textAlign: 'left' }}>ID/NIS</th>
                <th style={{ padding: 12, textAlign: 'left' }}>Nama</th>
                <th style={{ padding: 12, textAlign: 'left' }}>Jurusan/Kelas</th>
                <th style={{ padding: 12, textAlign: 'left' }}>Email</th>
                <th style={{ padding: 12, textAlign: 'left' }}>Status</th>
                <th style={{ padding: 12, textAlign: 'left' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s: any) => (
                <tr key={s.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: 12 }}>{s.id}</td>
                  <td style={{ padding: 12 }}>{s.nama}</td>
                  <td style={{ padding: 12 }}>{s.jurusanKelas}</td>
                  <td style={{ padding: 12 }}>{s.email}</td>
                  <td style={{ padding: 12 }}>
                    <span style={{ 
                      padding: '4px 8px', 
                      borderRadius: 4, 
                      fontSize: 12,
                      background: s.status === 'Aktif' ? '#dcfce7' : '#f3f4f6',
                      color: s.status === 'Aktif' ? '#166534' : '#6b7280'
                    }}>
                      {s.status}
                    </span>
                  </td>
                  <td style={{ padding: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <Link 
                        href={`/students/${s.id}/edit`}
                        style={{ 
                          padding: '6px 12px', 
                          background: '#3b82f6', 
                          color: 'white', 
                          borderRadius: 6,
                          textDecoration: 'none',
                          fontSize: 14
                        }}
                      >
                        Ubah
                      </Link>
                      <DeleteButton id={s.id} nama={s.nama} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#64748b' }}>
              Halaman {page} dari {totalPages} (Total {total} siswa)
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <Link 
                href={buildUrl(Math.max(1, page - 1))}
                style={{ 
                  padding: '8px 16px', 
                  border: '1px solid #e2e8f0',
                  borderRadius: 6,
                  textDecoration: 'none',
                  color: page <= 1 ? '#cbd5e1' : '#0f172a',
                  pointerEvents: page <= 1 ? 'none' : 'auto'
                }}
              >
                ← Previous
              </Link>
              <Link 
                href={buildUrl(Math.min(totalPages, page + 1))}
                style={{ 
                  padding: '8px 16px', 
                  border: '1px solid #e2e8f0',
                  borderRadius: 6,
                  textDecoration: 'none',
                  color: page >= totalPages ? '#cbd5e1' : '#0f172a',
                  pointerEvents: page >= totalPages ? 'none' : 'auto'
                }}
              >
                Next →
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
