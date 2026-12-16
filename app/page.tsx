import { Suspense } from 'react';
import Link from 'next/link';
import { connection } from 'next/server';
import { prisma } from '@/lib/prisma';
import ProdukCard from '@/components/ProdukCard';
import Reveal from '@/components/Reveal';
import {
  Search,
  ArrowRight,
  Store,
  MessageCircle,
  QrCode,
  Database,
} from 'lucide-react';

async function BerandaDynamicContent() {
  await connection();

  const [totalMitra, produkPreview] = await Promise.all([
    prisma.mitraUMKM.count(),
    prisma.produkUMKM.findMany({
      take: 4,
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
    }),
  ]);

  return (
    <>
      {/* STRIP STATISTIK DESA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="bg-surface rounded-2xl border border-line grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-line shadow-card">
            <div className="p-5 sm:p-6 hover:bg-cream-50/60 transition-colors">
              <p className="text-xs font-medium text-ink-muted">Populasi Warga</p>
              <p className="font-display font-bold text-2xl text-ink mt-1">
                3.908{' '}
                <span className="text-xs font-normal text-ink-muted">Jiwa</span>
              </p>
            </div>
            <div className="p-5 sm:p-6 hover:bg-cream-50/60 transition-colors">
              <p className="text-xs font-medium text-ink-muted">
                Wilayah Administrasi
              </p>
              <p className="font-display font-bold text-2xl text-ink mt-1">
                3 Dusun{' '}
                <span className="text-xs font-normal text-ink-muted">
                  / 22 RT
                </span>
              </p>
            </div>
            <div className="p-5 sm:p-6 hover:bg-cream-50/60 transition-colors">
              <p className="text-xs font-medium text-ink-muted">UMKM Terdata</p>
              <p className="font-display font-bold text-2xl text-primary-700 mt-1">
                {totalMitra}{' '}
                <span className="text-xs font-normal text-ink-muted">Usaha</span>
              </p>
            </div>
            <div className="p-5 sm:p-6 hover:bg-cream-50/60 transition-colors">
              <p className="text-xs font-medium text-ink-muted">
                Lahan Produktif
              </p>
              <p className="font-display font-bold text-2xl text-ink mt-1">
                135{' '}
                <span className="text-xs font-normal text-ink-muted">
                  Hektare
                </span>
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* KATALOG PRODUK PILIHAN WARGA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 space-y-6">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-bumi-600">
                Etalase Lokal
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight mt-1">
                Produk Unggulan Warga
              </h2>
            </div>
            <Link
              href="/produk"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800 transition-colors"
            >
              <span>Lihat semua produk</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {produkPreview.map((produk) => (
              <ProdukCard key={produk.id} produk={produk} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* SINERGI PEMERINTAH DESA & SAMBUTAN KEPALA DESA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-surface rounded-2xl border border-line p-7 sm:p-9 flex flex-col justify-between space-y-8 hover:border-primary-600/30 transition-colors">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary-700">
                  <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse" />
                  <span>Sinergi Pemerintah Desa &amp; KKN 56</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-snug">
                  Mendorong Kemandirian Ekonomi Warga Melalui Etalase Digital
                </h2>

                <p className="text-sm text-ink-muted leading-relaxed">
                  Teras Tanjungmekar menghubungkan pelaku usaha rumahan, petani,
                  dan penyedia jasa di Desa Tanjungmekar langsung dengan pembeli
                  tanpa perantara, sekaligus memetakan kesiapan pembayaran
                  non-tunai (QRIS) di tingkat desa.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-line">
                <div className="space-y-1">
                  <Store className="w-4 h-4 text-primary-600" />
                  <p className="font-display font-semibold text-xs text-ink">
                    Etalase 24 Jam
                  </p>
                  <p className="text-[11px] text-ink-muted">Akses terbuka</p>
                </div>
                <div className="space-y-1">
                  <MessageCircle className="w-4 h-4 text-primary-600" />
                  <p className="font-display font-semibold text-xs text-ink">
                    Kontak Langsung
                  </p>
                  <p className="text-[11px] text-ink-muted">Via WhatsApp</p>
                </div>
                <div className="space-y-1">
                  <QrCode className="w-4 h-4 text-bumi-600" />
                  <p className="font-display font-semibold text-xs text-ink">
                    Literasi QRIS
                  </p>
                  <p className="text-[11px] text-ink-muted">Transaksi modern</p>
                </div>
                <div className="space-y-1">
                  <Database className="w-4 h-4 text-bumi-600" />
                  <p className="font-display font-semibold text-xs text-ink">
                    Data Terpadu
                  </p>
                  <p className="text-[11px] text-ink-muted">Dikelola desa</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-cream-100/60 rounded-2xl border border-line p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <blockquote className="text-sm sm:text-base text-ink-soft leading-relaxed">
                &ldquo;Kami menyambut baik dan mendukung penuh inisiatif
                digitalisasi melalui Teras Tanjungmekar bersama KKN 56. Semoga
                etalase ini membuka peluang pasar yang lebih luas bagi para
                pelaku UMKM serta memperkenalkan potensi desa kita secara
                transparan.&rdquo;
              </blockquote>

              <div className="pt-5 border-t border-line flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-primary-700 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                  ALH
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-ink">
                    Ade Lukmanul Hakim, A.Md
                  </p>
                  <p className="text-xs text-ink-muted">
                    Kepala Desa Tanjungmekar, Kec. Jamanis
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* HERO MINIMALIS & LAPANG */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line text-xs font-medium text-ink-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-ping" />
              <span>Kecamatan Jamanis &bull; Kabupaten Tasikmalaya</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-ink tracking-tight leading-[1.12]">
              Etalase Digital Produk &amp; Pelaku UMKM{' '}
              <span className="text-primary-700">Desa Tanjungmekar.</span>
            </h1>

            <p className="text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
              Temukan ragam olahan pangan lokal, hasil pertanian, konveksi, dan
              layanan jasa warga yang terdata resmi bersama tim KKN 56.
            </p>

            {/* Search Bar Presisi */}
            <form action="/produk" method="GET" className="max-w-xl pt-1">
              <div className="flex items-center bg-surface rounded-xl border border-line focus-within:border-primary-600 p-1.5 shadow-card transition-all">
                <Search className="w-4 h-4 text-ink-faint ml-3 shrink-0" />
                <input
                  type="text"
                  name="q"
                  placeholder="Cari produk atau nama usaha..."
                  className="w-full px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none bg-transparent"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-semibold shrink-0 transition-all hover:scale-103 cursor-pointer"
                >
                  Cari
                </button>
              </div>
            </form>
          </div>

          {/* Bingkai Logo dengan Animasi Mengambang Halus */}
          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <div className="w-60 h-60 rounded-3xl bg-surface border border-line p-4 shadow-card overflow-hidden animate-float">
              <img
                src="/logo.jpeg"
                alt="Logo Teras Tanjungmekar"
                className="w-full h-full object-cover object-center scale-125 rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-sm text-ink-muted">
            Memuat katalog produk...
          </div>
        }
      >
        <BerandaDynamicContent />
      </Suspense>
    </div>
  );
}