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
  Store,
  QrCode,
  HeartHandshake,
  MapPin,
} from 'lucide-react';
import Reveal from './Reveal';

type DivisiKey = 'Acara' | 'Humas' | 'Konsumsi' | 'PDD' | 'Deklog';

interface AnggotaKKN {
  nama: string;
  jabatan: string;
  npm?: string;
  prodi: string;
  foto: string;
  /** Opsional: ubah jika wajah foto tertentu kurang pas, mis. '50% 65%' */
  pos?: string;
}

interface GrupDivisi {
  key: DivisiKey;
  label: string;
  deskripsi: string;
  anggota: AnggotaKKN[];
}

const FOTO_BERSAMA = '/kkn/foto bersama.jpeg';

const DPL_DATA: AnggotaKKN = {
  nama: 'Anisa Dwi Utami, S.T., M.Gizi',
  jabatan: 'Dewan Pembimbing Lapangan (DPL)',
  prodi: 'Pembimbing KKN Kelompok 56',
  foto: '/kkn/annisa dwi utami.jpg',
};

const STEERING_COMMITTEE: AnggotaKKN[] = [
  {
    nama: 'Indra Purnama',
    jabatan: 'Koordinator Desa',
    npm: '242191111161',
    prodi: 'Pendidikan Jasmani',
    foto: '/kkn/Indra.jpg',
  },
  {
    nama: 'Sandra Puspita Dewi',
    jabatan: 'Wakil Kordes',
    npm: '243507111062',
    prodi: 'Ilmu Politik',
    foto: '/kkn/Sandra.jpg',
  },
  {
    nama: 'Azkia Nur Pajrin',
    jabatan: 'Sekretaris I',
    npm: '242154111117',
    prodi: 'Pendidikan Biologi',
    foto: '/kkn/Azkia.jpg',
  },
  {
    nama: 'Dara Adzkia',
    jabatan: 'Sekretaris II',
    npm: '247006111023',
    prodi: 'Informatika',
    foto: '/kkn/Dara.jpg',
  },
  {
    nama: 'Imas Aulia Putri',
    jabatan: 'Bendahara I',
    npm: '242171111082',
    prodi: 'Pendidikan Sejarah',
    foto: '/kkn/Imas Aul.jpg',
  },
  {
    nama: 'Nasywa Nafisa Istiqomah',
    jabatan: 'Bendahara II',
    npm: '242170111087',
    prodi: 'Pendidikan Geografi',
    foto: '/kkn/Nasywa.jpg',
  },
];

