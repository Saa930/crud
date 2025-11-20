'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div style={{ 
      padding: 48, 
      textAlign: 'center',
      background: '#fee2e2',
      borderRadius: 12,
      color: '#991b1b'
    }}>
      <h2 style={{ fontSize: 24, fontWeight: 600, marginBottom: 16 }}>
        ⚠️ Terjadi Kesalahan
      </h2>
      <p style={{ marginBottom: 24, color: '#7f1d1d' }}>
        {error.message || 'Terjadi kesalahan yang tidak terduga'}
      </p>
      <button
        onClick={reset}
        style={{
          padding: '10px 20px',
          background: '#dc2626',
          color: 'white',
          border: 'none',
          borderRadius: 8,
          cursor: 'pointer',
          fontSize: 14,
          fontWeight: 500
        }}
      >
        Coba Lagi
      </button>
    </div>
  );
}
