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
} from 'lucide-react';

export default function FloatingHelpButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 sm:w-80 rounded-2xl bg-surface border border-line shadow-lift p-4 space-y-3 animate-modal-in">
          <div className="flex items-center justify-between border-b border-line pb-2.5">
            <div>
              <p className="font-display font-bold text-sm text-ink">
                Pusat Bantuan Warga
              </p>
              <p className="text-[11px] text-ink-muted">
                Admin Desa: Indri Anggraeni
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup bantuan"
              className="p-1 rounded-lg text-ink-muted hover:bg-cream-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 text-xs">
            <a
              href="https://wa.me/62882002926372?text=Halo%20Indri%20Anggraeni%20(Admin%20Desa%20Tanjungmekar)%2C%20saya%20butuh%20bantuan%20terkait%20informasi%20UMKM%20di%20website%20Teras%20Tanjungmekar."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="flex flex-col text-left leading-tight">
                  <span>Chat WhatsApp Admin Desa</span>
                  <span className="text-[10px] font-normal text-emerald-100">
                    Indri Anggraeni (+62 882-0029-26372)
                  </span>
                </span>
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>

            <Link
              href="/produk"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl bg-cream-50 hover:bg-cream-100 border border-line text-ink font-medium transition-colors"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-primary-700" />
                <span>Cara Pesan Produk UMKM</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
            </Link>

            <Link
              href="/mitra"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl bg-cream-50 hover:bg-cream-100 border border-line text-ink font-medium transition-colors"
            >
              <span className="flex items-center gap-2">
                <Store className="w-4 h-4 text-bumi-600" />
                <span>Daftarkan Usaha Baru</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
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