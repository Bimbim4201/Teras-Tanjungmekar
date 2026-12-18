import type { Metadata } from 'next';
import KknDirectoryClient from '@/components/KknDirectoryClient';

export const metadata: Metadata = {
  title: 'Profil KKN Kelompok 56 — Teras Tanjungmekar',
  description:
    'Mengenal lebih dekat KKN Kelompok 56 Desa Tanjungmekar, fokus pengabdian, Dewan Pembimbing Lapangan (DPL), dan susunan tim.',
};

export default function ProfilKknPage() {
  return <KknDirectoryClient />;
}