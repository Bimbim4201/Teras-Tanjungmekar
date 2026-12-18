import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';
import KknDirectoryClient from '@/components/KknDirectoryClient';

export const metadata: Metadata = {
  title: 'Profil KKN 56 — Teras Tanjungmekar',
  description:
    'Struktur kepengurusan, Dewan Pembimbing Lapangan (DPL), Steering Committee, dan divisi KKN Kelompok 56 Desa Tanjungmekar.',
};

export default function ProfilKknPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <Reveal>
        <header className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line text-xs font-medium text-ink-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-600" />
            <span>Desa Tanjungmekar &bull; Kec. Jamanis</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Struktur Kepengurusan{' '}
            <span className="text-primary-700">KKN Kelompok 56</span>
          </h1>

          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Tim mahasiswa dan Dewan Pembimbing Lapangan (DPL) yang berkolaborasi
            bersama Pemerintah Desa Tanjungmekar dalam pengembangan portal
            digital UMKM Teras Tanjungmekar.
          </p>

          <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
            <div className="p-3.5 rounded-xl bg-surface border border-line">
              <p className="font-display font-bold text-xl text-primary-700">1</p>
              <p className="text-[11px] text-ink-muted">DPL</p>
            </div>
            <div className="p-3.5 rounded-xl bg-surface border border-line">
              <p className="font-display font-bold text-xl text-ink">6</p>
              <p className="text-[11px] text-ink-muted">Steering Committee</p>
            </div>
            <div className="p-3.5 rounded-xl bg-surface border border-line">
              <p className="font-display font-bold text-xl text-bumi-600">13</p>
              <p className="text-[11px] text-ink-muted">Anggota Divisi</p>
            </div>
          </div>
        </header>
      </Reveal>

      <Reveal delay={100}>
        <KknDirectoryClient />
      </Reveal>
    </div>
  );
}