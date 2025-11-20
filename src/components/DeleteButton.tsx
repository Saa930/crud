'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { deleteStudent } from '@/src/lib/api';

interface DeleteButtonProps {
  id: string;
  nama: string;
}

export default function DeleteButton({ id, nama }: DeleteButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function onDelete() {
    if (!confirm(`Yakin ingin menghapus data siswa "${nama}"?`)) return;
    
    startTransition(async () => {
      const t = toast.loading('Menghapus...');
      try {
        await deleteStudent(id);
        toast.success('Berhasil menghapus data', { id: t });
        router.refresh();
      } catch (e: any) {
        toast.error(e?.message || 'Gagal menghapus', { id: t });
      }
    });
  }

  return (
    <button 
      type="button" 
      onClick={onDelete} 
      disabled={isPending}
      style={{ 
        padding: '6px 12px', 
        background: isPending ? '#fca5a5' : '#ef4444',
        color: 'white',
        border: 'none',
        borderRadius: 6,
        cursor: isPending ? 'not-allowed' : 'pointer',
        fontSize: 14,
        marginLeft: 8
      }}
    >
      {isPending ? 'Menghapus...' : 'Hapus'}
    </button>
  );
}
