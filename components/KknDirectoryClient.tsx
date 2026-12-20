'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import {
  Users,
  GraduationCap,
  X,
  ZoomIn,
  IdCard,
  ArrowRight,
  MapPin,
  Calendar,
  Mail,
  Sparkles,
  HeartHandshake,
  Layers,
} from 'lucide-react';
import Reveal from './Reveal';

type DivisiKey = 'Acara' | 'Humas' | 'Konsumsi' | 'PDD' | 'Deklog';
type KategoriProker = 'UTAMA' | 'PENDUKUNG' | 'TAMBAHAN';

interface AnggotaKKN {
  nama: string;
  jabatan: string;
  divisiLabel?: string;
  npm?: string;
  nuptk?: string;
  prodi: string;
  foto: string;
  /** Isi username IG tanpa '@', contoh: 'indrapurnama_' */
  instagram?: string;
  /** Opsional jika posisi wajah perlu digeser, contoh: '50% 60%' */
  pos?: string;
}

interface ProgramKerja {
  nama: string;
  deskripsi: string;
  kategori: KategoriProker;
}

const FOTO_BERSAMA = '/kkn/foto bersama.jpeg';
const LOGO_KKN = '/logo-kkn.jpg';
const EMAIL_KKN = 'tanjungmekarkkn56@gmail.com';
const INSTAGRAM_KKN = 'kkn56_tanjungmekar';
const TIKTOK_KKN = 'kkn56_tanjungmekar';

const DPL_DATA: AnggotaKKN = {
  nama: 'Annisa Dwi Utami, S.T., M.Gizi',
  jabatan: 'Dewan Pembimbing Lapangan',
  nuptk: '7147771672230343',
  prodi: 'Pembimbing KKN Kelompok 56',
  foto: '/kkn/annisa dwi utami.jpg',
  instagram: 'tamiannisa',
};

const STEERING_COMMITTEE: AnggotaKKN[] = [
  {
    nama: 'Indra Purnama',
    jabatan: 'Koordinator Desa',
    npm: '242191111161',
    prodi: 'Pendidikan Jasmani',
    foto: '/kkn/Indra.jpg',
    instagram: 'indra.purnama10',
  },
  {
    nama: 'Sandra Puspita Dewi',
    jabatan: 'Wakil Kordes',
    npm: '243507111062',
    prodi: 'Ilmu Politik',
    foto: '/kkn/Sandra.jpg',
    instagram: 'sndraa22_',
  },
  {
    nama: 'Azkia Nur Pajrin',
    jabatan: 'Sekretaris I',
    npm: '242154111117',
    prodi: 'Pendidikan Biologi',
    foto: '/kkn/Azkia.jpg',
    instagram: 'kiaaa_24106',
  },
  {
    nama: 'Dara Adzkia',
    jabatan: 'Sekretaris II',
    npm: '247006111023',
    prodi: 'Informatika',
    foto: '/kkn/Dara.jpg',
    instagram: 'dardzk',
  },
  {
    nama: 'Imas Aulia Putri',
    jabatan: 'Bendahara I',
    npm: '242171111082',
    prodi: 'Pendidikan Sejarah',
    foto: '/kkn/Imas Aul.jpg',
    instagram: 'auliiapt_',
  },
  {
    nama: 'Nasywa Nafisa Istiqomah',
    jabatan: 'Bendahara II',
    npm: '242170111087',
    prodi: 'Pendidikan Geografi',
    foto: '/kkn/Nasywa.jpg',
    instagram: 'piepiw._',
  },
];

