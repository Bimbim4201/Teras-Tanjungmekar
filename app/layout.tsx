import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FooterWrapper from '@/components/FooterWrapper';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['500', '600', '700', '800'],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Teras Tanjungmekar — Portal Digital UMKM & Desa Tanjungmekar',
  description:
    'Etalase digital produk lokal, direktori mitra UMKM, profil desa, dan literasi digital Desa Tanjungmekar, Kecamatan Jamanis, Kabupaten Tasikmalaya.',
  icons: {
    icon: [{ url: '/logo.jpeg', type: 'image/jpeg' }],
    shortcut: ['/logo.jpeg'],
    apple: [{ url: '/logo.jpeg' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${outfit.variable} ${plusJakarta.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('teras-theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-canvas text-ink min-h-screen flex flex-col selection:bg-primary-600 selection:text-white">
        <Navbar />
        <main className="flex-1 animate-fade-in">{children}</main>
        <Suspense fallback={<Footer />}>
          <FooterWrapper />
        </Suspense>
      </body>
    </html>
  );
}