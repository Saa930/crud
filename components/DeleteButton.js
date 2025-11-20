'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { deleteStudent } from '@/lib/api';

export default function DeleteButton({ id }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const onDelete = () => {
    if (!confirm('Yakin ingin menghapus data ini?')) return;
    startTransition(async () => {
      const t = toast.loading('Menghapus...');
      try {
        await deleteStudent(id);
        toast.success('Berhasil menghapus data', { id: t });
        router.refresh();
      } catch (e) {
        toast.error(e?.message || 'Gagal menghapus', { id: t });
      }
    });
  };

  return (
    <button className="btn danger" type="button" onClick={onDelete} disabled={isPending}>
      {isPending ? 'Menghapus...' : 'Hapus'}
    </button>
  );
}
