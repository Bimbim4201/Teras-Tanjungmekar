import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import AdminDashboardClient from '@/components/AdminDashboardClient';

const defaultPerangkatDesa = [
  { jabatan: 'Kepala Desa', nama: 'Ade Lukmanul Hakim, A.Md', urutan: 1 },
  { jabatan: 'Sekretaris Desa', nama: 'Rina Yulianti', urutan: 2 },
  { jabatan: 'Kaur TU & Umum', nama: 'Wina Nurfauziah', urutan: 3 },
  { jabatan: 'Kaur Keuangan', nama: 'Wita Setiawati', urutan: 4 },
  { jabatan: 'Kaur Perencanaan', nama: 'Tia Olistya', urutan: 5 },
  { jabatan: 'Kasi Pemerintahan', nama: 'Wartiwan', urutan: 6 },
  { jabatan: 'Kasi Kesejahteraan', nama: "Umar As'ari", urutan: 7 },
  { jabatan: 'Kasi Pelayanan', nama: 'Jamaludin Latif', urutan: 8 },
  { jabatan: 'Staff Umum', nama: 'Indri Anggraeni', urutan: 9 },
  {
    jabatan: 'Kepala Kewilayahan I (Dusun Muhara)',
    nama: 'Acep Gunawan',
    urutan: 10,
  },
  {
    jabatan: 'Kepala Kewilayahan II (Dusun Jamanis)',
    nama: 'Dadang Mandar',
    urutan: 11,
  },
  {
    jabatan: 'Kepala Kewilayahan III (Dusun Rajamandala)',
    nama: 'Mamat',
    urutan: 12,
  },
];

async function AdminContent() {
  await connection();
  const session = await getAdminSession();

  if (!session) {
    redirect('/login');
  }

  let perangkatList = await prisma.perangkatDesa.findMany({
    orderBy: [{ urutan: 'asc' }, { createdAt: 'asc' }],
  });

  if (perangkatList.length === 0) {
    await prisma.perangkatDesa.createMany({
      data: defaultPerangkatDesa,
    });
    perangkatList = await prisma.perangkatDesa.findMany({
      orderBy: [{ urutan: 'asc' }, { createdAt: 'asc' }],
    });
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
      adminName={session.name}
      initialMitra={mitraList}
      initialProduk={produkList}
      initialPerangkat={perangkatList}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-ink-muted">
          Memuat dashboard perangkat desa...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}