const DIVISI_LIST: GrupDivisi[] = [
  {
    key: 'Acara',
    label: 'Divisi Acara',
    deskripsi:
      'Merancang, menyusun jadwal, dan mengoordinasikan rangkaian program pengabdian di desa.',
    anggota: [
      {
        nama: 'Mila Sartika',
        jabatan: 'Divisi Acara',
        npm: '241002111023',
        prodi: 'Ekonomi Syariah',
        foto: '/kkn/Mila.jpg',
      },
      {
        nama: 'Defa Fauziyah Nurdin',
        jabatan: 'Divisi Acara',
        npm: '244101111013',
        prodi: 'Kesehatan Masyarakat',
        foto: '/kkn/Defa.jpg',
      },
      {
        nama: 'Amelia Zahra',
        jabatan: 'Divisi Acara',
        npm: '242165111001',
        prodi: 'Pendidikan Ekonomi',
        foto: '/kkn/Amelia.jpg',
      },
    ],
  },
  {
    key: 'Humas',
    label: 'Divisi Humas',
    deskripsi:
      'Menghubungkan tim dengan perangkat desa, tokoh masyarakat, dan pelaku UMKM setempat.',
    anggota: [
      {
        nama: 'Mochamad Rifka Maulana Yusup',
        jabatan: 'Divisi Humas',
        npm: '247007111096',
        prodi: 'Sistem Informasi',
        foto: '/kkn/Rifka.jpg',
      },
      {
        nama: 'Bimantara Prakasa Jatnika',
        jabatan: 'Divisi Humas',
        npm: '247006111061',
        prodi: 'Informatika',
        foto: '/kkn/Bima.jpg',
      },
    ],
  },
  {
    key: 'Konsumsi',
    label: 'Divisi Konsumsi',
    deskripsi:
      'Mengatur kebutuhan logistik konsumsi agar setiap agenda dan kegiatan tim berjalan lancar.',
    anggota: [
      {
        nama: 'Raisya Nurqoyyimah',
        jabatan: 'Divisi Konsumsi',
        npm: '244102111016',
        prodi: 'Gizi',
        foto: '/kkn/Raisya.jpg',
      },
      {
        nama: 'Sofi Apriliani Gafari',
        jabatan: 'Divisi Konsumsi',
        npm: '242121111014',
        prodi: 'Pendidikan Bahasa Indonesia',
        foto: '/kkn/Sofi.jpg',
      },
    ],
  },
  {
    key: 'PDD',
    label: 'Divisi PDD',
    deskripsi:
      'Mendokumentasikan kegiatan, merancang publikasi visual, dan mengelola konten media informasi.',
    anggota: [
      {
        nama: 'Arnast Halimatus Sa’diyah',
        jabatan: 'Divisi PDD',
        npm: '242151111088',
        prodi: 'Pendidikan Matematika',
        foto: '/kkn/Arnast.jpg',
      },
      {
        nama: 'Muhammad Rizla Dharmaarief',
        jabatan: 'Divisi PDD',
        npm: '247011111038',
        prodi: 'Teknik Sipil',
        foto: '/kkn/Rizla.jpg',
      },
      {
        nama: 'Fajri Assiddiqy',
        jabatan: 'Divisi PDD',
        npm: '241003111019',
        prodi: 'Manajemen Mutu Halal',
        foto: '/kkn/Fajri.jpg',
      },
    ],
  },
  {
    key: 'Deklog',
    label: 'Divisi Deklog',
    deskripsi:
      'Menyiapkan perlengkapan teknis, dekorasi, dan sarana pendukung di lokasi kegiatan.',
    anggota: [
      {
        nama: 'Muhammad Faaiz',
        jabatan: 'Divisi Deklog',
        npm: '242154111120',
        prodi: 'Pendidikan Biologi',
        foto: '/kkn/Faaiz.jpg',
      },
      {
        nama: 'Rosdiana Dewi',
        jabatan: 'Divisi Deklog',
        npm: '242103111118',
        prodi: 'Pendidikan Masyarakat',
        foto: '/kkn/Rosdiana.jpg',
      },
      {
        nama: 'Muhamad Rafli Ibrahim',
        jabatan: 'Divisi Deklog',
        npm: '242191111257',
        prodi: 'Pendidikan Jasmani',
        foto: '/kkn/Rafli.jpg',
      },
    ],
  },
];

