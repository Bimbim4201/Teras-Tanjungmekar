'use client';

import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  MessageCircle,
  Search,
  X,
  User,
  Clock,
  Users,
  CreditCard,
  ShoppingBag,
  ArrowUpRight,
  Store,
} from 'lucide-react';

export interface MitraWithProduk {
  id: string;
  slug: string;
  namaUsaha: string;
  namaPemilik: string | null;
  noWhatsapp: string | null;
  lamaBerdiri: string | null;
  statusQris: 'TERSEDIA' | 'BELUM_ADA' | 'DALAM_PENDATAAN';
  catatan: string;
  fotoUsaha: string | null;
  kategori: string;
  statusData: 'LENGKAP' | 'SEBAGIAN' | 'PERLU_PENDATAAN';
  tenagaKerja: string | null;
  metodePembayaran: string | null;
  produk: {
    id: string;
    namaProduk: string;
    harga: number | null;
    keteranganHarga: string | null;
  }[];
}

function getWhatsappLink(phone: string | null, message: string): string | null {
  if (!phone) return null;
  const clean = phone.replace(/\D/g, '');
  if (!clean) return null;
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export default function MitraDirectoryClient({
  mitraList,
}: {
  mitraList: MitraWithProduk[];
}) {
  const [search, setSearch] = useState('');
  const [selectedKategori, setSelectedKategori] = useState('SEMUA');
  const [selectedMitra, setSelectedMitra] = useState<MitraWithProduk | null>(
    null
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedMitra) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMitra(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedMitra]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(mitraList.map((m) => m.kategori))).filter(
      Boolean
    );
    return ['SEMUA', ...unique];
  }, [mitraList]);

  const filtered = useMemo(() => {
    return mitraList.filter((m) => {
      const matchKat =
        selectedKategori === 'SEMUA' || m.kategori === selectedKategori;
      const q = search.toLowerCase();
      const matchQ =
        !q ||
        m.namaUsaha.toLowerCase().includes(q) ||
        (m.namaPemilik && m.namaPemilik.toLowerCase().includes(q)) ||
        m.catatan.toLowerCase().includes(q);
      return matchKat && matchQ;
    });
  }, [mitraList, selectedKategori, search]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-line">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedKategori(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedKategori === cat
                  ? 'bg-primary-600 text-white'
                  : 'text-ink-muted hover:text-ink hover:bg-cream-100'
              }`}
            >
              {cat === 'SEMUA' ? 'Semua Mitra' : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-4 h-4 text-ink-faint absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari mitra atau pemilik..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-surface border border-line text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary-600"
          />
        </div>
      </div>

      {/* Grid 3 Kolom */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((mitra) => {
          const waUrl = getWhatsappLink(
            mitra.noWhatsapp,
            `Halo ${mitra.namaUsaha}, saya menemukan profil usaha Anda di website Teras Tanjungmekar.`
          );

          const statusDotColor =
            mitra.statusData === 'LENGKAP'
              ? 'bg-primary-600'
              : mitra.statusData === 'SEBAGIAN'
              ? 'bg-gold-500'
              : 'bg-langit-500';

          const pembayaranText =
            mitra.metodePembayaran ||
            (mitra.statusQris === 'TERSEDIA'
              ? 'Tunai & QRIS'
              : mitra.statusQris === 'BELUM_ADA'
              ? 'Tunai / Transfer'
              : 'Dalam Pendataan');

          return (
            <article
              key={mitra.id}
              className="group bg-surface rounded-2xl border border-line/90 hover:border-primary-600/50 hover:-translate-y-1 hover:shadow-card transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => setSelectedMitra(mitra)}
                  className="relative aspect-[16/9] bg-cream-100/70 border-b border-line/70 overflow-hidden cursor-pointer flex items-center justify-center"
                >
                  {mitra.fotoUsaha ? (
                    <img
                      src={mitra.fotoUsaha}
                      alt={mitra.namaUsaha}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1.5 text-bumi-600/70">
                      <div className="w-10 h-10 rounded-xl bg-surface border border-line flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Store className="w-4 h-4 text-bumi-600" />
                      </div>
                      <span className="text-[11px] font-medium text-ink-faint">
                        Dokumentasi usaha menyusul
                      </span>
                    </div>
                  )}

                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-surface/92 text-primary-700 border border-line/80 backdrop-blur-xs">
                    {mitra.kategori}
                  </span>

                  <span
                    title={`Status Data: ${mitra.statusData}`}
                    className={`absolute top-3 right-3 w-2.5 h-2.5 rounded-full ring-4 ring-surface/80 ${statusDotColor}`}
                  />
                </div>

                <div className="p-6 pb-4 space-y-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-ink leading-snug group-hover:text-primary-700 transition-colors">
                      {mitra.namaUsaha}
                    </h3>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {mitra.namaPemilik || 'Pemilik belum didata'}
                    </p>
                  </div>

                  <p className="text-xs text-ink-soft line-clamp-3 leading-relaxed">
                    {mitra.catatan}
                  </p>

                  <div className="pt-3 border-t border-line/70 space-y-1.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-ink-muted">Berdiri / Lama</span>
                      <span className="font-medium text-ink text-right">
                        {mitra.lamaBerdiri || '-'}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-ink-muted">Tenaga Kerja</span>
                      <span className="font-medium text-ink text-right">
                        {mitra.tenagaKerja || '-'}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-ink-muted">Pembayaran</span>
                      <span className="font-semibold text-primary-700 text-right">
                        {pembayaranText}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center gap-2">
                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <span className="flex-1 text-center text-[11px] text-ink-faint py-2">
                    Kontak belum tersedia
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedMitra(mitra)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-line hover:bg-cream-100 text-xs font-semibold text-ink transition-colors cursor-pointer"
                >
                  <span>Detail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Banner Pendaftaran */}
      <div className="bg-cream-100/80 rounded-2xl border border-line p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold text-bumi-700">
            Pendataan Terbuka KKN 56
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
            Pelaku UMKM Tanjungmekar Belum Terdaftar?
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
            Kirim data warung, produk olahan, atau jasa Anda ke perangkat desa
            agar ditambahkan ke etalase digital.
          </p>
        </div>

        <a
          href="https://wa.me/6281977094893?text=Halo%20Perangkat%20Desa%20%2F%20KKN%2056%2C%20saya%20pelaku%20UMKM%20Desa%20Tanjungmekar%20ingin%20mendaftarkan%20usaha%20saya%20ke%20website%20Teras%20Tanjungmekar."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-semibold shrink-0 transition-colors"
        >
          <span>Minta Didaftarkan</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Modal Detail Mitra via Portal (Selalu Tepat di Tengah Layar) */}
      {mounted &&
        selectedMitra &&
        createPortal(
          <div
            onClick={() => setSelectedMitra(null)}
            className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-surface rounded-2xl border border-line shadow-lift w-full max-w-lg overflow-hidden max-h-[90vh] overflow-y-auto my-auto animate-modal-in"
            >
              {selectedMitra.fotoUsaha && (
                <div className="relative aspect-[16/9] bg-cream-100 border-b border-line">
                  <img
                    src={selectedMitra.fotoUsaha}
                    alt={selectedMitra.namaUsaha}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedMitra(null)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-surface/90 text-ink hover:bg-surface border border-line cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="p-6 space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                  <div>
                    <span className="text-xs font-semibold text-primary-700">
                      {selectedMitra.kategori}
                    </span>
                    <h3 className="font-display font-bold text-xl text-ink mt-0.5">
                      {selectedMitra.namaUsaha}
                    </h3>
                  </div>
                  {!selectedMitra.fotoUsaha && (
                    <button
                      type="button"
                      onClick={() => setSelectedMitra(null)}
                      className="p-1.5 rounded-lg text-ink-muted hover:bg-cream-100 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-cream-50 border border-line space-y-1">
                    <span className="text-ink-muted flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-bumi-600" /> Pemilik
                    </span>
                    <p className="font-semibold text-ink">
                      {selectedMitra.namaPemilik || 'Belum didata'}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-cream-50 border border-line space-y-1">
                    <span className="text-ink-muted flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-primary-600" /> Lama
                      Berdiri
                    </span>
                    <p className="font-semibold text-ink">
                      {selectedMitra.lamaBerdiri || '-'}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-cream-50 border border-line space-y-1">
                    <span className="text-ink-muted flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-bumi-600" /> Tenaga
                      Kerja
                    </span>
                    <p className="font-semibold text-ink">
                      {selectedMitra.tenagaKerja || '-'}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-cream-50 border border-line space-y-1">
                    <span className="text-ink-muted flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-primary-600" />{' '}
                      Pembayaran
                    </span>
                    <p className="font-semibold text-ink">
                      {selectedMitra.metodePembayaran ||
                        selectedMitra.statusQris}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-ink-soft leading-relaxed">
                  {selectedMitra.catatan}
                </p>

                {selectedMitra.produk.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                      <ShoppingBag className="w-3.5 h-3.5 text-primary-600" />
                      <span>Produk ({selectedMitra.produk.length})</span>
                    </h4>
                    <div className="divide-y divide-line border border-line rounded-xl overflow-hidden">
                      {selectedMitra.produk.map((p) => (
                        <div
                          key={p.id}
                          className="px-3.5 py-2.5 bg-cream-50/50 flex items-center justify-between text-xs"
                        >
                          <span className="font-medium text-ink">
                            {p.namaProduk}
                          </span>
                          <span className="font-semibold text-primary-700">
                            {p.harga !== null
                              ? `Rp ${p.harga.toLocaleString('id-ID')}`
                              : p.keteranganHarga || 'Hubungi Penjual'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedMitra.noWhatsapp && (
                  <a
                    href={
                      getWhatsappLink(
                        selectedMitra.noWhatsapp,
                        `Halo ${selectedMitra.namaUsaha}, saya menemukan usaha Anda di Teras Tanjungmekar.`
                      ) || '#'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Hubungi via WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}