const ANGGOTA_DIVISI: (AnggotaKKN & { divisi: DivisiKey })[] = [
  // Divisi Acara
  {
    nama: 'Mila Sartika',
    jabatan: 'Divisi Acara',
    divisi: 'Acara',
    npm: '241002111023',
    prodi: 'Ekonomi Syariah',
    foto: '/kkn/Mila.jpg',
    instagram: 'miilaasartikaa_',
  },
  {
    nama: 'Defa Fauziyah Nurdin',
    jabatan: 'Divisi Acara',
    divisi: 'Acara',
    npm: '244101111013',
    prodi: 'Kesehatan Masyarakat',
    foto: '/kkn/Defa.jpg',
    instagram: 'defa.fzyahh',
  },
  {
    nama: 'Amelia Zahra',
    jabatan: 'Divisi Acara',
    divisi: 'Acara',
    npm: '242165111001',
    prodi: 'Pendidikan Ekonomi',
    foto: '/kkn/Amelia.jpg',
    instagram: 'ameliaaaa.z',
  },
  // Divisi Humas
  {
    nama: 'Mochamad Rifka Maulana Yusup',
    jabatan: 'Divisi Humas',
    divisi: 'Humas',
    npm: '247007111096',
    prodi: 'Sistem Informasi',
    foto: '/kkn/Rifka.jpg',
    instagram: 'ripkaaam',
  },
  {
    nama: 'Bimantara Prakasa Jatnika',
    jabatan: 'Divisi Humas',
    divisi: 'Humas',
    npm: '247006111061',
    prodi: 'Informatika',
    foto: '/kkn/Bima.jpg',
    instagram: 'bimbim4201',
  },
  // Divisi Konsumsi
  {
    nama: 'Raisya Nurqoyyimah',
    jabatan: 'Divisi Konsumsi',
    divisi: 'Konsumsi',
    npm: '244102111016',
    prodi: 'Gizi',
    foto: '/kkn/Raisya.jpg',
    instagram: 'raisyanq_',
  },
  {
    nama: 'Sofi Apriliani Gafari',
    jabatan: 'Divisi Konsumsi',
    divisi: 'Konsumsi',
    npm: '242121111014',
    prodi: 'Pendidikan Bahasa Indonesia',
    foto: '/kkn/Sofi.jpg',
    instagram: 'sofiagafari',
  },
  // Divisi PDD
  {
    nama: 'Arnast Halimatus Sa’diyah',
    jabatan: 'Divisi PDD',
    divisi: 'PDD',
    npm: '242151111088',
    prodi: 'Pendidikan Matematika',
    foto: '/kkn/Arnast.jpg',
    instagram: 'nast_hs_',
  },
  {
    nama: 'Muhammad Rizla Dharmaarief',
    jabatan: 'Divisi PDD',
    divisi: 'PDD',
    npm: '247011111038',
    prodi: 'Teknik Sipil',
    foto: '/kkn/Rizla.jpg',
    instagram: 'mhmmdrizla_',
  },
  {
    nama: 'Fajri Assiddiqy',
    jabatan: 'Divisi PDD',
    divisi: 'PDD',
    npm: '241003111019',
    prodi: 'Manajemen Mutu Halal',
    foto: '/kkn/Fajri.jpg',
    instagram: 'fajriassiddiqy',
  },
  // Divisi Deklog
  {
    nama: 'Muhammad Faaiz',
    jabatan: 'Divisi Deklog',
    divisi: 'Deklog',
    npm: '242154111120',
    prodi: 'Pendidikan Biologi',
    foto: '/kkn/Faaiz.jpg',
    instagram: 'iziz_faaiz',
  },
  {
    nama: 'Rosdiana Dewi',
    jabatan: 'Divisi Deklog',
    divisi: 'Deklog',
    npm: '242103111118',
    prodi: 'Pendidikan Masyarakat',
    foto: '/kkn/Rosdiana.jpg',
    instagram: 'zlfkr38',
  },
  {
    nama: 'Muhamad Rafli Ibrahim',
    jabatan: 'Divisi Deklog',
    divisi: 'Deklog',
    npm: '242191111257',
    prodi: 'Pendidikan Jasmani',
    foto: '/kkn/Rafli.jpg',
    instagram: 'rflimlk',
  },
];

const DESKRIPSI_DIVISI: Record<DivisiKey, string> = {
  Acara:
    'Merancang, menyusun jadwal, dan mengoordinasikan rangkaian program pengabdian di desa.',
  Humas:
    'Menghubungkan tim dengan perangkat desa, tokoh masyarakat, dan pelaku UMKM setempat.',
  Konsumsi:
    'Mengatur kebutuhan konsumsi agar setiap agenda dan kegiatan tim berjalan lancar.',
  PDD: 'Mendokumentasikan kegiatan, merancang publikasi visual, dan mengelola konten media informasi.',
  Deklog:
    'Menyiapkan perlengkapan teknis, dekorasi, dan sarana pendukung di lokasi kegiatan.',
};

