'use client';

import { useState } from 'react';
import { ArrowUpRight, BookOpen, Clock, X } from 'lucide-react';

interface ArtikelItem {
  id: string;
  badge: string;
  durasi: string;
  judul: string;
  ringkasan: string;
  accentColor: string;
  konten: string[];
}

const artikelList: ArtikelItem[] = [
  {
    id: 'nib-oss',
    badge: 'Legalitas & Bisnis',
    durasi: '3 menit baca',
    judul: 'Cara Mudah Pendaftaran NIB Gratis via OSS untuk UMKM Desa',
    ringkasan:
      'Legalitas usaha merupakan langkah penting bagi UMKM Desa Tanjungmekar untuk naik kelas, mengakses permodalan, dan memperluas jangkauan pemasaran.',
    accentColor: 'border-t-primary-600',
    konten: [
      'Nomor Induk Berusaha (NIB) adalah identitas resmi pelaku usaha yang diterbitkan oleh pemerintah secara gratis melalui sistem Online Single Submission (OSS).',
      '1. Siapkan Dokumen Dasar: Nomor Induk Kependudukan (NIK) pada KTP pemilik usaha, nomor WhatsApp aktif, serta alamat email aktif.',
      '2. Akses Portal Resmi: Buka situs oss.go.id melalui HP atau komputer, lalu pilih menu Daftar dan pilih kategori Usaha Mikro dan Kecil (UMK).',
      '3. Isi Data Usaha: Masukkan nama usaha, bidang usaha (KBLI), serta lokasi usaha di Desa Tanjungmekar, Kec. Jamanis.',
      '4. Terbitkan NIB: Setelah data diverifikasi, NIB langsung terbit dalam format PDF dan dapat dicetak sebagai syarat pengajuan KUR maupun pendaftaran sertifikat Halal gratis.',
    ],
  },
  {
    id: 'qris-umkm',
    badge: 'Digitalisasi Pembayaran',
    durasi: '4 menit baca',
    judul:
      'Optimalisasi QRIS & Pembayaran Digital bagi Warung dan Home Industri',
    ringkasan:
      'Belajar dari UMKM lokal seperti Tasqira dan Toko Al-Barokah yang telah menyediakan QRIS untuk mempermudah transaksi pelanggan.',
    accentColor: 'border-t-bumi-600',
    konten: [
      'QRIS (Quick Response Code Indonesian Standard) memungkinkan warung, toko kelontong, dan home industri menerima pembayaran dari seluruh aplikasi m-Banking maupun e-Wallet hanya dengan satu kode QR.',
      '1. Tidak Perlu Uang Kembalian: Transaksi nominal kecil maupun besar tercatat otomatis sesuai angka belanja pembeli.',
      '2. Riwayat Keuangan Rapi: Setiap uang masuk langsung tersimpan dalam mutasi rekening sehingga memudahkan pelaku UMKM menghitung omzet bulanan.',
      '3. Cara Mendaftar: Siapkan KTP, foto tempat usaha, dan rekening bank, lalu ajukan pendaftaran merchant QRIS melalui aplikasi perbankan atau kantor bank terdekat di Kecamatan Jamanis.',
    ],
  },
  {
    id: 'foto-wa-business',
    badge: 'Pemasaran Digital',
    durasi: '3 menit baca',
    judul:
      'Strategi Foto Produk & Katalog WhatsApp Business untuk Memperluas Pasar',
    ringkasan:
      'Pemanfaatan WhatsApp Business dan etalase digital membantu produk rumahan dikenal hingga luar Kecamatan Jamanis.',
    accentColor: 'border-t-langit-500',
    konten: [
      'Foto produk yang terang dan jelas menjadi kesan pertama yang menentukan apakah calon pembeli tertarik memesan produk Anda.',
      '1. Gunakan Cahaya Alami: Ambil foto di dekat jendela atau teras rumah pada pagi/sore hari tanpa lampu flash HP agar warna makanan atau kemasan terlihat alami.',
      '2. Latar Belakang Bersih: Gunakan alas meja polos, daun pisang, atau piring bersih agar fokus pembeli tertuju pada produk.',
      '3. Aktifkan Katalog WhatsApp Business: Unggah foto produk beserta daftar harga dan ukuran kemasan di fitur Katalog WhatsApp Business agar pembeli dapat memilih produk sendiri sebelum mengirim pesan.',
    ],
  },
];

export default function EdukasiPage() {
  const [selectedArtikel, setSelectedArtikel] = useState<ArtikelItem | null>(
    null
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 space-y-10">
      <header className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-bumi-600">
          Literasi Digital KKN 56
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
          Artikel &amp; Panduan Usaha
        </h1>
        <p className="text-sm sm:text-base text-ink-muted">
          Panduan praktis dan wawasan digital yang dirancang khusus untuk
          mendukung perkembangan UMKM di Desa Tanjungmekar.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {artikelList.map((artikel) => (
          <article
            key={artikel.id}
            onClick={() => setSelectedArtikel(artikel)}
            className={`group bg-surface rounded-2xl border border-line border-t-4 ${artikel.accentColor} p-7 flex flex-col justify-between min-h-[260px] cursor-pointer hover:border-primary-600/40 transition-all`}
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                <span className="font-semibold text-primary-700">
                  {artikel.badge}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {artikel.durasi}
                </span>
              </div>

              <h2 className="font-display font-bold text-lg leading-snug text-ink group-hover:text-primary-700 transition-colors">
                {artikel.judul}
              </h2>

              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-3">
                {artikel.ringkasan}
              </p>
            </div>

            <div className="pt-6 border-t border-line/70 mt-6 flex items-center justify-between text-xs font-semibold text-ink">
              <span>Baca panduan</span>
              <ArrowUpRight className="w-4 h-4 text-primary-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </article>
        ))}
      </div>

      {selectedArtikel && (
        <div
          onClick={() => setSelectedArtikel(null)}
          className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-2xl border border-line shadow-lift w-full max-w-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <span className="font-semibold text-primary-700">
                    {selectedArtikel.badge}
                  </span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    {selectedArtikel.durasi}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-ink leading-snug">
                  {selectedArtikel.judul}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArtikel(null)}
                className="p-2 rounded-lg text-ink-muted hover:bg-cream-100 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-sm text-ink-soft leading-relaxed">
              {selectedArtikel.konten.map((paragraf, idx) => (
                <p key={idx}>{paragraf}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}