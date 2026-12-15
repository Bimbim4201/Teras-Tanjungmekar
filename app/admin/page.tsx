import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import AdminDashboardClient from '@/components/AdminDashboardClient';

async function AdminContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/login');
  }

  const [mitraList, produkList] = await Promise.all([
    prisma.mitraUMKM.findMany({
      orderBy: { createdAt: 'desc' },
    }),
    prisma.produkUMKM.findMany({
      include: {
        mitra: {
          select: {
            id: true,
            namaUsaha: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  return (
    <AdminDashboardClient
      admin={{ name: session.name, username: session.username }}
      initialMitra={mitraList}
      initialProduk={produkList}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background text-sm text-ink-muted">
          Memuat dashboard perangkat desa...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}