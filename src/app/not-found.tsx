import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ 
      padding: 48, 
      textAlign: 'center' 
    }}>
      <h2 style={{ fontSize: 48, fontWeight: 700, marginBottom: 16 }}>404</h2>
      <p style={{ fontSize: 18, color: '#64748b', marginBottom: 24 }}>
        Halaman yang Anda cari tidak ditemukan
      </p>
      <Link 
        href="/"
        style={{
          padding: '10px 20px',
          background: '#2563eb',
          color: 'white',
          borderRadius: 8,
          textDecoration: 'none',
          fontSize: 14,
          fontWeight: 500
        }}
      >
        ← Kembali ke Beranda
      </Link>
    </div>
  );
}
