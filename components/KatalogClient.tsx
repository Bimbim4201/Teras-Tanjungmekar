'use client';

import { useMemo, useState } from 'react';
import {
  Search,
  Store,
  ShoppingBag,
  QrCode,
  Clock,
  MessageCircle,
  User,
  Info,
} from 'lucide-react';

export interface MitraItem {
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
  metodePembayaran: string | null;
}

export interface ProdukItem {
  id: string;
  slug: string;
  namaProduk: string;
  harga: number | null;
  keteranganHarga: string | null;
  deskripsi: string;
  fotoProduk: string | null;
  emoji: string | null;
  kategori: string;
  mitra: {
    id: string;
    namaUsaha: string;
    namaPemilik: string | null;
    noWhatsapp: string | null;
    statusQris: 'TERSEDIA' | 'BELUM_ADA' | 'DALAM_PENDATAAN';
  };
}

interface KatalogClientProps {
  mitraList: MitraItem[];
  produkList: ProdukItem[];
}

function formatRupiah(angka: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(angka);
}

function getWhatsappLink(phone: string | null, message: string): string | null {
  if (!phone) return null;
  const clean = phone.replace(/\D/g, '');
  if (!clean) return null;
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

function QrisBadge({
  status,
}: {
  status: 'TERSEDIA' | 'BELUM_ADA' | 'DALAM_PENDATAAN';
}) {
  if (status === 'TERSEDIA') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gold-200 text-ink border border-gold-400/50">
        <QrCode className="w-3 h-3 text-primary-700" />
        QRIS Tersedia
      </span>
    );
  }
  if (status === 'BELUM_ADA') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-bumi-100 text-bumi-800">
        Tunai / Transfer
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-langit-100 text-langit-900">
      Info Pembayaran
    </span>
  );
}

