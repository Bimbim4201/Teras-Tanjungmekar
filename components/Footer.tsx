'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Users, Building2 } from 'lucide-react';
import FloatingHelpButton from './FloatingHelpButton';

interface FooterProps {
  totalMitra?: number;
  totalProduk?: number;
}

export default function Footer({
  totalMitra = 13,
  totalProduk = 13,
}: FooterProps) {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <FloatingHelpButton />

      <footer className="bg-[#14231B] text-cream-100/80 border-t border-primary-900 mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
            {/* Kolom 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg overflow-hidden bg-white shrink-0">
                  <img
                    src="/logo.jpeg"
                    alt="Logo Teras Tanjungmekar"
                    className="w-full h-full object-cover object-center scale-125"
                  />
                </div>
                <div>
                  <span className="font-display font-bold text-base text-white block leading-tight">
                    Teras Tanjungmekar
                  </span>
                  <span className="text-[11px] text-cream-200/75 block">
                    Portal Digital Desa &amp; UMKM
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-cream-100/70 leading-relaxed">
                Ekosistem digital yang menghubungkan UMKM, produk lokal, dan
                potensi Desa Tanjungmekar bersama KKN Kelompok 56.
              </p>
            </div>

            {/* Kolom 2 */}
            <div className="space-y-3">
              <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-cream-200">
                Navigasi
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link href="/produk" className="hover:text-white transition-colors">
                    Produk UMKM
                  </Link>
                </li>
                <li>
                  <Link href="/mitra" className="hover:text-white transition-colors">
                    Mitra Usaha
                  </Link>
                </li>
                <li>
                  <Link href="/profil-desa" className="hover:text-white transition-colors">
                    Profil Desa
                  </Link>
                </li>
                <li>
                  <Link href="/edukasi" className="hover:text-white transition-colors">
                    Edukasi UMKM
                  </Link>
                </li>
                <li>
                  <Link href="/profil-kkn" className="hover:text-white transition-colors">
                    Profil KKN 56
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="text-gold-300 hover:text-gold-200 font-medium transition-colors"
                  >
                    Login Perangkat Desa
                  </Link>
                </li>
              </ul>
            </div>

            {/* Kolom 3 */}
            <div className="space-y-3">
              <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-cream-200">
                Wilayah &amp; Kontak
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                  <span>
                    Desa Tanjungmekar, Kec. Jamanis, Kab. Tasikmalaya, Jawa Barat
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Users className="w-4 h-4 text-langit-300 shrink-0 mt-0.5" />
                  <span>Tim Digitalisasi KKN 56 Desa Tanjungmekar</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" />
                  <span>Kantor Pemerintahan Desa Tanjungmekar</span>
                </li>
              </ul>
            </div>

            {/* Kolom 4 */}
            <div className="space-y-3">
              <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-cream-200">
                Ringkasan Data
              </h4>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-cream-100/70">UMKM Terdata</span>
                  <span className="font-semibold text-white">{totalMitra} Usaha</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-cream-100/70">Produk Tayang</span>
                  <span className="font-semibold text-gold-300">
                    {totalProduk} Produk
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-cream-100/70">Wilayah</span>
                  <span className="font-semibold text-white">3 Dusun / 22 RT</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-100/60">
            <p>
              &copy; 2026 Teras Tanjungmekar — Pemerintah Desa Tanjungmekar &amp;
              KKN 56.
            </p>
            <p>Kecamatan Jamanis &bull; Jawa Barat</p>
          </div>
        </div>
      </footer>
    </>
  );
}