const PROKER_LIST: ProgramKerja[] = [
  // Program Utama (50%)
  {
    kategori: 'UTAMA',
    nama: 'DIGI-PRENEUR Tanjungmekar',
    deskripsi:
      'Pendataan dan pendampingan pelaku UMKM melalui pembuatan website etalase desa serta pendaftaran QRIS.',
  },
  {
    kategori: 'UTAMA',
    nama: 'GEMA SEHATI',
    deskripsi:
      'Gerakan peduli PTM dan Prolanis berupa senam sehat bersama serta layanan cek kesehatan warga.',
  },
  // Program Pendukung (40%)
  {
    kategori: 'PENDUKUNG',
    nama: 'Sosialisasi GEMA SEHATI',
    deskripsi:
      'Edukasi risiko penyakit tidak menular (PTM) dan pengelolaan penyakit kronis melalui pola hidup sehat.',
  },
  {
    kategori: 'PENDUKUNG',
    nama: 'Sosialisasi UMKM (Medsos & Website)',
    deskripsi:
      'Pelatihan pemanfaatan media sosial dan website desa untuk memperluas pemasaran produk lokal.',
  },
  {
    kategori: 'PENDUKUNG',
    nama: 'Pendampingan Posyandu',
    deskripsi:
      'Membantu kader posyandu dan tenaga kesehatan dalam kelancaran pelayanan kesehatan masyarakat.',
  },
  {
    kategori: 'PENDUKUNG',
    nama: 'Edukasi Alur Pelayanan Kesehatan',
    deskripsi:
      'Penyusunan media video edukasi tentang fungsi serta alur pemanfaatan fasilitas kesehatan bagi warga.',
  },
  // Program Tambahan (10%)
  {
    kategori: 'TAMBAHAN',
    nama: 'Teras Belajar',
    deskripsi:
      'Pendampingan belajar sore secara interaktif untuk membantu tugas dan pemahaman materi anak SD–SMP.',
  },
  {
    kategori: 'TAMBAHAN',
    nama: 'Magrib Mengaji',
    deskripsi:
      'Kegiatan mengaji rutin bakda magrib bagi anak-anak untuk membangun kebiasaan baik dan karakter islami.',
  },
  {
    kategori: 'TAMBAHAN',
    nama: 'Promosi UNSIL',
    deskripsi:
      'Sosialisasi jalur masuk, program studi, beasiswa, dan kehidupan kampus bagi siswa SMA kelas 12.',
  },
  {
    kategori: 'TAMBAHAN',
    nama: 'Edukasi Remaja Berkarakter',
    deskripsi:
      'Penyuluhan anti-bullying, anti-geng motor, dan anti-narkoba bagi siswa SMP/MTs.',
  },
  {
    kategori: 'TAMBAHAN',
    nama: 'Etika & Sopan Santun Usia Dini',
    deskripsi:
      'Sosialisasi tata krama terhadap orang tua, guru, dan teman sebaya bagi murid SD/MI.',
  },
  {
    kategori: 'TAMBAHAN',
    nama: 'Kerja Bakti (Jumsih)',
    deskripsi:
      'Gotong royong membersihkan lingkungan desa setiap hari Jumat bersama perangkat desa dan warga.',
  },
  {
    kategori: 'TAMBAHAN',
    nama: 'Pengajian Rutin Tingkat Dusun',
    deskripsi:
      'Menghadiri pengajian rutin di masjid/madrasah untuk mempererat silaturahmi dengan masyarakat.',
  },
];

const KATEGORI_PROKER_META: Record<
  KategoriProker,
  { label: string; bobot: string; icon: typeof Sparkles; badgeClass: string }
> = {
  UTAMA: {
    label: 'Program Utama',
    bobot: '50%',
    icon: Sparkles,
    badgeClass: 'bg-primary-600 text-white',
  },
  PENDUKUNG: {
    label: 'Program Pendukung',
    bobot: '40%',
    icon: HeartHandshake,
    badgeClass: 'bg-primary-50 text-primary-700 border border-primary-700/20',
  },
  TAMBAHAN: {
    label: 'Program Tambahan',
    bobot: '10%',
    icon: Layers,
    badgeClass: 'bg-cream-100 text-bumi-700 border border-line',
  },
};

function InstagramIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function getInstagramUrl(username?: string): string | null {
  if (!username) return null;
  const clean = username.trim().replace(/^@/, '');
  if (!clean) return null;
  return `https://www.instagram.com/${encodeURIComponent(clean)}/`;
}

function getTikTokUrl(username?: string): string | null {
  if (!username) return null;
  const clean = username.trim().replace(/^@/, '');
  if (!clean) return null;
  return `https://www.tiktok.com/@${encodeURIComponent(clean)}`;
}

function getInisial(nama: string): string {
  const clean = nama.split(',')[0].trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function InstagramButton({
  username,
  nama,
  fullWidth = false,
}: {
  username?: string;
  nama: string;
  fullWidth?: boolean;
}) {
  const url = getInstagramUrl(username);
  const label = username?.trim()
    ? `@${username.trim().replace(/^@/, '')}`
    : 'Instagram';

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        title={`Buka Instagram ${nama}`}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-cream-50 hover:bg-primary-600 hover:border-primary-600 hover:text-white text-ink-soft transition-colors ${
          fullWidth
            ? 'w-full py-1.5 px-2.5 text-[11px] font-semibold'
            : 'px-2.5 py-1.5 text-xs font-semibold'
        }`}
      >
        <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
        <span className="truncate">{label}</span>
      </a>
    );
  }

  return (
    <span
      onClick={(e) => e.stopPropagation()}
      title={`Link Instagram ${nama} belum ditambahkan`}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-line text-ink-faint cursor-default select-none ${
        fullWidth
          ? 'w-full py-1.5 px-2.5 text-[11px] font-medium'
          : 'px-2.5 py-1.5 text-xs font-medium'
      }`}
    >
      <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
      <span>Instagram</span>
    </span>
  );
}

function GroupPhotoHero() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative rounded-3xl overflow-hidden border border-line bg-cream-100 shadow-card aspect-[16/10] sm:aspect-[16/8] max-h-[460px] w-full">
      {failed ? (
        <div className="w-full h-full bg-gradient-to-br from-primary-700 to-[#101E17] flex flex-col items-center justify-center p-8 text-center text-white">
          <Users className="w-10 h-10 text-emerald-300 mb-3" />
          <p className="font-display font-bold text-xl sm:text-2xl">
            KKN Kelompok 56 — Universitas Siliwangi
          </p>
          <p className="text-sm text-emerald-100/85 mt-1">
            Desa Tanjungmekar, Kec. Jamanis, Kab. Tasikmalaya
          </p>
        </div>
      ) : (
        <>
          <img
            src={encodeURI(FOTO_BERSAMA)}
            alt="Foto Bersama Tim KKN Kelompok 56 Desa Tanjungmekar"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-display font-bold text-base sm:text-xl text-white">
                Tim KKN Kelompok 56 — Universitas Siliwangi
              </p>
              <p className="text-xs sm:text-sm text-white/85 flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>Desa Tanjungmekar, Kec. Jamanis, Kab. Tasikmalaya</span>
              </p>
            </div>
            <span className="inline-flex self-start sm:self-auto px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 text-[11px] font-medium text-white">
              19 Mahasiswa &bull; 1 DPL
            </span>
          </div>
        </>
      )}
    </div>
  );
}