export default function KatalogClient({
  mitraList,
  produkList,
}: KatalogClientProps) {
  const [activeTab, setActiveTab] = useState<'PRODUK' | 'MITRA'>('PRODUK');
  const [search, setSearch] = useState('');
  const [selectedKategori, setSelectedKategori] = useState('SEMUA');

  const categories = useMemo(() => {
    const source = activeTab === 'PRODUK' ? produkList : mitraList;
    const unique = Array.from(new Set(source.map((item) => item.kategori))).filter(
      Boolean
    );
    return ['SEMUA', ...unique];
  }, [activeTab, produkList, mitraList]);

  const filteredProduk = useMemo(() => {
    return produkList.filter((item) => {
      const matchKategori =
        selectedKategori === 'SEMUA' || item.kategori === selectedKategori;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        item.namaProduk.toLowerCase().includes(q) ||
        item.deskripsi.toLowerCase().includes(q) ||
        item.mitra.namaUsaha.toLowerCase().includes(q);
      return matchKategori && matchSearch;
    });
  }, [produkList, selectedKategori, search]);

  const filteredMitra = useMemo(() => {
    return mitraList.filter((item) => {
      const matchKategori =
        selectedKategori === 'SEMUA' || item.kategori === selectedKategori;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        item.namaUsaha.toLowerCase().includes(q) ||
        (item.namaPemilik && item.namaPemilik.toLowerCase().includes(q)) ||
        item.catatan.toLowerCase().includes(q);
      return matchKategori && matchSearch;
    });
  }, [mitraList, selectedKategori, search]);

  return (
    <section id="katalog" className="max-w-6xl mx-auto px-4 sm:px-6 pt-14">
      {/* Header & Switcher Tab */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-langit-100 text-langit-900 mb-2">
            Direktori Resmi Desa
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Jelajahi Produk &amp; Mitra UMKM
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-1">
            Temukan ragam olahan pangan, hasil tani, dan jasa warga Tanjungmekar.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="inline-flex p-1.5 rounded-2xl bg-cream-100 border border-line self-start">
          <button
            type="button"
            onClick={() => {
              setActiveTab('PRODUK');
              setSelectedKategori('SEMUA');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'PRODUK'
                ? 'bg-primary-600 text-white shadow-sm'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Produk ({produkList.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('MITRA');
              setSelectedKategori('SEMUA');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'MITRA'
                ? 'bg-bumi-600 text-white shadow-sm'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Mitra UMKM ({mitraList.length})</span>
          </button>
        </div>
      </div>

      {/* Bar Pencarian & Filter Kategori */}
      <div className="bg-surface p-4 rounded-card border border-line shadow-card mb-8 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              activeTab === 'PRODUK'
                ? 'Cari nama produk, camilan, melon, atau nama toko...'
                : 'Cari nama usaha, pemilik, atau jenis layanan...'
            }
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-50 border border-line text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-600"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedKategori(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedKategori === cat
                  ? 'bg-ink text-cream-50'
                  : 'bg-cream-100/80 text-ink-soft hover:bg-cream-200/70'
              }`}
            >
              {cat === 'SEMUA' ? 'Semua Kategori' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* GRID PRODUK UMKM */}
      {activeTab === 'PRODUK' && (
        <>
          {filteredProduk.length === 0 ? (
            <div className="text-center py-16 bg-surface rounded-card border border-line">
              <p className="text-ink-muted text-sm">
                Belum ada produk yang cocok dengan pencarian Anda.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProduk.map((produk) => {
                const waUrl = getWhatsappLink(
                  produk.mitra.noWhatsapp,
                  `Halo ${produk.mitra.namaUsaha}, saya tertarik memesan produk *${produk.namaProduk}* yang ada di website Teras Tanjungmekar.`
                );

                return (
                  <article
                    key={produk.id}
                    className="bg-surface rounded-card border border-line shadow-card hover:shadow-lift transition-all duration-300 flex flex-col overflow-hidden"
                  >
                    {/* Gambar / Placeholder Produk */}
                    <div className="relative h-48 bg-cream-100 flex items-center justify-center overflow-hidden border-b border-line">
                      {produk.fotoProduk ? (
                        <img
                          src={produk.fotoProduk}
                          alt={produk.namaProduk}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-5xl select-none">
                          {produk.emoji || '🛍️'}
                        </span>
                      )}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-surface/95 text-bumi-700 border border-line shadow-xs">
                        {produk.kategori}
                      </span>
                    </div>

                    {/* Konten */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display font-bold text-lg text-ink leading-snug">
                            {produk.namaProduk}
                          </h3>
                        </div>

                        {/* Harga */}
                        <div>
                          {produk.harga !== null ? (
                            <p className="font-display font-bold text-base text-primary-700">
                              {formatRupiah(produk.harga)}
                              {produk.keteranganHarga && (
                                <span className="text-xs font-normal text-ink-muted ml-1.5">
                                  ({produk.keteranganHarga})
                                </span>
                              )}
                            </p>
                          ) : (
                            <p className="text-sm font-semibold text-bumi-700">
                              {produk.keteranganHarga || 'Hubungi Penjual'}
                            </p>
                          )}
                        </div>

                        <p className="text-sm text-ink-muted line-clamp-3 leading-relaxed">
                          {produk.deskripsi}
                        </p>
                      </div>

                      {/* Info Mitra & Tombol WA */}
                      <div className="pt-4 border-t border-line space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs text-ink-soft">
                          <span className="font-semibold truncate">
                            {produk.mitra.namaUsaha}
                          </span>
                          <QrisBadge status={produk.mitra.statusQris} />
                        </div>

                        {waUrl ? (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-wa-600 hover:bg-wa-700 text-white text-sm font-semibold transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>Pesan via WhatsApp</span>
                          </a>
                        ) : (
                          <div className="w-full text-center px-4 py-2 rounded-xl bg-cream-100 text-ink-muted text-xs font-medium">
                            Kunjungi langsung lokasi usaha
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* GRID MITRA UMKM */}
      {activeTab === 'MITRA' && (
        <>
          {filteredMitra.length === 0 ? (
            <div className="text-center py-16 bg-surface rounded-card border border-line">
              <p className="text-ink-muted text-sm">
                Belum ada mitra UMKM yang cocok dengan pencarian Anda.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMitra.map((mitra) => {
                const waUrl = getWhatsappLink(
                  mitra.noWhatsapp,
                  `Halo ${mitra.namaUsaha}, saya menemukan profil usaha Anda di website Teras Tanjungmekar.`
                );

                return (
                  <article
                    key={mitra.id}
                    className="bg-surface rounded-card border border-line shadow-card hover:shadow-lift transition-all duration-300 p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      {/* Header Kartu Mitra */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div className="w-14 h-14 rounded-2xl bg-cream-100 border border-line overflow-hidden flex items-center justify-center shrink-0">
                            {mitra.fotoUsaha ? (
                              <img
                                src={mitra.fotoUsaha}
                                alt={mitra.namaUsaha}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Store className="w-6 h-6 text-bumi-600" />
                            )}
                          </div>
                          <div>
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-700">
                              {mitra.kategori}
                            </span>
                            <h3 className="font-display font-bold text-lg text-ink">
                              {mitra.namaUsaha}
                            </h3>
                          </div>
                        </div>
                        <QrisBadge status={mitra.statusQris} />
                      </div>

                      {/* Detail Pemilik & Lama Usaha */}
                      <div className="flex flex-wrap items-center gap-4 text-xs text-ink-soft bg-cream-50 px-3.5 py-2.5 rounded-xl border border-line">
                        {mitra.namaPemilik && (
                          <span className="inline-flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-bumi-600" />
                            <span>Pemilik: {mitra.namaPemilik}</span>
                          </span>
                        )}
                        {mitra.lamaBerdiri && (
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-primary-600" />
                            <span>{mitra.lamaBerdiri}</span>
                          </span>
                        )}
                      </div>

                      {/* Catatan / Deskripsi Usaha */}
                      <div className="flex items-start gap-2 text-sm text-ink-muted leading-relaxed">
                        <Info className="w-4 h-4 text-langit-600 shrink-0 mt-1" />
                        <p>{mitra.catatan}</p>
                      </div>
                    </div>

                    {/* Aksi Kontak */}
                    <div className="pt-4 border-t border-line flex items-center justify-between gap-3">
                      {mitra.noWhatsapp ? (
                        <>
                          <span className="text-xs font-mono text-ink-muted">
                            +{mitra.noWhatsapp}
                          </span>
                          {waUrl && (
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-wa-600 hover:bg-wa-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                            >
                              <MessageCircle className="w-4 h-4" />
                              <span>Hubungi Mitra</span>
                            </a>
                          )}
                        </>
                      ) : (
                        <span className="text-xs text-ink-faint">
                          Kontak WhatsApp belum didata
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </section>
  );
}