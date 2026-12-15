'use client';

import { useEffect, useRef, useState } from 'react';
import { MessageSquare, X } from 'lucide-react';

// Nomor WhatsApp perangkat desa / admin pengelola portal
const ADMIN_WHATSAPP = '6281977094893';

const helpOptions = [
  {
    label: 'Daftarkan usaha saya',
    message:
      'Halo Perangkat Desa Tanjungmekar, saya pelaku UMKM warga desa dan ingin mendaftarkan usaha saya ke website Teras Tanjungmekar.',
  },
  {
    label: 'Ubah atau hapus data usaha saya',
    message:
      'Halo Perangkat Desa Tanjungmekar, saya ingin mengajukan perubahan atau penghapusan data usaha saya yang tampil di website Teras Tanjungmekar.',
  },
  {
    label: 'Pertanyaan lain',
    message:
      'Halo Perangkat Desa Tanjungmekar, saya ingin bertanya terkait informasi UMKM di website Teras Tanjungmekar.',
  },
];

export default function FloatingHelpButton() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5"
    >
      {/* Menu Popover Bantuan */}
      {open && (
        <div className="w-72 bg-surface rounded-2xl border border-line shadow-lift p-4 space-y-2.5 animate-in fade-in slide-in-from-bottom-2 duration-150">
          <p className="text-xs text-ink-muted leading-relaxed pb-1 border-b border-line">
            Pesan terkirim lewat WhatsApp ke perangkat desa.
          </p>

          <div className="flex flex-col divide-y divide-line">
            {helpOptions.map((item) => {
              const waHref = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(
                item.message
              )}`;

              return (
                <a
                  key={item.label}
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="py-2.5 px-2 -mx-2 rounded-lg text-xs sm:text-sm font-semibold text-ink hover:bg-cream-100 hover:text-primary-700 transition-colors"
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* Tombol Utama "Butuh Bantuan?" */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Butuh Bantuan?"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-wa-600 hover:bg-wa-700 text-white text-xs sm:text-sm font-bold shadow-lift transition-transform hover:scale-105 cursor-pointer"
      >
        {open ? (
          <X className="w-4 h-4" />
        ) : (
          <MessageSquare className="w-4 h-4 fill-white/20" />
        )}
        <span>Butuh Bantuan?</span>
      </button>
    </div>
  );
}