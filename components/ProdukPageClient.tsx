'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ProdukCard, { type ProdukCardItem } from './ProdukCard';

interface Props {
  produkList: ProdukCardItem[];
  initialSearch?: string;
}

export default function ProdukPageClient({
  produkList,
  initialSearch = '',
}: Props) {
  const [selectedKategori, setSelectedKategori] = useState('SEMUA');
  const [search, setSearch] = useState(initialSearch);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(produkList.map((p) => p.kategori))).filter(
      Boolean
    );
    return ['SEMUA', ...unique];
  }, [produkList]);

  const filtered = useMemo(() => {
    return produkList.filter((item) => {
      const matchKat =
        selectedKategori === 'SEMUA' || item.kategori === selectedKategori;
      const q = search.toLowerCase();
      const matchQ =
        !q ||
        item.namaProduk.toLowerCase().includes(q) ||
        item.deskripsi.toLowerCase().includes(q) ||
        item.mitra.namaUsaha.toLowerCase().includes(q);
      return matchKat && matchQ;
    });
  }, [produkList, selectedKategori, search]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-line">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedKategori(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedKategori === cat
                  ? 'bg-ink text-white'
                  : 'text-ink-muted hover:text-ink hover:bg-cream-100'
              }`}
            >
              {cat === 'SEMUA' ? 'Semua' : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-4 h-4 text-ink-faint absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter produk atau toko..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-surface border border-line text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary-600"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface rounded-2xl border border-line p-12 text-center text-sm text-ink-muted">
          Tidak ada produk yang cocok dengan pencarian Anda.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((produk) => (
            <ProdukCard key={produk.id} produk={produk} />
          ))}
        </div>
      )}
    </div>
  );
}