'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Users, GraduationCap, Camera, X, ZoomIn, IdCard } from 'lucide-react';

type DivisiKey =
  | 'Acara'
  | 'Humas'
  | 'Konsumsi'
  | 'PDD'
  | 'Deklog';

interface AnggotaKKN {
  nama: string;
  jabatan: string;
  npm?: string;
  prodi: string;
  foto: string;
}

interface GrupDivisi {
  key: DivisiKey;
  label: string;
  anggota: AnggotaKKN[];
}

const DPL_DATA: AnggotaKKN = {
  nama: 'Anisa Dwi Utami, S.T., M.Gizi',
  jabatan: 'Dewan Pembimbing Lapangan (DPL)',
  prodi: 'Pembimbing KKN Kelompok 56',
  foto: '/kkn/dpl-anisa-dwi-utami.jpg',
};

const STEERING_COMMITTEE: AnggotaKKN[] = [
  {
    nama: 'Indra Purnama',
    jabatan: 'Koordinator Desa',
    npm: '242191111161',
    prodi: 'Pendidikan Jasmani',
    foto: '/kkn/indra-purnama.jpg',
  },
  {
    nama: 'Sandra Puspita Dewi',
    jabatan: 'Wakil Kordes',
    npm: '243507111062',
    prodi: 'Ilmu Politik',
    foto: '/kkn/sandra-puspita-dewi.jpg',
  },
  {
    nama: 'Azkia Nur Pajrin',
    jabatan: 'Sekretaris I',
    npm: '242154111117',
    prodi: 'Pendidikan Biologi',
    foto: '/kkn/azkia-nur-pajrin.jpg',
  },
  {
    nama: 'Dara Adzkia',
    jabatan: 'Sekretaris II',
    npm: '247006111023',
    prodi: 'Informatika',
    foto: '/kkn/dara-adzkia.jpg',
  },
  {
    nama: 'Imas Aulia Putri',
    jabatan: 'Bendahara I',
    npm: '242171111082',
    prodi: 'Pendidikan Sejarah',
    foto: '/kkn/imas-aulia-putri.jpg',
  },
  {
    nama: 'Nasywa Nafisa Istiqomah',
    jabatan: 'Bendahara II',
    npm: '242170111087',
    prodi: 'Pendidikan Geografi',
    foto: '/kkn/nasywa-nafisa-istiqomah.jpg',
  },
];

