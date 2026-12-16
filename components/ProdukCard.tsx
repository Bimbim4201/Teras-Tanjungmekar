'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Package, MessageCircle, X, QrCode, ArrowUpRight } from 'lucide-react';

export interface ProdukCardItem {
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

export default function ProdukCard({ produk }: { produk: ProdukCardItem }) {
  const [detailOpen, setDetailOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!detailOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [detailOpen]);

  const waUrl = getWhatsappLink(
    produk.mitra.noWhatsapp,
    `Halo ${produk.mitra.namaUsaha}, saya tertarik memesan produk *${produk.namaProduk}* yang ada di website Teras Tanjungmekar.`
  );

  return (
    <>
      <article className="group bg-surface rounded-2xl border border-line/90 hover:border-primary-600/50 hover:-translate-y-1 hover:shadow-card transition-all duration-300 flex flex-col overflow-hidden">
        {/* Foto Produk (Rasio 4:3 Bersih) */}
        <div
          onClick={() => setDetailOpen(true)}
          className="relative aspect-[4/3] bg-cream-100/60 overflow-hidden border-b border-line/70 cursor-pointer flex items-center justify-center"
        >
          {produk.fotoProduk ? (
            <img
              src={produk.fotoProduk}
              alt={produk.namaProduk}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-bumi-500/70">
              <div className="w-11 h-11 rounded-xl bg-surface border border-line flex items-center justify-center group-hover:scale-105 transition-transform">
                <Package className="w-5 h-5 text-bumi-600" />
              </div>
              <span className="text-[11px] font-medium text-ink-faint">
                Foto menyusul
              </span>
            </div>
          )}

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-medium bg-surface/92 text-ink-soft border border-line/80 backdrop-blur-xs">
            {produk.kategori}
          </span>

          {produk.mitra.statusQris === 'TERSEDIA' && (
            <span
              title="Mendukung Pembayaran QRIS"
              className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-semibold bg-cream-200/95 text-ink border border-gold-400/40"
            >
              <QrCode className="w-3 h-3 text-primary-700" />
              QRIS
            </span>
          )}
        </div>

        {/* Konten */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div
            onClick={() => setDetailOpen(true)}
            className="space-y-1.5 cursor-pointer"
          >
            <p className="text-xs font-medium text-bumi-600 truncate">
              {produk.mitra.namaUsaha}
            </p>

            <h3 className="font-display font-semibold text-base text-ink leading-snug line-clamp-2 group-hover:text-primary-700 transition-colors">
              {produk.namaProduk}
            </h3>

            <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed pt-0.5">
              {produk.deskripsi}
            </p>
          </div>

          {/* Harga & CTA */}
          <div className="pt-3.5 border-t border-line/70 flex items-end justify-between gap-3">
            <div className="min-w-0">
              {produk.harga !== null ? (
                <>
                  <p className="font-display font-bold text-base text-ink">
                    {formatRupiah(produk.harga)}
                  </p>
                  {produk.keteranganHarga && (
                    <p className="text-[11px] text-ink-muted truncate">
                      {produk.keteranganHarga}
                    </p>
                  )}
                </>
              ) : (
                <>
                  <p className="font-display font-semibold text-sm text-ink">
                    Hubungi Penjual
                  </p>
                  {produk.keteranganHarga && (
                    <p className="text-[11px] text-ink-muted truncate">
                      {produk.keteranganHarga}
                    </p>
                  )}
                </>
              )}
            </div>

            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold shrink-0 transition-all hover:scale-103"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Pesan</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setDetailOpen(true)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-cream-100 hover:bg-cream-200/70 text-ink-soft text-xs font-medium shrink-0 transition-colors cursor-pointer"
              >
                <span>Detail</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </article>

      {/* Modal Detail via Portal (Selalu Tepat di Tengah Layar) */}
      {mounted &&
        detailOpen &&
        createPortal(
          <div
            onClick={() => setDetailOpen(false)}
            className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-surface rounded-2xl border border-line shadow-lift w-full max-w-lg overflow-hidden my-auto animate-modal-in"
            >
              {produk.fotoProduk && (
                <div className="relative aspect-[16/10] bg-cream-100 border-b border-line">
                  <img
                    src={produk.fotoProduk}
                    alt={produk.namaProduk}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setDetailOpen(false)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-surface/90 text-ink hover:bg-surface border border-line cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="p-6 sm:p-7 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-medium text-primary-700">
                        {produk.kategori}
                      </span>
                      {produk.mitra.statusQris === 'TERSEDIA' && (
                        <>
                          <span className="text-ink-faint">&bull;</span>
                          <span className="font-semibold text-bumi-700">
                            QRIS Tersedia
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-xl text-ink">
                      {produk.namaProduk}
                    </h3>
                    <p className="text-xs text-ink-muted">
                      {produk.mitra.namaUsaha}
                      {produk.mitra.namaPemilik
                        ? ` — ${produk.mitra.namaPemilik}`
                        : ''}
                    </p>
                  </div>

                  {!produk.fotoProduk && (
                    <button
                      type="button"
                      onClick={() => setDetailOpen(false)}
                      className="p-1.5 rounded-lg text-ink-muted hover:bg-cream-100 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="py-3 px-4 rounded-xl bg-cream-50 border border-line flex items-center justify-between">
                  <span className="text-xs text-ink-muted">Harga</span>
                  <div className="text-right">
                    <p className="font-display font-bold text-base text-ink">
                      {produk.harga !== null
                        ? formatRupiah(produk.harga)
                        : 'Hubungi Penjual'}
                    </p>
                    {produk.keteranganHarga && (
                      <p className="text-[11px] text-ink-muted">
                        {produk.keteranganHarga}
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-sm text-ink-soft leading-relaxed">
                  {produk.deskripsi}
                </p>

                {waUrl && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Pesan via WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}