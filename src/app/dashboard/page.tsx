import Link from 'next/link';
import { getStats } from '@/src/lib/api';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  let stats = null;
  let error = '';

  try {
    stats = await getStats();
  } catch (err: any) {
    error = err.message;
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>Dashboard Statistik</h2>
        <p style={{ color: '#64748b' }}>Ringkasan data siswa</p>
      </div>

      {error ? (
        <div style={{ padding: 24, background: '#fee2e2', borderRadius: 12, color: '#991b1b' }}>
          <p><strong>Error:</strong> {error}</p>
        </div>
      ) : stats ? (
        <>
          {/* KPI Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16, marginBottom: 24 }}>
            <div style={{ background: 'white', padding: 20, borderRadius: 12, border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 14, color: '#64748b', marginBottom: 8 }}>Total Siswa</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#2563eb' }}>{stats.total}</div>
            </div>
            
            <div style={{ background: 'white', padding: 20, borderRadius: 12, border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 14, color: '#64748b', marginBottom: 8 }}>Rata-rata Nilai</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#16a34a' }}>{stats.avgNilai}</div>
            </div>
          </div>

          {/* Status Breakdown */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            <div style={{ background: 'white', padding: 20, borderRadius: 12, border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Status Siswa</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {stats.byStatus.map((item: any) => (
                  <div key={item.status} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ 
                      padding: '4px 12px', 
                      borderRadius: 6, 
                      fontSize: 14,
                      background: item.status === 'Aktif' ? '#dcfce7' : item.status === 'Lulus' ? '#dbeafe' : '#f3f4f6',
                      color: item.status === 'Aktif' ? '#166534' : item.status === 'Lulus' ? '#1e40af' : '#6b7280'
                    }}>
                      {item.status}
                    </span>
                    <span style={{ fontSize: 20, fontWeight: 600 }}>{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: 'white', padding: 20, borderRadius: 12, border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Per Jurusan</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {stats.byJurusan.slice(0, 5).map((item: any) => (
                  <div key={item.jurusanKelas} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 14, color: '#64748b' }}>{item.jurusanKelas}</span>
                    <span style={{ fontSize: 16, fontWeight: 600 }}>{item.count} siswa</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
            <Link 
              href="/"
              style={{ 
                padding: '10px 20px', 
                background: '#2563eb', 
                color: 'white', 
                borderRadius: 8,
                textDecoration: 'none'
              }}
            >
              Lihat Semua Siswa
            </Link>
            <a 
              href="http://localhost:5000/students/export"
              target="_blank"
              style={{ 
                padding: '10px 20px', 
                border: '1px solid #e2e8f0',
                borderRadius: 8,
                textDecoration: 'none',
                color: '#0f172a'
              }}
            >
              📥 Export CSV
            </a>
          </div>
        </>
      ) : null}
    </div>
  );
}
