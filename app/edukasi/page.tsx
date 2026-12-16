'use client';

import { useMemo, useState } from 'react';
import { ExternalLink, Search, BookOpen } from 'lucide-react';

interface ArtikelItem {
  id: string;
  kategori: string;
  sumber: string;
  judul: string;
  intisari: string;
  urlAsli: string;
}

const artikelList: ArtikelItem[] = [
  {
    id: 'nib-oss',
    kategori: 'Legalitas & Perizinan',
    sumber: 'OSS Kementerian Investasi',
    judul: 'Panduan Pendaftaran Nomor Induk Berusaha (NIB) Gratis untuk UMKM',
    intisari:
      'NIB adalah identitas resmi usaha yang diterbitkan gratis secara daring untuk mempermudah akses permodalan, bantuan pemerintah, dan izin lanjutan.',
    urlAsli: 'https://oss.go.id',
  },
  {
    id: 'qris-bi',
    kategori: 'Pembayaran Digital',
    sumber: 'Bank Indonesia',
    judul: 'Mengenal QRIS: Satu Kode QR untuk Semua Pembayaran Digital UMKM',
    intisari:
      'QRIS menyatukan berbagai aplikasi pembayaran mobile banking dan dompet digital dalam satu kode QR sehingga transaksi warung lebih cepat dan tercatat otomatis.',
    urlAsli:
      'https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/qris/default.aspx',
  },
  {
    id: 'sertifikat-halal-sehati',
    kategori: 'Sertifikasi Produk',
    sumber: 'BPJPH Kemenag RI',
    judul: 'Program Sertifikasi Halal Gratis (SEHATI) bagi Pelaku Usaha Mikro',
    intisari:
      'Pelaku usaha pangan dan minuman rumahan berhak mengajukan sertifikasi halal mekanisme self-declare tanpa biaya untuk meningkatkan kepercayaan pembeli.',
    urlAsli: 'https://ptsp.halal.go.id',
  },
  {
    id: 'kur-pembiayaan',
    kategori: 'Permodalan & Keuangan',
    sumber: 'Portal KUR Kemenko Perekonomian',
    judul: 'Syarat & Skema Kredit Usaha Rakyat (KUR) Bunga Rendah untuk UMKM',
    intisari:
      'KUR menyediakan pembiayaan modal kerja dan investasi bersubsidi pemerintah bagi usaha mikro dan kecil yang produktif serta layak.',
    urlAsli: 'https://kur.ekon.go.id',
  },
  {
    id: 'pirt-bpom',
    kategori: 'Sertifikasi Produk',
    sumber: 'Badan POM RI',
    judul: 'Prosedur Izin Edar Pangan Industri Rumah Tangga (SPP-IRT)',
    intisari:
      'Pangan olahan rumahan dengan masa simpan lebih dari 7 hari wajib memiliki nomor SPP-IRT sebagai jaminan standar keamanan dan higienitas pangan.',
    urlAsli: 'https://sppirt.pom.go.id',
  },
  {
    id: 'literasi-keuangan-ojk',
    kategori: 'Permodalan & Keuangan',
    sumber: 'Sikapi Uangmu — OJK',
    judul: 'Cara Memisahkan Keuangan Pribadi dan Keuangan Usaha Rumahan',
    intisari:
      'Pencatatan arus kas harian yang terpisah dari belanja rumah tangga membantu pelaku UMKM menghitung laba bersih dan menjaga kesehatan modal usaha.',
    urlAsli: 'https://sikapiuangmu.ojk.go.id',
  },
  {
    id: 'merek-dagang-djki',
    kategori: 'Legalitas & Perizinan',
    sumber: 'DJKI Kemenkumham RI',
    judul: 'Perlindungan Nama Brand & Logo Usaha Melalui Pendaftaran Merek',
    intisari:
      'Mendaftarkan merek dagang melindungi nama dan logo produk lokal dari penjiplakan sekaligus mendapatkan tarif keringanan khusus bagi pelaku UMKM.',
    urlAsli: 'https://www.dgip.go.id',
  },
  {
    id: 'pajak-umkm-djp',
    kategori: 'Permodalan & Keuangan',
    sumber: 'Direktorat Jenderal Pajak',
    judul: 'Ketentuan Pajak UMKM: Bebas PPh bagi Omzet di Bawah Rp 500 Juta',
    intisari:
      'Wajib pajak orang pribadi pelaku UMKM dengan peredaran bruto sampai Rp 500 juta per tahun dibebaskan dari pengenaan Pajak Penghasilan final 0,5%.',
    urlAsli: 'https://www.pajak.go.id/id/umkm',
  },
  {
    id: 'smesta-kemenkop',
    kategori: 'Pemasaran & Branding',
    sumber: 'SMESTA Kementerian UMKM',
    judul: 'Kurasi & Akses Pasar Digital Produk Unggulan UMKM Nusantara',
    intisari:
      'Platform SMESTA memfasilitasi katalog produk lokal, pelatihan ekspor, serta jejaring kemitraan rantai pasok bagi pelaku UMKM daerah.',
    urlAsli: 'https://smesta.kemenkopukm.go.id',
  },
  {
    id: 'transformasi-digital-komdigi',
    kategori: 'Pemasaran & Branding',
    sumber: 'Kementerian Komdigi RI',
    judul: 'Pemanfaatan Media Sosial & Katalog Online untuk Memperluas Pasar',
    intisari:
      'Optimalisasi profil bisnis digital, foto produk yang jelas, dan respons pesan yang cepat meningkatkan konversi penjualan produk lokal ke luar daerah.',
    urlAsli: 'https://www.komdigi.go.id',
  },
  {
    id: 'kemasan-produk-indonesia',
    kategori: 'Pemasaran & Branding',
    sumber: 'Portal Informasi Indonesia.go.id',
    judul: 'Standar Pelabelan & Desain Kemasan Menarik bagi Pangan Olahan',
    intisari:
      'Kemasan yang rapat disertai informasi komposisi, berat bersih, tanggal kedaluwarsa, dan kontak produsen meningkatkan daya saing produk di toko modern.',
    urlAsli: 'https://indonesia.go.id',
  },
  {
    id: 'pendampingan-kemenkop',
    kategori: 'Legalitas & Perizinan',
    sumber: 'Kementerian UMKM RI',
    judul: 'Layanan Konsultasi & Pendampingan Pusat Layanan Usaha Terpadu',
    intisari:
      'Pelaku usaha dapat mengakses layanan konsultasi bisnis, pelatihan manajemen, serta pendampingan digitalisasi usaha secara berkelanjutan.',
    urlAsli: 'https://kemenkopukm.go.id',
  },
];