function getInisial(nama: string): string {
  const clean = nama.split(',')[0].trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function GroupPhotoHero() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative rounded-3xl overflow-hidden border border-line bg-cream-100 shadow-card aspect-[16/10] sm:aspect-[16/9] max-h-[520px] w-full">
      {failed ? (
        <div className="w-full h-full bg-gradient-to-br from-primary-700 to-[#101E17] flex flex-col items-center justify-center p-8 text-center text-white">
          <Users className="w-10 h-10 text-emerald-300 mb-3" />
          <p className="font-display font-bold text-xl sm:text-2xl">
            KKN Kelompok 56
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
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-display font-bold text-base sm:text-xl text-white">
                Tim KKN Kelompok 56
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

function PortraitCard({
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
      className="group bg-surface rounded-2xl border border-line hover:border-primary-600/50 hover:-translate-y-1 hover:shadow-card transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
    >
      <div className="relative aspect-[3/4] w-full bg-cream-100 overflow-hidden border-b border-line/70">
        {failed ? (
          <div className="w-full h-full bg-primary-50 flex items-center justify-center">
            <span className="font-display font-bold text-3xl text-primary-700/80">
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
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}

        {!failed && (
          <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/45 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <ZoomIn className="w-4 h-4" />
          </span>
        )}

        <span
          className={`absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-semibold backdrop-blur-xs ${
            badgeVariant === 'sc'
              ? 'bg-primary-700/90 text-white'
              : 'bg-surface/92 text-bumi-700 border border-line/70'
          }`}
        >
          {member.jabatan}
        </span>
      </div>

      <div className="p-3.5 sm:p-4 space-y-1 flex-1 flex flex-col justify-between">
        <h4 className="font-display font-bold text-sm sm:text-base text-ink leading-snug group-hover:text-primary-700 transition-colors">
          {member.nama}
        </h4>

        <div className="space-y-1 pt-1.5">
          <p className="text-[11px] sm:text-xs text-ink-soft flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 text-primary-700 shrink-0" />
            <span className="truncate">{member.prodi}</span>
          </p>
          {member.npm && (
            <p className="text-[11px] font-mono text-ink-muted flex items-center gap-1.5">
              <IdCard className="w-3 h-3 text-ink-faint shrink-0" />
              <span>{member.npm}</span>
            </p>
          )}
        </div>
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
      className="group bg-cream-50 rounded-2xl border border-line hover:border-primary-600/40 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5 max-w-2xl cursor-pointer transition-all"
    >
      <div className="w-28 sm:w-32 aspect-[3/4] rounded-2xl overflow-hidden bg-cream-100 border border-line shrink-0">
        {failed ? (
          <div className="w-full h-full bg-primary-50 flex items-center justify-center">
            <span className="font-display font-bold text-2xl text-primary-700">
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

      <div className="space-y-2">
        <span className="inline-block px-2.5 py-0.5 rounded-md bg-primary-600 text-white text-[11px] font-semibold">
          Dewan Pembimbing Lapangan
        </span>
        <h3 className="font-display font-bold text-xl sm:text-2xl text-ink group-hover:text-primary-700 transition-colors">
          {member.nama}
        </h3>
        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
          Mendampingi, mengarahkan, serta mengevaluasi seluruh program
          pengabdian mahasiswa KKN Kelompok 56 selama bertugas di Desa
          Tanjungmekar.
        </p>
      </div>
    </article>
  );
}

export default function KknDirectoryClient() {
  const [filterDivisi, setFilterDivisi] = useState<'SEMUA' | DivisiKey>('SEMUA');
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

  const divisiTampil =
    filterDivisi === 'SEMUA'
      ? DIVISI_LIST
      : DIVISI_LIST.filter((d) => d.key === filterDivisi);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14 sm:space-y-16">
      {/* 1. HERO PENGENALAN PROFIL */}
      <Reveal>
        <section className="space-y-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line text-xs font-medium text-ink-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-600" />
              <span>Profil Kelompok Pengabdian &bull; Desa Tanjungmekar</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-[1.15]">
              Mengenal Lebih Dekat{' '}
              <span className="text-primary-700">KKN Kelompok 56</span>
            </h1>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Kami adalah tim mahasiswa lintas program studi yang berkolaborasi
              bersama Pemerintah Desa Tanjungmekar, Kecamatan Jamanis, Kabupaten
              Tasikmalaya untuk menghadirkan solusi digital dan pendampingan
              masyarakat secara langsung — salah satunya melalui portal UMKM{' '}
              <strong className="font-semibold text-ink">
                Teras Tanjungmekar
              </strong>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#struktur"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Kenalan dengan Anggota</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/produk"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface hover:bg-cream-100 border border-line text-ink text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Lihat Produk UMKM</span>
              </Link>
            </div>
          </div>

          <GroupPhotoHero />
        </section>
      </Reveal>

      {/* 2. TENTANG KAMI & FOKUS PENGABDIAN */}
      <Reveal delay={80}>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-surface rounded-2xl border border-line p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-bumi-600">
                Tentang Kami
              </p>
              <h2 className="font-display text-2xl font-bold text-ink leading-snug">
                Sinergi Mahasiswa &amp; Warga Desa
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                Dengan beragam latar belakang keilmuan — mulai dari pendidikan,
                teknologi informasi, ekonomi syariah, teknik sipil, hingga
                kesehatan masyarakat dan gizi — kelompok kami bekerja gotong
                royong menghadirkan program yang bermanfaat bagi warga di 3
                dusun Desa Tanjungmekar.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-5 border-t border-line">
              <div>
                <p className="font-display font-bold text-2xl text-primary-700">
                  1
                </p>
                <p className="text-[11px] text-ink-muted">DPL</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-ink">19</p>
                <p className="text-[11px] text-ink-muted">Mahasiswa</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-bumi-600">
                  5
                </p>
                <p className="text-[11px] text-ink-muted">Divisi Kerja</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-cream-50 rounded-2xl border border-line p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-700">
                Fokus Pengabdian
              </p>
              <h2 className="font-display text-2xl font-bold text-ink mt-1">
                Peran Kami di Desa Tanjungmekar
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-surface rounded-xl border border-line p-4 space-y-2">
                <Store className="w-5 h-5 text-primary-600" />
                <h3 className="font-display font-bold text-sm text-ink">
                  Digitalisasi UMKM
                </h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Pendataan pelaku usaha lokal serta pembuatan etalase digital
                  agar produk mudah dijangkau pembeli.
                </p>
              </div>

              <div className="bg-surface rounded-xl border border-line p-4 space-y-2">
                <QrCode className="w-5 h-5 text-bumi-600" />
                <h3 className="font-display font-bold text-sm text-ink">
                  Literasi Digital &amp; QRIS
                </h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Pendampingan promosi sederhana dan pengenalan sistem
                  pembayaran non-tunai bagi pelaku usaha desa.
                </p>
              </div>

              <div className="bg-surface rounded-xl border border-line p-4 space-y-2">
                <HeartHandshake className="w-5 h-5 text-primary-600" />
                <h3 className="font-display font-bold text-sm text-ink">
                  Pemberdayaan Warga
                </h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Kolaborasi lintas divisi bersama perangkat desa dan masyarakat
                  dalam kegiatan sosial serta edukasi.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 3. DEWAN PEMBIMBING LAPANGAN */}
      <section id="struktur" className="scroll-mt-24 space-y-5">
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

      {/* 4. STEERING COMMITTEE */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-line">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Steering Committee
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
              Pengurus inti yang memimpin koordinasi dan administrasi KKN 56
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700">
            <Users className="w-3.5 h-3.5" />
            <span>{STEERING_COMMITTEE.length} Pengurus Inti</span>
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {STEERING_COMMITTEE.map((member) => (
            <PortraitCard
              key={member.npm}
              member={member}
              badgeVariant="sc"
              onPreview={setPreviewMember}
            />
          ))}
        </div>
      </section>

      {/* 5. DIVISI-DIVISI */}
      <section className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-line">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Divisi-Divisi
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
              13 anggota pelaksana yang terbagi dalam 5 divisi kerja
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
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  filterDivisi === tab
                    ? 'bg-primary-600 text-white'
                    : 'text-ink-muted hover:text-ink hover:bg-cream-100'
                }`}
              >
                {tab === 'SEMUA' ? 'Semua Divisi' : `Divisi ${tab}`}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          {divisiTampil.map((grup) => (
            <div key={grup.key} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1">
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-ink">
                    {grup.label}
                  </h3>
                  <p className="text-xs text-ink-muted mt-0.5">
                    {grup.deskripsi}
                  </p>
                </div>
                <span className="text-xs font-medium text-ink-muted shrink-0">
                  {grup.anggota.length} Anggota
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {grup.anggota.map((member) => (
                  <PortraitCard
                    key={member.npm}
                    member={member}
                    onPreview={setPreviewMember}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CTA PENUTUP */}
      <section className="bg-cream-100/80 rounded-2xl border border-line p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <p className="text-xs font-semibold text-bumi-700">
            Kolaborasi untuk Desa
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
            Jelajahi Potensi Desa Tanjungmekar
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
            Lihat profil lengkap desa serta katalog produk dan mitra UMKM lokal
            yang terhubung melalui Teras Tanjungmekar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/profil-desa"
            className="px-5 py-2.5 rounded-xl bg-surface hover:bg-cream-50 border border-line text-ink text-xs sm:text-sm font-semibold transition-colors"
          >
            Profil Desa
          </Link>
          <Link
            href="/produk"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-semibold transition-colors"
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
              <div className="relative bg-cream-100 flex items-center justify-center max-h-[65vh] overflow-hidden">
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
                    className="w-full max-h-[65vh] object-contain"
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
              <div className="p-5 space-y-1">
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
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}