function CompactMemberCard({
  member,
  badgeVariant = 'default',
  onPreview,
}: {
  member: AnggotaKKN;
  badgeVariant?: 'sc' | 'default';
  onPreview: (m: AnggotaKKN) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <article
      onClick={() => onPreview(member)}
      className="group bg-surface rounded-xl border border-line hover:border-primary-600/50 hover:-translate-y-0.5 hover:shadow-card transition-all duration-250 overflow-hidden cursor-pointer flex flex-col"
    >
      <div className="relative aspect-square w-full bg-cream-100 overflow-hidden border-b border-line/70">
        {failed ? (
          <div className="w-full h-full bg-primary-50 flex items-center justify-center">
            <span className="font-display font-bold text-2xl text-primary-700/80">
              {getInisial(member.nama)}
            </span>
          </div>
        ) : (
          <img
            src={encodeURI(member.foto)}
            alt={`Foto ${member.nama}`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            style={{ objectPosition: member.pos ?? 'center center' }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
          />
        )}

        {!failed && (
          <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/45 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <ZoomIn className="w-3.5 h-3.5" />
          </span>
        )}

        <span
          className={`absolute bottom-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-semibold backdrop-blur-xs ${
            badgeVariant === 'sc'
              ? 'bg-primary-700/90 text-white'
              : 'bg-surface/92 text-bumi-700 border border-line/70'
          }`}
        >
          {member.jabatan}
        </span>
      </div>

      <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
        <div className="space-y-1">
          <h4 className="font-display font-bold text-xs sm:text-[13px] text-ink leading-snug line-clamp-2 group-hover:text-primary-700 transition-colors">
            {member.nama}
          </h4>

          <p className="text-[11px] text-ink-soft flex items-center gap-1">
            <GraduationCap className="w-3 h-3 text-primary-700 shrink-0" />
            <span className="truncate">{member.prodi}</span>
          </p>

          {member.npm && (
            <p className="text-[10px] font-mono text-ink-muted flex items-center gap-1">
              <IdCard className="w-3 h-3 text-ink-faint shrink-0" />
              <span>{member.npm}</span>
            </p>
          )}
        </div>

        <InstagramButton
          username={member.instagram}
          nama={member.nama}
          fullWidth
        />
      </div>
    </article>
  );
}

function DplCard({
  member,
  onPreview,
}: {
  member: AnggotaKKN;
  onPreview: (m: AnggotaKKN) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <article
      onClick={() => onPreview(member)}
      className="group bg-cream-50 rounded-2xl border border-line hover:border-primary-600/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 max-w-2xl cursor-pointer transition-all"
    >
      <div className="w-24 sm:w-28 aspect-square rounded-xl overflow-hidden bg-cream-100 border border-line shrink-0">
        {failed ? (
          <div className="w-full h-full bg-primary-50 flex items-center justify-center">
            <span className="font-display font-bold text-xl text-primary-700">
              {getInisial(member.nama)}
            </span>
          </div>
        ) : (
          <img
            src={encodeURI(member.foto)}
            alt={`Foto ${member.nama}`}
            onError={() => setFailed(true)}
            style={{ objectPosition: member.pos ?? 'center center' }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
      </div>

      <div className="space-y-1.5 flex-1">
        <span className="inline-block px-2 py-0.5 rounded-md bg-primary-600 text-white text-[10px] font-semibold">
          Dewan Pembimbing Lapangan
        </span>
        <h3 className="font-display font-bold text-lg sm:text-xl text-ink group-hover:text-primary-700 transition-colors">
          {member.nama}
        </h3>
        {member.nuptk && (
          <p className="text-[11px] font-mono text-ink-muted">
            NUPTK: {member.nuptk}
          </p>
        )}
        <div className="pt-1">
          <InstagramButton username={member.instagram} nama={member.nama} />
        </div>
      </div>
    </article>
  );
}

export default function KknDirectoryClient() {
  const [filterDivisi, setFilterDivisi] = useState<'SEMUA' | DivisiKey>('SEMUA');
  const [filterProker, setFilterProker] = useState<'SEMUA' | KategoriProker>(
    'SEMUA'
  );
  const [previewMember, setPreviewMember] = useState<AnggotaKKN | null>(null);
  const [modalFailed, setModalFailed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setModalFailed(false);
    if (!previewMember) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewMember(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewMember]);

  const anggotaTampil =
    filterDivisi === 'SEMUA'
      ? ANGGOTA_DIVISI
      : ANGGOTA_DIVISI.filter((a) => a.divisi === filterDivisi);

  const kategoriProkerTampil: KategoriProker[] =
    filterProker === 'SEMUA'
      ? ['UTAMA', 'PENDUKUNG', 'TAMBAHAN']
      : [filterProker];

  const igKknUrl = getInstagramUrl(INSTAGRAM_KKN);
  const tiktokKknUrl = getTikTokUrl(TIKTOK_KKN);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12 sm:space-y-14">
      {/* 1. HERO PENGENALAN PROFIL */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-6 md:gap-10">
            <div className="flex-1 min-w-0 max-w-3xl space-y-3.5">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line text-xs font-medium text-ink-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-600" />
                <span>Universitas Siliwangi &bull; Desa Tanjungmekar</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-[1.14]">
                Mengenal Lebih Dekat{' '}
                <span className="text-primary-700">KKN Kelompok 56</span>
              </h1>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Tim mahasiswa lintas program studi Universitas Siliwangi yang
                berkolaborasi bersama Pemerintah Desa Tanjungmekar dalam
                pengembangan portal UMKM{' '}
                <strong className="font-semibold text-ink">
                  Teras Tanjungmekar
                </strong>{' '}
                serta berbagai program pemberdayaan masyarakat.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-soft pt-0.5">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary-700" />
                  <span>5 – 31 Desember 2026</span>
                </span>
                <a
                  href={`mailto:${EMAIL_KKN}`}
                  className="inline-flex items-center gap-1.5 hover:text-primary-700 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-bumi-600" />
                  <span>{EMAIL_KKN}</span>
                </a>
                {igKknUrl && (
                  <a
                    href={igKknUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-primary-700 transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5 text-primary-700" />
                    <span>IG: @{INSTAGRAM_KKN.replace(/^@/, '')}</span>
                  </a>
                )}
                {tiktokKknUrl && (
                  <a
                    href={tiktokKknUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-primary-700 transition-colors"
                  >
                    <TikTokIcon className="w-3.5 h-3.5 text-primary-700" />
                    <span>TikTok: @{TIKTOK_KKN.replace(/^@/, '')}</span>
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#proker"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Lihat Program Kerja</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#struktur"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface hover:bg-cream-100 border border-line text-ink text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Daftar Anggota</span>
                </a>
              </div>
            </div>

            <div className="mx-auto md:mx-0 w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-2 border-line bg-white shadow-card shrink-0">
              <img
                src={LOGO_KKN}
                alt="Logo KKN Kelompok 56 Universitas Siliwangi — Desa Tanjungmekar"
                className="w-full h-full object-cover scale-[1.12]"
              />
            </div>
          </div>

          <GroupPhotoHero />
        </section>
      </Reveal>

      {/* 2. FOKUS PENGABDIAN & PROGRAM KERJA (RINGKAS DARI PDF) */}
      <Reveal delay={80}>
        <section id="proker" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-line">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-bumi-600">
                Fokus Pengabdian
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                Program Kerja KKN 56
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted">
                Ringkasan 13 program kerja di Desa Tanjungmekar (Kp. Rajamandala
                RT/RW 01/06)
              </p>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {(
                [
                  ['SEMUA', 'Semua (13)'],
                  ['UTAMA', 'Utama • 50%'],
                  ['PENDUKUNG', 'Pendukung • 40%'],
                  ['TAMBAHAN', 'Tambahan • 10%'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilterProker(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    filterProker === key
                      ? 'bg-primary-600 text-white'
                      : 'text-ink-muted hover:text-ink hover:bg-cream-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {kategoriProkerTampil.map((kat) => {
              const meta = KATEGORI_PROKER_META[kat];
              const Icon = meta.icon;
              const items = PROKER_LIST.filter((p) => p.kategori === kat);

              return (
                <div key={kat} className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${meta.badgeClass}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>
                        {meta.label} ({meta.bobot})
                      </span>
                    </span>
                    <span className="text-xs text-ink-muted">
                      {items.length} Program
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {items.map((proker) => (
                      <div
                        key={proker.nama}
                        className="bg-surface rounded-xl border border-line hover:border-primary-600/40 p-4 space-y-1 transition-colors"
                      >
                        <h3 className="font-display font-bold text-sm text-ink leading-snug">
                          {proker.nama}
                        </h3>
                        <p className="text-xs text-ink-muted leading-relaxed">
                          {proker.deskripsi}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* 3. DEWAN PEMBIMBING LAPANGAN */}
      <section id="struktur" className="scroll-mt-24 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-bumi-600">
            Struktur Kepengurusan
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Dewan Pembimbing Lapangan (DPL)
          </h2>
        </div>

        <DplCard member={DPL_DATA} onPreview={setPreviewMember} />
      </section>

      {/* 4. STEERING COMMITTEE (KOMPAK 1 BARIS DI DESKTOP) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2.5 border-b border-line">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
              Steering Committee
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Pengurus inti KKN Kelompok 56
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700">
            <Users className="w-3.5 h-3.5" />
            <span>{STEERING_COMMITTEE.length} Pengurus Inti</span>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {STEERING_COMMITTEE.map((member) => (
            <CompactMemberCard
              key={member.npm}
              member={member}
              badgeVariant="sc"
              onPreview={setPreviewMember}
            />
          ))}
        </div>
      </section>

      {/* 5. DIVISI-DIVISI (KOMPAK & TANPA BARIS KOSONG) */}
      <section className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-2.5 border-b border-line">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
              Divisi-Divisi
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              {filterDivisi === 'SEMUA'
                ? '13 anggota pelaksana yang terbagi dalam 5 divisi kerja'
                : DESKRIPSI_DIVISI[filterDivisi]}
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(
              ['SEMUA', 'Acara', 'Humas', 'Konsumsi', 'PDD', 'Deklog'] as const
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterDivisi(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  filterDivisi === tab
                    ? 'bg-primary-600 text-white'
                    : 'text-ink-muted hover:text-ink hover:bg-cream-100'
                }`}
              >
                {tab === 'SEMUA' ? 'Semua (13)' : tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {anggotaTampil.map((member) => (
            <CompactMemberCard
              key={member.npm}
              member={member}
              onPreview={setPreviewMember}
            />
          ))}
        </div>
      </section>

      {/* 6. CTA PENUTUP */}
      <section className="bg-cream-100/80 rounded-2xl border border-line p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1 max-w-xl">
          <p className="text-xs font-semibold text-bumi-700">
            Kolaborasi untuk Desa
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
            Jelajahi Potensi Desa Tanjungmekar
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
            Lihat profil lengkap desa serta katalog produk dan mitra UMKM lokal
            di Teras Tanjungmekar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/profil-desa"
            className="px-4 py-2.5 rounded-xl bg-surface hover:bg-cream-50 border border-line text-ink text-xs sm:text-sm font-semibold transition-colors"
          >
            Profil Desa
          </Link>
          <Link
            href="/produk"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Lihat Katalog UMKM</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* MODAL PREVIEW FOTO UTUH (PORTAL TENGAH LAYAR) */}
      {mounted &&
        previewMember &&
        createPortal(
          <div
            onClick={() => setPreviewMember(null)}
            className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-surface rounded-2xl border border-line shadow-lift w-full max-w-md overflow-hidden animate-modal-in"
            >
              <div className="relative bg-cream-100 flex items-center justify-center max-h-[62vh] overflow-hidden">
                {modalFailed ? (
                  <div className="w-full h-64 bg-primary-50 flex items-center justify-center">
                    <span className="font-display font-bold text-4xl text-primary-700">
                      {getInisial(previewMember.nama)}
                    </span>
                  </div>
                ) : (
                  <img
                    src={encodeURI(previewMember.foto)}
                    alt={previewMember.nama}
                    onError={() => setModalFailed(true)}
                    className="w-full max-h-[62vh] object-contain"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setPreviewMember(null)}
                  aria-label="Tutup foto"
                  className="absolute top-3 right-3 p-2 rounded-full bg-surface/90 text-ink hover:bg-surface border border-line cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 space-y-2.5">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-semibold text-primary-700">
                    {previewMember.jabatan}
                  </span>
                  <h3 className="font-display font-bold text-lg text-ink">
                    {previewMember.nama}
                  </h3>
                  <p className="text-xs text-ink-soft">{previewMember.prodi}</p>
                  {previewMember.npm && (
                    <p className="text-xs font-mono text-ink-muted">
                      NPM: {previewMember.npm}
                    </p>
                  )}
                  {previewMember.nuptk && (
                    <p className="text-xs font-mono text-ink-muted">
                      NUPTK: {previewMember.nuptk}
                    </p>
                  )}
                </div>

                <InstagramButton
                  username={previewMember.instagram}
                  nama={previewMember.nama}
                  fullWidth
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}