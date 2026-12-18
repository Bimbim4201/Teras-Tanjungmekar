'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  X,
  MessageCircle,
  Store,
  ShoppingBag,
  ArrowUpRight,
  ArrowLeft,
} from 'lucide-react';

const ADMIN_PHONE = '62882002926372';

const WA_BANTUAN_UMUM = `https://wa.me/${ADMIN_PHONE}?text=${encodeURIComponent(
  'Halo Indri Anggraeni (Admin Desa Tanjungmekar), saya ingin bertanya dan membutuhkan bantuan terkait informasi di website Teras Tanjungmekar.'
)}`;

const WA_DAFTAR_USAHA = `https://wa.me/${ADMIN_PHONE}?text=${encodeURIComponent(
  'Halo Indri Anggraeni (Admin Desa Tanjungmekar), saya pelaku UMKM di Desa Tanjungmekar ingin menambahkan usaha baru ke website Teras Tanjungmekar.\n\nNama Usaha: \nNama Pemilik: \nKategori Produk/Jasa: \nNomor WhatsApp: '
)}`;

export default function FloatingHelpButton() {
  const [open, setOpen] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const handleToggle = () => {
    if (open) setShowGuide(false);
    setOpen(!open);
  };

  const handleClose = () => {
    setOpen(false);
    setShowGuide(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-76 sm:w-80 rounded-2xl bg-surface border border-line shadow-lift p-4 space-y-3 animate-modal-in">
          <div className="flex items-center justify-between border-b border-line pb-2.5">
            <div className="flex items-center gap-2">
              {showGuide && (
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Kembali"
                  className="p-1 rounded-lg text-ink-muted hover:bg-cream-100 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
              <div>
                <p className="font-display font-bold text-sm text-ink">
                  {showGuide ? 'Cara Memesan Produk' : 'Pusat Bantuan Warga'}
                </p>
                <p className="text-[11px] text-ink-muted">
                  Admin Desa: Indri Anggraeni
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Tutup bantuan"
              className="p-1 rounded-lg text-ink-muted hover:bg-cream-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {showGuide ? (
            <div className="space-y-3 text-xs">
              <ol className="space-y-2.5 text-ink-soft">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-primary-50 text-primary-700 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Buka menu <strong className="text-ink">Produk UMKM</strong>{' '}
                    lalu pilih produk yang ingin dibeli.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-primary-50 text-primary-700 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Klik tombol <strong className="text-ink">Pesan</strong>{' '}
                    untuk langsung terhubung ke WhatsApp penjual.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-primary-50 text-primary-700 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Konfirmasi jumlah, harga, dan metode pembayaran (tunai /
                    QRIS jika tersedia) bersama penjual.
                  </span>
                </li>
              </ol>

              <Link
                href="/produk"
                onClick={handleClose}
                className="w-full inline-flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-colors"
              >
                <span>Buka Katalog Produk</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-2 text-xs">
              {/* 1. Chat Admin Desa */}
              <a
                href={WA_BANTUAN_UMUM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span className="flex flex-col text-left leading-tight">
                    <span>Chat ke Admin Desa</span>
                    <span className="text-[10px] font-normal text-emerald-100">
                      Indri Anggraeni (+62 882-0029-26372)
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              {/* 2. Ingin Menambahkan Usaha Baru (WA Admin dengan pesan berbeda) */}
              <a
                href={WA_DAFTAR_USAHA}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-cream-50 hover:bg-cream-100 border border-line text-ink font-medium transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Store className="w-4 h-4 text-bumi-600 shrink-0" />
                  <span className="flex flex-col text-left leading-tight">
                    <span className="font-semibold">
                      Ingin Menambahkan Usaha Baru
                    </span>
                    <span className="text-[10px] text-ink-muted">
                      Ajukan data UMKM via WhatsApp Admin
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
              </a>

              {/* 3. Cara Memesan Produk UMKM */}
              <button
                type="button"
                onClick={() => setShowGuide(true)}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-cream-50 hover:bg-cream-100 border border-line text-ink font-medium transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4 text-primary-700 shrink-0" />
                  <span className="flex flex-col text-left leading-tight">
                    <span className="font-semibold">
                      Cara Memesan Produk UMKM
                    </span>
                    <span className="text-[10px] text-ink-muted">
                      Lihat panduan pemesanan 3 langkah
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
              </button>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={handleToggle}
        aria-label="Butuh Bantuan"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-primary-900/30 ring-2 ring-white dark:ring-emerald-300/40 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
      >
        {open ? (
          <X className="w-4 h-4 shrink-0" />
        ) : (
          <HelpCircle className="w-4 h-4 shrink-0" />
        )}
        <span>Butuh Bantuan?</span>
      </button>
    </div>
  );
}