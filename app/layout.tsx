import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { prisma } from '@/lib/prisma';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Teras Tanjungmekar — Portal Digital & Katalog UMKM Desa',
  description:
    'Dari Desa Tanjungmekar untuk Ekonomi Mandiri — Platform Informasi Desa, Etalase Produk Lokal, & Direktori UMKM Binaan KKN 56 Kecamatan Jamanis, Tasikmalaya.',
  icons: {
    icon: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
};

async function DynamicFooter() {
  try {
    const [totalMitra, totalProduk] = await Promise.all([
      prisma.mitraUMKM.count(),
      prisma.produkUMKM.count(),
    ]);
    return <Footer totalMitra={totalMitra} totalProduk={totalProduk} />;
  } catch {
    return <Footer />;
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Suspense fallback={<Footer />}>
          <DynamicFooter />
        </Suspense>
      </body>
    </html>
  );
}