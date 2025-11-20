'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: '📋 Daftar Siswa' },
    { href: '/dashboard', label: '📊 Dashboard' },
    { href: '/students/new', label: '➕ Tambah Siswa' },
  ];

  return (
    <nav style={{ 
      display: 'flex', 
      gap: 8, 
      marginBottom: 24,
      borderBottom: '1px solid #e2e8f0',
      paddingBottom: 12
    }}>
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 500,
              background: isActive ? '#2563eb' : 'transparent',
              color: isActive ? 'white' : '#64748b',
              transition: 'all 0.2s',
            }}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
