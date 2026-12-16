'use client';

import { useRef, useState } from 'react';
import { Upload, Link as LinkIcon, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (newValue: string) => void;
  placeholder?: string;
}

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxWidth = 900;
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.82);
        resolve(compressed);
      };
      img.onerror = () => reject(new Error('Gagal memproses gambar.'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}

export default function ImageUploader({
  label,
  value,
  onChange,
  placeholder = 'https://... atau unggah foto dari perangkat',
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [processing, setProcessing] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Pilih file gambar (JPG, PNG, atau WebP).');
      return;
    }

    try {
      setProcessing(true);
      const dataUrl = await compressImageToDataUrl(file);
      onChange(dataUrl);
    } catch {
      alert('Gagal memproses foto. Silakan coba foto lain.');
    } finally {
      setProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-ink">{label}</label>
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-primary-700 hover:underline cursor-pointer"
        >
          <LinkIcon className="w-3 h-3" />
          <span>{showUrlInput ? 'Sembunyikan input URL' : 'Pakai link URL'}</span>
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div className="relative rounded-xl border border-line bg-cream-50 p-2.5 flex items-center gap-3">
          <img
            src={value}
            alt="Preview"
            className="w-16 h-16 rounded-lg object-cover border border-line shrink-0 bg-surface"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-ink truncate">
              {value.startsWith('data:image')
                ? 'Foto berhasil diunggah'
                : value}
            </p>
            <div className="flex items-center gap-2 mt-1.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-2.5 py-1 rounded-md bg-surface border border-line hover:bg-cream-100 text-[11px] font-medium text-ink transition-colors cursor-pointer"
              >
                Ganti Foto
              </button>
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-red-500/10 text-red-600 hover:bg-red-500/20 text-[11px] font-medium transition-colors cursor-pointer"
              >
                <X className="w-3 h-3" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={processing}
          onClick={() => fileInputRef.current?.click()}
          className="w-full py-3.5 px-4 rounded-xl border border-dashed border-line hover:border-primary-600 bg-cream-50/70 hover:bg-primary-50/40 text-ink-muted hover:text-ink transition-all flex items-center justify-center gap-2.5 text-xs font-medium cursor-pointer"
        >
          {processing ? (
            <span>Memproses & mengompresi foto...</span>
          ) : (
            <>
              <Upload className="w-4 h-4 text-primary-600" />
              <span>Upload Foto dari Galeri / Komputer (JPG, PNG, WebP)</span>
            </>
          )}
        </button>
      )}

      {showUrlInput && (
        <div className="relative">
          <ImageIcon className="w-3.5 h-3.5 text-ink-faint absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={value.startsWith('data:image') ? '' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-8 pr-3 py-2 rounded-lg bg-cream-50 border border-line text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary-600"
          />
        </div>
      )}
    </div>
  );
}