export default function EdukasiPage() {
  const [selectedKategori, setSelectedKategori] = useState('SEMUA');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(artikelList.map((a) => a.kategori)));
    return ['SEMUA', ...unique];
  }, []);

  const filtered = useMemo(() => {
    return artikelList.filter((item) => {
      const matchKat =
        selectedKategori === 'SEMUA' || item.kategori === selectedKategori;
      const q = search.toLowerCase();
      const matchQ =
        !q ||
        item.judul.toLowerCase().includes(q) ||
        item.intisari.toLowerCase().includes(q) ||
        item.sumber.toLowerCase().includes(q);
      return matchKat && matchQ;
    });
  }, [selectedKategori, search]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 space-y-8">
      <header className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-bumi-600">
          Literasi Digital KKN 56
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
          Artikel &amp; Panduan Usaha
        </h1>
        <p className="text-sm sm:text-base text-ink-muted">
          Kumpulan intisari panduan resmi seputar legalitas, QRIS, sertifikasi,
          dan pemasaran digital yang terhubung langsung ke portal sumber aslinya.
        </p>
      </header>

      {/* Filter Kategori & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-line">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedKategori(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedKategori === cat
                  ? 'bg-primary-600 text-white'
                  : 'text-ink-muted hover:text-ink hover:bg-cream-100'
              }`}
            >
              {cat === 'SEMUA' ? `Semua (${artikelList.length})` : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-4 h-4 text-ink-faint absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari panduan atau sumber..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-surface border border-line text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary-600"
          />
        </div>
      </div>

      {/* Grid Kartu Artikel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((artikel) => (
          <article
            key={artikel.id}
            className="group bg-surface rounded-2xl border border-line hover:border-primary-600/50 hover:-translate-y-0.5 hover:shadow-card transition-all duration-300 p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="px-2.5 py-0.5 rounded-md font-semibold bg-primary-50 text-primary-700">
                  {artikel.kategori}
                </span>
                <span className="text-ink-muted font-medium truncate">
                  {artikel.sumber}
                </span>
              </div>

              <h2 className="font-display font-bold text-base sm:text-lg leading-snug text-ink group-hover:text-primary-700 transition-colors">
                {artikel.judul}
              </h2>

              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {artikel.intisari}
              </p>
            </div>

            <div className="pt-4 border-t border-line/70">
              <a
                href={artikel.urlAsli}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-cream-50 hover:bg-primary-600 text-ink hover:text-white border border-line hover:border-primary-600 text-xs font-semibold transition-all duration-200"
              >
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Baca Artikel Asli</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}