import { connection } from 'next/server';
import { prisma } from '@/lib/prisma';
import Footer from './Footer';

export default async function FooterWrapper() {
  await connection();

  const [totalMitra, totalProduk] = await Promise.all([
    prisma.mitraUMKM.count(),
    prisma.produkUMKM.count(),
  ]);

  return <Footer totalMitra={totalMitra} totalProduk={totalProduk} />;
}