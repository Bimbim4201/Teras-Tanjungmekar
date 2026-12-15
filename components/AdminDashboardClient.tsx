'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Store,
  ShoppingBag,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ExternalLink,
  Search,
  X,
  QrCode,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

export interface AdminMitra {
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

export interface AdminProduk {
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

interface Props {
  admin: { name: string; username: string };
  initialMitra: AdminMitra[];
  initialProduk: AdminProduk[];
}

function formatRupiah(angka: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(angka);
}

export default function AdminDashboardClient({
  admin,
  initialMitra,
  initialProduk,
}: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'MITRA' | 'PRODUK'>('MITRA');
  const [mitraList, setMitraList] = useState<AdminMitra[]>(initialMitra);
  const [produkList, setProdukList] = useState<AdminProduk[]>(initialProduk);
  const [search, setSearch] = useState('');

  // Notifikasi Feedback
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Modal State Mitra
  const [mitraModalOpen, setMitraModalOpen] = useState(false);
  const [editingMitra, setEditingMitra] = useState<AdminMitra | null>(null);
  const [mitraForm, setMitraForm] = useState({
    namaUsaha: '',
    namaPemilik: '',
    noWhatsapp: '',
    lamaBerdiri: '',
    statusQris: 'DALAM_PENDATAAN' as 'TERSEDIA' | 'BELUM_ADA' | 'DALAM_PENDATAAN',
    catatan: '',
    fotoUsaha: '',
    kategori: 'Kuliner & Olahan',
    statusData: 'LENGKAP' as 'LENGKAP' | 'SEBAGIAN' | 'PERLU_PENDATAAN',
    tenagaKerja: '',
    metodePembayaran: '',
  });

  // Modal State Produk
  const [produkModalOpen, setProdukModalOpen] = useState(false);
  const [editingProduk, setEditingProduk] = useState<AdminProduk | null>(null);
  const [produkForm, setProdukForm] = useState({
    namaProduk: '',
    harga: '',
    keteranganHarga: '',
    deskripsi: '',
    fotoProduk: '',
    emoji: '🛍️',
    kategori: 'Makanan & Camilan',
    mitraId: initialMitra[0]?.id || '',
  });

  const [submitting, setSubmitting] = useState(false);

  function showToast(type: 'success' | 'error', text: string) {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  // ================= CRUD MITRA UMKM =================
  function openCreateMitra() {
    setEditingMitra(null);
    setMitraForm({
      namaUsaha: '',
      namaPemilik: '',
      noWhatsapp: '',
      lamaBerdiri: '',
      statusQris: 'DALAM_PENDATAAN',
      catatan: '',
      fotoUsaha: '',
      kategori: 'Kuliner & Olahan',
      statusData: 'LENGKAP',
      tenagaKerja: '',
      metodePembayaran: '',
    });
    setMitraModalOpen(true);
  }

  function openEditMitra(m: AdminMitra) {
    setEditingMitra(m);
    setMitraForm({
      namaUsaha: m.namaUsaha,
      namaPemilik: m.namaPemilik || '',
      noWhatsapp: m.noWhatsapp || '',
      lamaBerdiri: m.lamaBerdiri || '',
      statusQris: m.statusQris,
      catatan: m.catatan,
      fotoUsaha: m.fotoUsaha || '',
      kategori: m.kategori,
      statusData: m.statusData,
      tenagaKerja: m.tenagaKerja || '',
      metodePembayaran: m.metodePembayaran || '',
    });
    setMitraModalOpen(true);
  }

  async function handleSaveMitra(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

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

      const result = await res.json();
      if (!res.ok) {
        showToast('error', result.error || 'Gagal menyimpan data mitra.');
        setSubmitting(false);
        return;
      }

      if (editingMitra) {
        setMitraList((prev) =>
          prev.map((item) => (item.id === editingMitra.id ? result.data : item))
        );
        // Perbarui nama usaha pada daftar produk terkait
        setProdukList((prev) =>
          prev.map((p) =>
            p.mitraId === editingMitra.id
              ? { ...p, mitra: { id: result.data.id, namaUsaha: result.data.namaUsaha } }
              : p
          )
        );
        showToast('success', 'Data mitra UMKM berhasil diperbarui.');
      } else {
        setMitraList((prev) => [result.data, ...prev]);
        showToast('success', 'Mitra UMKM baru berhasil ditambahkan.');
      }

      setMitraModalOpen(false);
      router.refresh();
    } catch {
      showToast('error', 'Terjadi kesalahan jaringan.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteMitra(mitra: AdminMitra) {
    const confirmed = window.confirm(
      `Yakin ingin menghapus mitra "${mitra.namaUsaha}"? Semua produk milik mitra ini juga akan ikut terhapus.`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/mitra/${mitra.id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        showToast('error', data.error || 'Gagal menghapus mitra.');
        return;
      }

      setMitraList((prev) => prev.filter((item) => item.id !== mitra.id));
      setProdukList((prev) => prev.filter((p) => p.mitraId !== mitra.id));
      showToast('success', `Mitra "${mitra.namaUsaha}" berhasil dihapus.`);
      router.refresh();
    } catch {
      showToast('error', 'Terjadi kesalahan saat menghapus data.');
    }
  }

  // ================= CRUD PRODUK UMKM =================
  function openCreateProduk() {
    if (mitraList.length === 0) {
      showToast('error', 'Tambahkan minimal 1 Mitra UMKM terlebih dahulu.');
      return;
    }
    setEditingProduk(null);
    setProdukForm({
      namaProduk: '',
      harga: '',
      keteranganHarga: '',
      deskripsi: '',
      fotoProduk: '',
      emoji: '🛍️',
      kategori: 'Makanan & Camilan',
      mitraId: mitraList[0].id,
    });
    setProdukModalOpen(true);
  }

  function openEditProduk(p: AdminProduk) {
    setEditingProduk(p);
    setProdukForm({
      namaProduk: p.namaProduk,
      harga: p.harga !== null ? String(p.harga) : '',
      keteranganHarga: p.keteranganHarga || '',
      deskripsi: p.deskripsi,
      fotoProduk: p.fotoProduk || '',
      emoji: p.emoji || '🛍️',
      kategori: p.kategori,
      mitraId: p.mitraId,
    });
    setProdukModalOpen(true);
  }

  async function handleSaveProduk(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    try {
      const url = editingProduk
        ? `/api/produk/${editingProduk.id}`
        : '/api/produk';
      const method = editingProduk ? 'PUT' : 'POST';

      const payload = {
        ...produkForm,
        harga: produkForm.harga === '' ? null : Number(produkForm.harga),
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) {
        showToast('error', result.error || 'Gagal menyimpan produk.');
        setSubmitting(false);
        return;
      }

      if (editingProduk) {
        setProdukList((prev) =>
          prev.map((item) => (item.id === editingProduk.id ? result.data : item))
        );
        showToast('success', 'Data produk berhasil diperbarui.');
      } else {
        setProdukList((prev) => [result.data, ...prev]);
        showToast('success', 'Produk baru berhasil ditambahkan.');
      }

      setProdukModalOpen(false);
      router.refresh();
    } catch {
      showToast('error', 'Terjadi kesalahan jaringan.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteProduk(produk: AdminProduk) {
    const confirmed = window.confirm(
      `Yakin ingin menghapus produk "${produk.namaProduk}"?`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/produk/${produk.id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        showToast('error', data.error || 'Gagal menghapus produk.');
        return;
      }

      setProdukList((prev) => prev.filter((item) => item.id !== produk.id));
      showToast('success', `Produk "${produk.namaProduk}" berhasil dihapus.`);
      router.refresh();
    } catch {
      showToast('error', 'Terjadi kesalahan saat menghapus produk.');
    }
  }

  // Filter Pencarian
  const filteredMitra = mitraList.filter((m) => {
    const q = search.toLowerCase();
    return (
      !q ||
      m.namaUsaha.toLowerCase().includes(q) ||
      (m.namaPemilik && m.namaPemilik.toLowerCase().includes(q)) ||
      m.kategori.toLowerCase().includes(q)
    );
  });

  const filteredProduk = produkList.filter((p) => {
    const q = search.toLowerCase();
    return (
      !q ||
      p.namaProduk.toLowerCase().includes(q) ||
      p.mitra.namaUsaha.toLowerCase().includes(q) ||
      p.kategori.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-background">
      {/* TOP BAR ADMIN */}
      <header className="bg-surface border-b border-line sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-line bg-cream-50">
              <img
                src="/logo.jpeg"
                alt="Logo"
                className="w-full h-full object-cover object-center scale-125"
              />
            </div>
            <div>
              <h1 className="font-display font-bold text-sm sm:text-base text-primary-700 leading-none">
                Dashboard Perangkat Desa
              </h1>
              <p className="text-[11px] text-ink-muted mt-1">
                Masuk sebagai <strong className="text-ink">{admin.name}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-ink-soft hover:bg-cream-100 border border-line transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lihat Website</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-bumi-600 hover:bg-bumi-700 text-white transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm">
          <div
            className={`px-4 py-3 rounded-xl shadow-lift border flex items-center gap-2.5 text-sm font-medium ${
              toast.type === 'success'
                ? 'bg-primary-700 text-white border-primary-800'
                : 'bg-red-600 text-white border-red-700'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      {/* KONTEN UTAMA DASHBOARD */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Statistik Ringkas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface rounded-card border border-line p-5 shadow-card">
            <p className="text-xs font-medium text-ink-muted">Total Mitra UMKM</p>
            <p className="font-display text-2xl font-bold text-ink mt-1">
              {mitraList.length} Usaha
            </p>
          </div>
          <div className="bg-surface rounded-card border border-line p-5 shadow-card">
            <p className="text-xs font-medium text-ink-muted">Total Produk UMKM</p>
            <p className="font-display text-2xl font-bold text-primary-700 mt-1">
              {produkList.length} Item
            </p>
          </div>
          <div className="bg-surface rounded-card border border-line p-5 shadow-card">
            <p className="text-xs font-medium text-ink-muted">Mitra QRIS Aktif</p>
            <p className="font-display text-2xl font-bold text-bumi-700 mt-1">
              {mitraList.filter((m) => m.statusQris === 'TERSEDIA').length} Mitra
            </p>
          </div>
        </div>

        {/* Kontrol Tab, Pencarian & Tombol Tambah */}
        <div className="bg-surface rounded-card border border-line p-4 sm:p-5 shadow-card space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex p-1 rounded-xl bg-cream-100 border border-line self-start">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('MITRA');
                  setSearch('');
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'MITRA'
                    ? 'bg-primary-600 text-white shadow-xs'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                <Store className="w-4 h-4" />
                <span>Mitra UMKM ({mitraList.length})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('PRODUK');
                  setSearch('');
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'PRODUK'
                    ? 'bg-primary-600 text-white shadow-xs'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Produk UMKM ({produkList.length})</span>
              </button>
            </div>

            <button
              type="button"
              onClick={activeTab === 'MITRA' ? openCreateMitra : openCreateProduk}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>
                {activeTab === 'MITRA' ? 'Tambah Mitra UMKM' : 'Tambah Produk UMKM'}
              </span>
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                activeTab === 'MITRA'
                  ? 'Cari nama usaha, pemilik, atau kategori...'
                  : 'Cari nama produk atau nama mitra...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-50 border border-line text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary-600"
            />
          </div>
        </div>

        {/* TABEL DATA MITRA UMKM */}
        {activeTab === 'MITRA' && (
          <div className="bg-surface rounded-card border border-line shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-cream-100/80 border-b border-line text-xs font-bold uppercase tracking-wider text-ink-soft">
                    <th className="py-3.5 px-4">Nama Usaha &amp; Pemilik</th>
                    <th className="py-3.5 px-4">Kategori</th>
                    <th className="py-3.5 px-4">WhatsApp</th>
                    <th className="py-3.5 px-4">QRIS</th>
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-sm">
                  {filteredMitra.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-10 text-center text-ink-muted text-sm"
                      >
                        Tidak ada data mitra UMKM ditemukan.
                      </td>
                    </tr>
                  ) : (
                    filteredMitra.map((m) => (
                      <tr key={m.id} className="hover:bg-cream-50/70">
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-ink">{m.namaUsaha}</p>
                          <p className="text-xs text-ink-muted">
                            {m.namaPemilik || 'Pemilik belum didata'}
                            {m.lamaBerdiri ? ` • ${m.lamaBerdiri}` : ''}
                          </p>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-cream-100 text-bumi-800">
                            {m.kategori}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-ink-soft">
                          {m.noWhatsapp ? `+${m.noWhatsapp}` : '-'}
                        </td>
                        <td className="py-3.5 px-4">
                          {m.statusQris === 'TERSEDIA' ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gold-200 text-ink">
                              <QrCode className="w-3 h-3 text-primary-700" />
                              Tersedia
                            </span>
                          ) : m.statusQris === 'BELUM_ADA' ? (
                            <span className="text-xs text-ink-muted">Belum Ada</span>
                          ) : (
                            <span className="text-xs text-langit-700">Pendataan</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEditMitra(m)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-langit-100 hover:bg-langit-200 text-langit-900 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteMitra(m)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-700 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TABEL DATA PRODUK UMKM */}
        {activeTab === 'PRODUK' && (
          <div className="bg-surface rounded-card border border-line shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-cream-100/80 border-b border-line text-xs font-bold uppercase tracking-wider text-ink-soft">
                    <th className="py-3.5 px-4">Produk</th>
                    <th className="py-3.5 px-4">Mitra Usaha</th>
                    <th className="py-3.5 px-4">Harga</th>
                    <th className="py-3.5 px-4">Kategori</th>
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-sm">
                  {filteredProduk.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-10 text-center text-ink-muted text-sm"
                      >
                        Tidak ada data produk UMKM ditemukan.
                      </td>
                    </tr>
                  ) : (
                    filteredProduk.map((p) => (
                      <tr key={p.id} className="hover:bg-cream-50/70">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">{p.emoji || '🛍️'}</span>
                            <div>
                              <p className="font-semibold text-ink">{p.namaProduk}</p>
                              <p className="text-xs text-ink-muted line-clamp-1 max-w-xs">
                                {p.deskripsi}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-xs font-medium text-ink-soft">
                          {p.mitra.namaUsaha}
                        </td>
                        <td className="py-3.5 px-4 text-xs font-semibold text-primary-700">
                          {p.harga !== null
                            ? formatRupiah(p.harga)
                            : p.keteranganHarga || 'Hubungi Penjual'}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-cream-100 text-bumi-800">
                            {p.kategori}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEditProduk(p)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-langit-100 hover:bg-langit-200 text-langit-900 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduk(p)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-700 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* ================= MODAL FORM MITRA UMKM ================= */}
      {mitraModalOpen && (
        <div className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-surface rounded-panel border border-line shadow-lift w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-line flex items-center justify-between sticky top-0 bg-surface z-10">
              <h2 className="font-display font-bold text-lg text-ink">
                {editingMitra ? 'Edit Mitra UMKM' : 'Tambah Mitra UMKM Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setMitraModalOpen(false)}
                className="p-1.5 rounded-lg text-ink-muted hover:bg-cream-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMitra} className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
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
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
                    Nama Pemilik
                  </label>
                  <input
                    type="text"
                    value={mitraForm.namaPemilik}
                    onChange={(e) =>
                      setMitraForm({ ...mitraForm, namaPemilik: e.target.value })
                    }
                    placeholder="Contoh: Ibu Wangsih"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
                    Nomor WhatsApp
                  </label>
                  <input
                    type="text"
                    value={mitraForm.noWhatsapp}
                    onChange={(e) =>
                      setMitraForm({ ...mitraForm, noWhatsapp: e.target.value })
                    }
                    placeholder="083873438550"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
                    Kategori Usaha *
                  </label>
                  <input
                    type="text"
                    required
                    value={mitraForm.kategori}
                    onChange={(e) =>
                      setMitraForm({ ...mitraForm, kategori: e.target.value })
                    }
                    placeholder="Kuliner / Pertanian / Bengkel & Jasa"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
                    Lama Usaha Berdiri
                  </label>
                  <input
                    type="text"
                    value={mitraForm.lamaBerdiri}
                    onChange={(e) =>
                      setMitraForm({ ...mitraForm, lamaBerdiri: e.target.value })
                    }
                    placeholder="Contoh: 5 tahun dibuka"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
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
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  >
                    <option value="TERSEDIA">Tersedia QRIS</option>
                    <option value="BELUM_ADA">Belum Ada QRIS</option>
                    <option value="DALAM_PENDATAAN">Dalam Pendataan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1">
                  URL Foto Usaha (Opsional)
                </label>
                <input
                  type="text"
                  value={mitraForm.fotoUsaha}
                  onChange={(e) =>
                    setMitraForm({ ...mitraForm, fotoUsaha: e.target.value })
                  }
                  placeholder="/images/nama-foto.jpg atau https://..."
                  className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1">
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
                  className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                />
              </div>

              <div className="pt-3 border-t border-line flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setMitraModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-ink-soft hover:bg-cream-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-primary-600 hover:bg-primary-700 text-white disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Mitra'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL FORM PRODUK UMKM ================= */}
      {produkModalOpen && (
        <div className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-surface rounded-panel border border-line shadow-lift w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-line flex items-center justify-between sticky top-0 bg-surface z-10">
              <h2 className="font-display font-bold text-lg text-ink">
                {editingProduk ? 'Edit Produk UMKM' : 'Tambah Produk UMKM Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setProdukModalOpen(false)}
                className="p-1.5 rounded-lg text-ink-muted hover:bg-cream-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduk} className="p-6 space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1">
                  Mitra UMKM Pemilik Produk *
                </label>
                <select
                  required
                  value={produkForm.mitraId}
                  onChange={(e) =>
                    setProdukForm({ ...produkForm, mitraId: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                >
                  {mitraList.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.namaUsaha}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    required
                    value={produkForm.namaProduk}
                    onChange={(e) =>
                      setProdukForm({ ...produkForm, namaProduk: e.target.value })
                    }
                    placeholder="Contoh: Rengginang Ketan Asli"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
                    Ikon Emoji
                  </label>
                  <input
                    type="text"
                    value={produkForm.emoji}
                    onChange={(e) =>
                      setProdukForm({ ...produkForm, emoji: e.target.value })
                    }
                    placeholder="🍘"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line text-center"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
                    Harga (Angka Rupiah, Opsional)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={produkForm.harga}
                    onChange={(e) =>
                      setProdukForm({ ...produkForm, harga: e.target.value })
                    }
                    placeholder="15000 (kosongkan jika bervariasi)"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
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
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
                    Kategori Produk *
                  </label>
                  <input
                    type="text"
                    required
                    value={produkForm.kategori}
                    onChange={(e) =>
                      setProdukForm({ ...produkForm, kategori: e.target.value })
                    }
                    placeholder="Makanan / Buah Segar / Jasa"
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
                    URL Foto Produk (Opsional)
                  </label>
                  <input
                    type="text"
                    value={produkForm.fotoProduk}
                    onChange={(e) =>
                      setProdukForm({ ...produkForm, fotoProduk: e.target.value })
                    }
                    placeholder="/images/produk.jpg atau https://..."
                    className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1">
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
                  className="w-full px-3.5 py-2 rounded-xl bg-cream-50 border border-line"
                />
              </div>

              <div className="pt-3 border-t border-line flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setProdukModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-ink-soft hover:bg-cream-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-primary-600 hover:bg-primary-700 text-white disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}