import { Suspense } from 'react';
import { connection } from 'next/server';
import { prisma } from '@/lib/prisma';
import ProdukPageClient from '@/components/ProdukPageClient';

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

async function ProdukContent({ searchParams }: PageProps) {
  await connection();
  const params = await searchParams;

  const produkList = await prisma.produkUMKM.findMany({
    include: {
      mitra: {
        select: {
          id: true,
          namaUsaha: true,
          namaPemilik: true,
          noWhatsapp: true,
          statusQris: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <ProdukPageClient
      produkList={produkList}
      initialSearch={params?.q || ''}
    />
  );
}

export default function ProdukPage({ searchParams }: PageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-gold-600">
          Katalog Unggulan Warga
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Etalase Produk UMKM
        </h1>
        <p className="text-sm sm:text-base text-ink-muted">
          Beli langsung dari para pembuatnya di Desa Tanjungmekar.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-ink-muted">
            Memuat etalase produk UMKM...
          </div>
        }
      >
        <ProdukContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}