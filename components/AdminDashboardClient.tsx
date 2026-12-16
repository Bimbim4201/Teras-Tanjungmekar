'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Store,
  ShoppingBag,
  Users,
  Plus,
  Pencil,
  Trash2,
  Search,
  LogOut,
  ExternalLink,
  X,
  QrCode,
  Image as ImageIcon,
} from 'lucide-react';
import ImageUploader from './ImageUploader';
import ThemeToggle from './ThemeToggle';

export interface AdminMitraItem {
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
}

export interface AdminProdukItem {
  id: string;
  slug: string;
  namaProduk: string;
  harga: number | null;
  keteranganHarga: string | null;
  deskripsi: string;
  fotoProduk: string | null;
  emoji: string | null;
  kategori: string;
  mitraId: string;
  mitra: {
    id: string;
    namaUsaha: string;
  };
}

export interface AdminPerangkatItem {
  id: string;
  jabatan: string;
  nama: string;
  urutan: number;
}

interface Props {
  adminName: string;
  initialMitra: AdminMitraItem[];
  initialProduk: AdminProdukItem[];
  initialPerangkat: AdminPerangkatItem[];
}

export default function AdminDashboardClient({
  adminName,
  initialMitra,
  initialProduk,
  initialPerangkat,
}: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'mitra' | 'produk' | 'perangkat'>(
    'mitra'
  );
  const [search, setSearch] = useState('');
  const [mitraList, setMitraList] = useState<AdminMitraItem[]>(initialMitra);
  const [produkList, setProdukList] =
    useState<AdminProdukItem[]>(initialProduk);
  const [perangkatList, setPerangkatList] =
    useState<AdminPerangkatItem[]>(initialPerangkat);

  const [saving, setSaving] = useState(false);

  // State Modal Mitra
  const [mitraModalOpen, setMitraModalOpen] = useState(false);
  const [editingMitra, setEditingMitra] = useState<AdminMitraItem | null>(null);
  const [mitraForm, setMitraForm] = useState({
    namaUsaha: '',
    namaPemilik: '',
    noWhatsapp: '',
    kategori: 'Makanan & Camilan',
    lamaBerdiri: '',
    tenagaKerja: '',
    statusQris: 'DALAM_PENDATAAN' as
      | 'TERSEDIA'
      | 'BELUM_ADA'
      | 'DALAM_PENDATAAN',
    metodePembayaran: '',
    statusData: 'LENGKAP' as 'LENGKAP' | 'SEBAGIAN' | 'PERLU_PENDATAAN',
    fotoUsaha: '',
    catatan: '',
  });

  // State Modal Produk
  const [produkModalOpen, setProdukModalOpen] = useState(false);
  const [editingProduk, setEditingProduk] = useState<AdminProdukItem | null>(
    null
  );
  const [produkForm, setProdukForm] = useState({
    mitraId: initialMitra[0]?.id || '',
    namaProduk: '',
    harga: '',
    keteranganHarga: '',
    kategori: 'Makanan & Camilan',
    fotoProduk: '',
    deskripsi: '',
  });

  // State Modal Perangkat Desa
  const [perangkatModalOpen, setPerangkatModalOpen] = useState(false);
  const [editingPerangkat, setEditingPerangkat] =
    useState<AdminPerangkatItem | null>(null);
  const [perangkatForm, setPerangkatForm] = useState({
    jabatan: '',
    nama: '',
    urutan: '1',
  });

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  // --- HANDLER MITRA ---
  const openAddMitra = () => {
    setEditingMitra(null);
    setMitraForm({
      namaUsaha: '',
      namaPemilik: '',
      noWhatsapp: '',
      kategori: 'Makanan & Camilan',
      lamaBerdiri: '',
      tenagaKerja: '',
      statusQris: 'DALAM_PENDATAAN',
      metodePembayaran: '',
      statusData: 'LENGKAP',
      fotoUsaha: '',
      catatan: '',
    });
    setMitraModalOpen(true);
  };

  const openEditMitra = (m: AdminMitraItem) => {
    setEditingMitra(m);
    setMitraForm({
      namaUsaha: m.namaUsaha,
      namaPemilik: m.namaPemilik || '',
      noWhatsapp: m.noWhatsapp || '',
      kategori: m.kategori,
      lamaBerdiri: m.lamaBerdiri || '',
      tenagaKerja: m.tenagaKerja || '',
      statusQris: m.statusQris,
      metodePembayaran: m.metodePembayaran || '',
      statusData: m.statusData,
      fotoUsaha: m.fotoUsaha || '',
      catatan: m.catatan,
    });
    setMitraModalOpen(true);
  };

  const saveMitra = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingMitra
        ? `/api/mitra/${editingMitra.id}`
        : '/api/mitra';
      const method = editingMitra ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mitraForm),
      });
      const json = await res.json();
      if (!res.ok) {
        alert(json.error || 'Gagal menyimpan data mitra.');
        return;
      }

      if (editingMitra) {
        setMitraList((prev) =>
          prev.map((item) => (item.id === editingMitra.id ? json.data : item))
        );
      } else {
        setMitraList((prev) => [json.data, ...prev]);
      }
      setMitraModalOpen(false);
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  const deleteMitra = async (id: string, nama: string) => {
    if (!confirm(`Hapus mitra "${nama}" beserta seluruh produknya?`)) return;
    const res = await fetch(`/api/mitra/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setMitraList((prev) => prev.filter((m) => m.id !== id));
      setProdukList((prev) => prev.filter((p) => p.mitraId !== id));
      router.refresh();
    }
  };

  // --- HANDLER PRODUK ---
  const openAddProduk = () => {
    setEditingProduk(null);
    setProdukForm({
      mitraId: mitraList[0]?.id || '',
      namaProduk: '',
      harga: '',
      keteranganHarga: '',
      kategori: 'Makanan & Camilan',
      fotoProduk: '',
      deskripsi: '',
    });
    setProdukModalOpen(true);
  };

  const openEditProduk = (p: AdminProdukItem) => {
    setEditingProduk(p);
    setProdukForm({
      mitraId: p.mitraId,
      namaProduk: p.namaProduk,
      harga: p.harga !== null ? String(p.harga) : '',
      keteranganHarga: p.keteranganHarga || '',
      kategori: p.kategori,
      fotoProduk: p.fotoProduk || '',
      deskripsi: p.deskripsi,
    });
    setProdukModalOpen(true);
  };

  const saveProduk = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...produkForm,
        harga: produkForm.harga.trim() === '' ? null : Number(produkForm.harga),
      };
      const url = editingProduk
        ? `/api/produk/${editingProduk.id}`
        : '/api/produk';
      const method = editingProduk ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        alert(json.error || 'Gagal menyimpan produk.');
        return;
      }

      if (editingProduk) {
        setProdukList((prev) =>
          prev.map((item) => (item.id === editingProduk.id ? json.data : item))
        );
      } else {
        setProdukList((prev) => [json.data, ...prev]);
      }
      setProdukModalOpen(false);
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  const deleteProduk = async (id: string, nama: string) => {
    if (!confirm(`Hapus produk "${nama}"?`)) return;
    const res = await fetch(`/api/produk/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setProdukList((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
    }
  };

  // --- HANDLER PERANGKAT DESA ---
  const openAddPerangkat = () => {
    setEditingPerangkat(null);
    setPerangkatForm({
      jabatan: '',
      nama: '',
      urutan: String(perangkatList.length + 1),
    });
    setPerangkatModalOpen(true);
  };

  const openEditPerangkat = (item: AdminPerangkatItem) => {
    setEditingPerangkat(item);
    setPerangkatForm({
      jabatan: item.jabatan,
      nama: item.nama,
      urutan: String(item.urutan),
    });
    setPerangkatModalOpen(true);
  };

  const savePerangkat = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingPerangkat
        ? `/api/perangkat-desa/${editingPerangkat.id}`
        : '/api/perangkat-desa';
      const method = editingPerangkat ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jabatan: perangkatForm.jabatan,
          nama: perangkatForm.nama,
          urutan: Number(perangkatForm.urutan) || 1,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        alert(json.error || 'Gagal menyimpan data perangkat desa.');
        return;
      }

      if (editingPerangkat) {
        setPerangkatList((prev) =>
          prev
            .map((item) =>
              item.id === editingPerangkat.id ? json.data : item
            )
            .sort((a, b) => a.urutan - b.urutan)
        );
      } else {
        setPerangkatList((prev) =>
          [...prev, json.data].sort((a, b) => a.urutan - b.urutan)
        );
      }
      setPerangkatModalOpen(false);
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  const deletePerangkat = async (id: string, nama: string) => {
    if (!confirm(`Hapus perangkat desa "${nama}"?`)) return;
    const res = await fetch(`/api/perangkat-desa/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setPerangkatList((prev) => prev.filter((item) => item.id !== id));
      router.refresh();
    }
  };

  const q = search.toLowerCase();
  const filteredMitra = mitraList.filter(
    (m) =>
      m.namaUsaha.toLowerCase().includes(q) ||
      (m.namaPemilik && m.namaPemilik.toLowerCase().includes(q)) ||
      m.kategori.toLowerCase().includes(q)
  );
  const filteredProduk = produkList.filter(
    (p) =>
      p.namaProduk.toLowerCase().includes(q) ||
      p.mitra.namaUsaha.toLowerCase().includes(q) ||
      p.kategori.toLowerCase().includes(q)
  );
  const filteredPerangkat = perangkatList.filter(
    (item) =>
      item.nama.toLowerCase().includes(q) ||
      item.jabatan.toLowerCase().includes(q)
  );

  const qrisCount = mitraList.filter((m) => m.statusQris === 'TERSEDIA').length;

  return (
    <div className="min-h-screen bg-canvas text-ink pb-20">
      {/* Header Admin */}
      <header className="bg-surface border-b border-line sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg overflow-hidden border border-line bg-white shrink-0">
              <img
                src="/logo.jpeg"
                alt="Logo"
                className="w-full h-full object-cover scale-125"
              />
            </div>
            <div>
              <h1 className="font-display font-bold text-sm sm:text-base text-ink leading-tight">
                Dashboard Perangkat Desa
              </h1>
              <p className="text-[11px] text-ink-muted">
                Masuk sebagai <strong className="text-ink">{adminName}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-line bg-surface hover:bg-cream-100 text-xs font-semibold text-ink transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lihat Website</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-bumi-700 hover:bg-bumi-800 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        {/* Ringkasan Statistik */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface rounded-2xl border border-line p-5">
            <p className="text-xs text-ink-muted">Total Mitra UMKM</p>
            <p className="font-display font-bold text-2xl text-ink mt-1">
              {mitraList.length} Usaha
            </p>
          </div>
          <div className="bg-surface rounded-2xl border border-line p-5">
            <p className="text-xs text-ink-muted">Total Produk UMKM</p>
            <p className="font-display font-bold text-2xl text-primary-700 mt-1">
              {produkList.length} Item
            </p>
          </div>
          <div className="bg-surface rounded-2xl border border-line p-5">
            <p className="text-xs text-ink-muted">Mitra QRIS Aktif</p>
            <p className="font-display font-bold text-2xl text-bumi-600 mt-1">
              {qrisCount} Mitra
            </p>
          </div>
        </div>

        {/* Kontrol Tab & Pencarian */}
        <div className="bg-surface rounded-2xl border border-line p-4 sm:p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-cream-100 border border-line">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('mitra');
                  setSearch('');
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'mitra'
                    ? 'bg-primary-600 text-white shadow-xs'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Mitra UMKM ({mitraList.length})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('produk');
                  setSearch('');
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'produk'
                    ? 'bg-primary-600 text-white shadow-xs'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Produk UMKM ({produkList.length})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('perangkat');
                  setSearch('');
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'perangkat'
                    ? 'bg-primary-600 text-white shadow-xs'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Perangkat Desa ({perangkatList.length})</span>
              </button>
            </div>

            {activeTab === 'mitra' && (
              <button
                type="button"
                onClick={openAddMitra}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Mitra UMKM</span>
              </button>
            )}

            {activeTab === 'produk' && (
              <button
                type="button"
                onClick={openAddProduk}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Produk UMKM</span>
              </button>
            )}

            {activeTab === 'perangkat' && (
              <button
                type="button"
                onClick={openAddPerangkat}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Perangkat Desa</span>
              </button>
            )}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                activeTab === 'mitra'
                  ? 'Cari nama usaha, pemilik, atau kategori...'
                  : activeTab === 'produk'
                  ? 'Cari nama produk atau mitra usaha...'
                  : 'Cari nama pejabat atau jabatan perangkat desa...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary-600"
            />
          </div>
        </div>

        {/* TAB 1: TABEL MITRA UMKM */}
        {activeTab === 'mitra' && (
          <div className="bg-surface rounded-2xl border border-line overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-line bg-cream-50 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="py-3.5 px-5">Usaha &amp; Foto</th>
                  <th className="py-3.5 px-4">Kategori</th>
                  <th className="py-3.5 px-4">Tenaga Kerja</th>
                  <th className="py-3.5 px-4">QRIS</th>
                  <th className="py-3.5 px-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs sm:text-sm">
                {filteredMitra.map((m) => (
                  <tr
                    key={m.id}
                    className="hover:bg-cream-50/70 transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        {m.fotoUsaha ? (
                          <img
                            src={m.fotoUsaha}
                            alt={m.namaUsaha}
                            className="w-11 h-11 rounded-lg object-cover border border-line shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-lg bg-cream-100 border border-line flex items-center justify-center text-ink-faint shrink-0">
                            <ImageIcon className="w-4 h-4" />
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-ink">{m.namaUsaha}</p>
                          <p className="text-xs text-ink-muted">
                            {m.namaPemilik || 'Pemilik belum didata'} &bull;{' '}
                            {m.lamaBerdiri || 'Belum tercatat'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-cream-100 text-ink-soft">
                        {m.kategori}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-ink-soft">
                      {m.tenagaKerja || '-'}
                    </td>
                    <td className="py-3.5 px-4">
                      {m.statusQris === 'TERSEDIA' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-gold-300/30 text-ink">
                          <QrCode className="w-3 h-3 text-primary-700" />
                          Tersedia
                        </span>
                      ) : m.statusQris === 'BELUM_ADA' ? (
                        <span className="text-xs text-ink-muted">Belum Ada</span>
                      ) : (
                        <span className="text-xs text-primary-700 font-medium">
                          Pendataan
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditMitra(m)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMitra(m.id, m.namaUsaha)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 2: TABEL PRODUK UMKM */}
        {activeTab === 'produk' && (
          <div className="bg-surface rounded-2xl border border-line overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-line bg-cream-50 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="py-3.5 px-5">Produk &amp; Foto</th>
                  <th className="py-3.5 px-4">Mitra Usaha</th>
                  <th className="py-3.5 px-4">Harga</th>
                  <th className="py-3.5 px-4">Kategori</th>
                  <th className="py-3.5 px-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs sm:text-sm">
                {filteredProduk.map((p) => (
                  <tr
                    key={p.id}
                    className="hover:bg-cream-50/70 transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        {p.fotoProduk ? (
                          <img
                            src={p.fotoProduk}
                            alt={p.namaProduk}
                            className="w-11 h-11 rounded-lg object-cover border border-line shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-lg bg-cream-100 border border-line flex items-center justify-center text-ink-faint shrink-0">
                            <ImageIcon className="w-4 h-4" />
                          </div>
                        )}
                        <div className="max-w-xs">
                          <p className="font-semibold text-ink line-clamp-1">
                            {p.namaProduk}
                          </p>
                          <p className="text-xs text-ink-muted line-clamp-1">
                            {p.deskripsi}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-ink-soft">
                      {p.mitra.namaUsaha}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-semibold text-primary-700">
                      {p.harga !== null
                        ? `Rp ${p.harga.toLocaleString('id-ID')}`
                        : p.keteranganHarga || 'Hubungi Penjual'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-cream-100 text-ink-soft">
                        {p.kategori}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditProduk(p)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduk(p.id, p.namaProduk)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: STRUKTUR PERANGKAT DESA */}
        {activeTab === 'perangkat' && (
          <div className="bg-surface rounded-2xl border border-line overflow-x-auto">
            <div className="px-5 py-4 border-b border-line bg-cream-50/60 flex items-center justify-between">
              <p className="text-xs text-ink-muted">
                Perubahan nama atau jabatan di bawah ini akan langsung tampil
                pada kartu <strong>Struktur Pemerintahan Desa</strong> di halaman{' '}
                <Link
                  href="/profil-desa"
                  className="text-primary-700 font-semibold underline"
                >
                  Profil Desa
                </Link>
                .
              </p>
            </div>
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-line bg-cream-50 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="py-3.5 px-5 w-20">Urutan</th>
                  <th className="py-3.5 px-4">Jabatan</th>
                  <th className="py-3.5 px-4">Nama Pejabat</th>
                  <th className="py-3.5 px-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs sm:text-sm">
                {filteredPerangkat.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-cream-50/70 transition-colors"
                  >
                    <td className="py-3.5 px-5 font-semibold text-ink-muted">
                      #{item.urutan}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-ink-soft">
                      {item.jabatan}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-ink">
                      {item.nama}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditPerangkat(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deletePerangkat(item.id, item.nama)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL TAMBAH / EDIT MITRA */}
      {mitraModalOpen && (
        <div
          onClick={() => setMitraModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-2xl border border-line shadow-lift w-full max-w-xl p-6 space-y-5 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-line pb-3.5">
              <h3 className="font-display font-bold text-lg text-ink">
                {editingMitra ? 'Edit Mitra UMKM' : 'Tambah Mitra UMKM Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setMitraModalOpen(false)}
                className="p-1.5 rounded-lg text-ink-muted hover:bg-cream-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={saveMitra} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Nama Usaha *
                  </label>
                  <input
                    type="text"
                    required
                    value={mitraForm.namaUsaha}
                    onChange={(e) =>
                      setMitraForm({ ...mitraForm, namaUsaha: e.target.value })
                    }
                    placeholder="Contoh: Rengginang Ibu Wangsih"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Nama Pemilik
                  </label>
                  <input
                    type="text"
                    value={mitraForm.namaPemilik}
                    onChange={(e) =>
                      setMitraForm({
                        ...mitraForm,
                        namaPemilik: e.target.value,
                      })
                    }
                    placeholder="Contoh: Ibu Wangsih"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Nomor WhatsApp
                  </label>
                  <input
                    type="text"
                    value={mitraForm.noWhatsapp}
                    onChange={(e) =>
                      setMitraForm({ ...mitraForm, noWhatsapp: e.target.value })
                    }
                    placeholder="083873438550"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Kategori Usaha *
                  </label>
                  <input
                    type="text"
                    required
                    value={mitraForm.kategori}
                    onChange={(e) =>
                      setMitraForm({ ...mitraForm, kategori: e.target.value })
                    }
                    placeholder="Makanan & Camilan"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Lama Usaha Berdiri
                  </label>
                  <input
                    type="text"
                    value={mitraForm.lamaBerdiri}
                    onChange={(e) =>
                      setMitraForm({
                        ...mitraForm,
                        lamaBerdiri: e.target.value,
                      })
                    }
                    placeholder="Contoh: 5 tahun dibuka"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Jumlah / Tenaga Kerja
                  </label>
                  <input
                    type="text"
                    value={mitraForm.tenagaKerja}
                    onChange={(e) =>
                      setMitraForm({
                        ...mitraForm,
                        tenagaKerja: e.target.value,
                      })
                    }
                    placeholder="Contoh: 5 Orang / Usaha Mandiri"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Status Pembayaran QRIS
                  </label>
                  <select
                    value={mitraForm.statusQris}
                    onChange={(e) =>
                      setMitraForm({
                        ...mitraForm,
                        statusQris: e.target.value as
                          | 'TERSEDIA'
                          | 'BELUM_ADA'
                          | 'DALAM_PENDATAAN',
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  >
                    <option value="DALAM_PENDATAAN">Dalam Pendataan</option>
                    <option value="TERSEDIA">Tersedia (QRIS Aktif)</option>
                    <option value="BELUM_ADA">Belum Ada QRIS</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Keterangan Pembayaran
                  </label>
                  <input
                    type="text"
                    value={mitraForm.metodePembayaran}
                    onChange={(e) =>
                      setMitraForm({
                        ...mitraForm,
                        metodePembayaran: e.target.value,
                      })
                    }
                    placeholder="Contoh: Tunai & QRIS"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
              </div>

              <ImageUploader
                label="Foto Tempat Usaha / Produk Utama (Opsional)"
                value={mitraForm.fotoUsaha}
                onChange={(val) =>
                  setMitraForm({ ...mitraForm, fotoUsaha: val })
                }
              />

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Deskripsi / Catatan Distribusi Usaha *
                </label>
                <textarea
                  required
                  rows={3}
                  value={mitraForm.catatan}
                  onChange={(e) =>
                    setMitraForm({ ...mitraForm, catatan: e.target.value })
                  }
                  placeholder="Jelaskan profil usaha, layanan, atau catatan pengiriman..."
                  className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setMitraModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-line text-xs font-semibold text-ink-soft hover:bg-cream-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold disabled:opacity-60 cursor-pointer"
                >
                  {saving ? 'Menyimpan...' : 'Simpan Mitra'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL TAMBAH / EDIT PRODUK */}
      {produkModalOpen && (
        <div
          onClick={() => setProdukModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-2xl border border-line shadow-lift w-full max-w-xl p-6 space-y-5 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-line pb-3.5">
              <h3 className="font-display font-bold text-lg text-ink">
                {editingProduk ? 'Edit Produk UMKM' : 'Tambah Produk UMKM Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setProdukModalOpen(false)}
                className="p-1.5 rounded-lg text-ink-muted hover:bg-cream-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={saveProduk} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Mitra UMKM Pemilik Produk *
                </label>
                <select
                  required
                  value={produkForm.mitraId}
                  onChange={(e) =>
                    setProdukForm({ ...produkForm, mitraId: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                >
                  {mitraList.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.namaUsaha}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    required
                    value={produkForm.namaProduk}
                    onChange={(e) =>
                      setProdukForm({
                        ...produkForm,
                        namaProduk: e.target.value,
                      })
                    }
                    placeholder="Contoh: Rengginang Ketan Asli"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Kategori Produk *
                  </label>
                  <input
                    type="text"
                    required
                    value={produkForm.kategori}
                    onChange={(e) =>
                      setProdukForm({ ...produkForm, kategori: e.target.value })
                    }
                    placeholder="Makanan & Camilan"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Harga (Angka Rupiah, Opsional)
                  </label>
                  <input
                    type="number"
                    value={produkForm.harga}
                    onChange={(e) =>
                      setProdukForm({ ...produkForm, harga: e.target.value })
                    }
                    placeholder="15000 (kosongkan jika bervariasi)"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Keterangan Harga / Satuan
                  </label>
                  <input
                    type="text"
                    value={produkForm.keteranganHarga}
                    onChange={(e) =>
                      setProdukForm({
                        ...produkForm,
                        keteranganHarga: e.target.value,
                      })
                    }
                    placeholder="per bungkus / Hubungi Penjual"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                  />
                </div>
              </div>

              <ImageUploader
                label="Foto Produk UMKM (Opsional)"
                value={produkForm.fotoProduk}
                onChange={(val) =>
                  setProdukForm({ ...produkForm, fotoProduk: val })
                }
              />

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Deskripsi Produk *
                </label>
                <textarea
                  required
                  rows={3}
                  value={produkForm.deskripsi}
                  onChange={(e) =>
                    setProdukForm({ ...produkForm, deskripsi: e.target.value })
                  }
                  placeholder="Jelaskan keunggulan, komposisi, atau ukuran produk..."
                  className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setProdukModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-line text-xs font-semibold text-ink-soft hover:bg-cream-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold disabled:opacity-60 cursor-pointer"
                >
                  {saving ? 'Menyimpan...' : 'Simpan Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL TAMBAH / EDIT PERANGKAT DESA */}
      {perangkatModalOpen && (
        <div
          onClick={() => setPerangkatModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-2xl border border-line shadow-lift w-full max-w-md p-6 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-line pb-3.5">
              <h3 className="font-display font-bold text-lg text-ink">
                {editingPerangkat
                  ? 'Edit Perangkat Desa'
                  : 'Tambah Perangkat Desa'}
              </h3>
              <button
                type="button"
                onClick={() => setPerangkatModalOpen(false)}
                className="p-1.5 rounded-lg text-ink-muted hover:bg-cream-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={savePerangkat} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Jabatan *
                </label>
                <input
                  type="text"
                  required
                  value={perangkatForm.jabatan}
                  onChange={(e) =>
                    setPerangkatForm({
                      ...perangkatForm,
                      jabatan: e.target.value,
                    })
                  }
                  placeholder="Contoh: Kepala Desa / Sekretaris Desa"
                  className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Nama Lengkap &amp; Gelar *
                </label>
                <input
                  type="text"
                  required
                  value={perangkatForm.nama}
                  onChange={(e) =>
                    setPerangkatForm({ ...perangkatForm, nama: e.target.value })
                  }
                  placeholder="Contoh: Ade Lukmanul Hakim, A.Md"
                  className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Nomor Urut Tampilan
                </label>
                <input
                  type="number"
                  min={1}
                  value={perangkatForm.urutan}
                  onChange={(e) =>
                    setPerangkatForm({
                      ...perangkatForm,
                      urutan: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-xs sm:text-sm text-ink focus:outline-none focus:border-primary-600"
                />
                <p className="text-[11px] text-ink-muted mt-1">
                  Urutan #1 ditampilkan sebagai pimpinan tertinggi (Kepala
                  Desa).
                </p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setPerangkatModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-line text-xs font-semibold text-ink-soft hover:bg-cream-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold disabled:opacity-60 cursor-pointer"
                >
                  {saving ? 'Menyimpan...' : 'Simpan Data'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}