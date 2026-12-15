import { Suspense } from 'react';
import { connection } from 'next/server';
import { prisma } from '@/lib/prisma';
import MitraDirectoryClient from '@/components/MitraDirectoryClient';

async function MitraContent() {
  await connection();

  const mitraList = await prisma.mitraUMKM.findMany({
    include: {
      produk: {
        select: {
          id: true,
          namaProduk: true,
          harga: true,
          keteranganHarga: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return <MitraDirectoryClient mitraList={mitraList} />;
}

export default function MitraPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-8">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary-700">
            Database Pendataan KKN 56
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Marketplace &amp; Direktori Mitra UMKM
          </h1>
          <p className="text-sm sm:text-base text-ink-muted">
            Berbagai produk, jasa, dan kebutuhan harian dari pelaku usaha terdata
            di Desa Tanjungmekar.
          </p>
        </div>

        {/* Legenda Status Pendataan */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 border border-primary-200">
            <span className="w-2 h-2 rounded-full bg-primary-600" />
            Data Lengkap
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-50 text-gold-800 border border-gold-200">
            <span className="w-2 h-2 rounded-full bg-gold-500" />
            Data Sebagian
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-langit-50 text-langit-800 border border-langit-200">
            <span className="w-2 h-2 rounded-full bg-langit-500" />
            Perlu Lanjutan
          </span>
        </div>
      </header>

      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-ink-muted">
            Memuat direktori mitra UMKM...
          </div>
        }
      >
        <MitraContent />
      </Suspense>
    </div>
  );
}