const DIVISI_LIST: GrupDivisi[] = [
  {
    key: 'Acara',
    label: 'Divisi Acara',
    anggota: [
      {
        nama: 'Mila Sartika',
        jabatan: 'Divisi Acara',
        npm: '241002111023',
        prodi: 'Ekonomi Syariah',
        foto: '/kkn/mila-sartika.jpg',
      },
      {
        nama: 'Defa Fauziyah Nurdin',
        jabatan: 'Divisi Acara',
        npm: '244101111013',
        prodi: 'Kesehatan Masyarakat',
        foto: '/kkn/defa-fauziyah-nurdin.jpg',
      },
      {
        nama: 'Amelia Zahra',
        jabatan: 'Divisi Acara',
        npm: '242165111001',
        prodi: 'Pendidikan Ekonomi',
        foto: '/kkn/amelia-zahra.jpg',
      },
    ],
  },
  {
    key: 'Humas',
    label: 'Divisi Humas',
    anggota: [
      {
        nama: 'Mochamad Rifka Maulana Yusup',
        jabatan: 'Divisi Humas',
        npm: '247007111096',
        prodi: 'Sistem Informasi',
        foto: '/kkn/mochamad-rifka-maulana-yusup.jpg',
      },
      {
        nama: 'Bimantara Prakasa Jatnika',
        jabatan: 'Divisi Humas',
        npm: '247006111061',
        prodi: 'Informatika',
        foto: '/kkn/bimantara-prakasa-jatnika.jpg',
      },
    ],
  },
  {
    key: 'Konsumsi',
    label: 'Divisi Konsumsi',
    anggota: [
      {
        nama: 'Raisya Nurqoyyimah',
        jabatan: 'Divisi Konsumsi',
        npm: '244102111016',
        prodi: 'Gizi',
        foto: '/kkn/raisya-nurqoyyimah.jpg',
      },
      {
        nama: 'Sofi Apriliani Gafari',
        jabatan: 'Divisi Konsumsi',
        npm: '242121111014',
        prodi: 'Pendidikan Bahasa Indonesia',
        foto: '/kkn/sofi-apriliani-gafari.jpg',
      },
    ],
  },
  {
    key: 'PDD',
    label: 'Divisi PDD',
    anggota: [
      {
        nama: 'Arnast Halimatus Sa’diyah',
        jabatan: 'Divisi PDD',
        npm: '242151111088',
        prodi: 'Pendidikan Matematika',
        foto: '/kkn/arnast-halimatus-sadiyah.jpg',
      },
      {
        nama: 'Muhammad Rizla Dharmaarief',
        jabatan: 'Divisi PDD',
        npm: '247011111038',
        prodi: 'Teknik Sipil',
        foto: '/kkn/muhammad-rizla-dharmaarief.jpg',
      },
      {
        nama: 'Fajri Assiddiqy',
        jabatan: 'Divisi PDD',
        npm: '241003111019',
        prodi: 'Manajemen Mutu Halal',
        foto: '/kkn/fajri-assiddiqy.jpg',
      },
    ],
  },
  {
    key: 'Deklog',
    label: 'Divisi Deklog',
    anggota: [
      {
        nama: 'Muhammad Faaiz',
        jabatan: 'Divisi Deklog',
        npm: '242154111120',
        prodi: 'Pendidikan Biologi',
        foto: '/kkn/muhammad-faaiz.jpg',
      },
      {
        nama: 'Rosdiana Dewi',
        jabatan: 'Divisi Deklog',
        npm: '242103111118',
        prodi: 'Pendidikan Masyarakat',
        foto: '/kkn/rosdiana-dewi.jpg',
      },
      {
        nama: 'Muhamad Rafli Malik Ibrahim',
        jabatan: 'Divisi Deklog',
        npm: '242191111257',
        prodi: 'Pendidikan Jasmani',
        foto: '/kkn/muhamad-rafli-malik-ibrahim.jpg',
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

function AvatarFrame({
  member,
  sizeClass = 'w-16 h-16 sm:w-20 sm:h-20',
  onPreview,
}: {
  member: AnggotaKKN;
  sizeClass?: string;
  onPreview?: (m: AnggotaKKN) => void;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth === 0
    ) {
      setFailed(true);
    }
  }, []);

  if (failed) {
    return (
      <div
        className={`${sizeClass} rounded-2xl bg-primary-50 border border-primary-700/20 flex items-center justify-center shrink-0`}
      >
        <span className="font-display font-bold text-base sm:text-lg text-primary-700">
          {getInisial(member.nama)}
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onPreview?.(member)}
      title={`Lihat foto ${member.nama}`}
      className={`group/img relative ${sizeClass} rounded-2xl overflow-hidden bg-cream-100 border border-line shrink-0 cursor-pointer`}
    >
      <img
        ref={imgRef}
        src={member.foto}
        alt={`Foto ${member.nama}`}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-top group-hover/img:scale-105 transition-transform duration-300"
      />
      <span className="absolute inset-0 bg-black/0 group-hover/img:bg-black/30 flex items-center justify-center transition-colors">
        <ZoomIn className="w-4 h-4 text-white opacity-0 group-hover/img:opacity-100 transition-opacity" />
      </span>
    </button>
  );
}

function GroupPhotoBanner() {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth === 0
    ) {
      setFailed(true);
    }
  }, []);

  return (
    <div className="bg-surface rounded-2xl border border-line overflow-hidden shadow-card">
      {failed ? (
        <div className="aspect-[16/7] min-h-[190px] bg-cream-50 flex flex-col items-center justify-center gap-2 p-6 text-center">
          <div className="w-12 h-12 rounded-2xl bg-surface border border-line flex items-center justify-center">
            <Camera className="w-5 h-5 text-primary-700" />
          </div>
          <p className="font-display font-semibold text-sm text-ink">
            Foto Bersama Tim KKN Kelompok 56
          </p>
          <p className="text-xs text-ink-muted max-w-md">
            Simpan foto bersama di{' '}
            <code className="px-1.5 py-0.5 rounded bg-cream-100 text-ink font-mono text-[11px]">
              public/kkn/foto-bersama.jpg
            </code>{' '}
            agar otomatis tampil di sini.
          </p>
        </div>
      ) : (
        <div className="relative aspect-[16/9] sm:aspect-[16/7] bg-cream-100 overflow-hidden">
          <img
            ref={imgRef}
            src="/kkn/foto-bersama.jpg"
            alt="Foto Bersama Tim KKN Kelompok 56 Desa Tanjungmekar"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 sm:p-6">
            <p className="font-display font-bold text-sm sm:text-base text-white">
              Tim KKN Kelompok 56 — Desa Tanjungmekar
            </p>
            <p className="text-xs text-white/85">
              Kecamatan Jamanis, Kabupaten Tasikmalaya
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function MemberCard({
  member,
  badgeVariant = 'default',
  onPreview,
}: {
  member: AnggotaKKN;
  badgeVariant?: 'sc' | 'default';
  onPreview: (m: AnggotaKKN) => void;
}) {
  return (
    <article className="bg-surface rounded-2xl border border-line hover:border-primary-600/50 hover:shadow-card transition-all duration-300 p-4 sm:p-5 flex items-center gap-4">
      <AvatarFrame member={member} onPreview={onPreview} />
      <div className="min-w-0 flex-1 space-y-1">
        <span
          className={`inline-block text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-md ${
            badgeVariant === 'sc'
              ? 'bg-primary-50 text-primary-700'
              : 'bg-cream-100 text-bumi-700'
          }`}
        >
          {member.jabatan}
        </span>
        <h4 className="font-display font-bold text-sm sm:text-base text-ink leading-snug">
          {member.nama}
        </h4>
        <p className="text-xs text-ink-soft leading-snug flex items-center gap-1.5">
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
    </article>
  );
}

export default function KknDirectoryClient() {
  const [filterDivisi, setFilterDivisi] = useState<'SEMUA' | DivisiKey>('SEMUA');
  const [previewMember, setPreviewMember] = useState<AnggotaKKN | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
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
    <div className="space-y-12">
      {/* Banner Foto Bersama */}
      <GroupPhotoBanner />

      {/* DPL */}
      <section className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-bumi-600">
            Struktur Kepengurusan
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
            Dewan Pembimbing Lapangan (DPL)
          </h2>
        </div>

        <article className="bg-cream-50 rounded-2xl border border-line p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5 max-w-2xl">
          <AvatarFrame
            member={DPL_DATA}
            sizeClass="w-20 h-20 sm:w-24 sm:h-24"
            onPreview={setPreviewMember}
          />
          <div className="space-y-1.5">
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-primary-600 text-white text-[11px] font-semibold">
              DPL KKN 56
            </span>
            <h3 className="font-display font-bold text-lg sm:text-xl text-ink">
              {DPL_DATA.nama}
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted">
              {DPL_DATA.jabatan}
            </p>
          </div>
        </article>
      </section>

      {/* Steering Committee */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-line">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
              Steering Committee
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
              Pengurus inti KKN Kelompok 56 Desa Tanjungmekar
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700">
            <Users className="w-3.5 h-3.5" />
            <span>{STEERING_COMMITTEE.length} Pengurus Inti</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {STEERING_COMMITTEE.map((member) => (
            <MemberCard
              key={member.npm}
              member={member}
              badgeVariant="sc"
              onPreview={setPreviewMember}
            />
          ))}
        </div>
      </section>

      {/* Divisi-Divisi */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-line">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
              Divisi-Divisi
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
              13 anggota pelaksana yang terbagi dalam 5 divisi kerja
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(['SEMUA', 'Acara', 'Humas', 'Konsumsi', 'PDD', 'Deklog'] as const).map(
              (tab) => (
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
              )
            )}
          </div>
        </div>

        <div className="space-y-8">
          {divisiTampil.map((grup) => (
            <div key={grup.key} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-base sm:text-lg text-ink">
                  {grup.label}
                </h3>
                <span className="text-xs text-ink-muted">
                  {grup.anggota.length} Anggota
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {grup.anggota.map((member) => (
                  <MemberCard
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

      {/* Modal Preview Foto (Portal tepat di tengah layar) */}
      {mounted &&
        previewMember &&
        createPortal(
          <div
            onClick={() => setPreviewMember(null)}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-surface rounded-2xl border border-line shadow-lift w-full max-w-sm overflow-hidden animate-modal-in"
            >
              <div className="relative aspect-[4/5] bg-cream-100">
                <img
                  src={previewMember.foto}
                  alt={previewMember.nama}
                  className="w-full h-full object-cover object-top"
                />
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