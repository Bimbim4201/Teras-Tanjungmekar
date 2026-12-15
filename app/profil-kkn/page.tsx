import type { Metadata } from 'next';
import { Award, GraduationCap, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Profil KKN 56 — Teras Tanjungmekar',
  description:
    'Struktur kepengurusan mahasiswa dan Dewan Pembimbing Lapangan KKN Kelompok 56 Desa Tanjungmekar.',
};

interface Anggota {
  nama: string;
  nim: string;
  prodi: string;
  jabatan?: string;
}

const dpl = {
  nama: 'Anisa Dwi Utami, S.T., M.Gizi',
  peran: 'Dewan Pembimbing Lapangan (DPL)',
};

const steeringCommittee: Anggota[] = [
  {
    jabatan: 'Koordinator Desa',
    nama: 'Indra Purnama',
    nim: '242191111161',
    prodi: 'Pendidikan Jasmani',
  },
  {
    jabatan: 'Wakil Kordes',
    nama: 'Sandra Puspita Dewi',
    nim: '243507111062',
    prodi: 'Ilmu Politik',
  },
  {
    jabatan: 'Sekretaris I',
    nama: 'Azkia Nur Pajrin',
    nim: '242154111117',
    prodi: 'Pendidikan Biologi',
  },
  {
    jabatan: 'Sekretaris II',
    nama: 'Dara Adzkia',
    nim: '247006111023',
    prodi: 'Informatika',
  },
  {
    jabatan: 'Bendahara I',
    nama: 'Imas Aulia Putri',
    nim: '242171111082',
    prodi: 'Pendidikan Sejarah',
  },
  {
    jabatan: 'Bendahara II',
    nama: 'Nasywa Nafisa Istiqomah',
    nim: '242170111087',
    prodi: 'Pendidikan Geografi',
  },
];

const divisiList: { namaDivisi: string; anggota: Anggota[] }[] = [
  {
    namaDivisi: 'Divisi Acara',
    anggota: [
      {
        nama: 'Mila Sartika',
        nim: '241002111023',
        prodi: 'Ekonomi Syariah',
      },
      {
        nama: 'Defa Fauziyah Nurdin',
        nim: '244101111013',
        prodi: 'Kesehatan Masyarakat',
      },
    ],
  },
  {
    namaDivisi: 'Divisi Humas',
    anggota: [
      {
        nama: 'Mochamad Rifka Mulana Yusuf',
        nim: '247007111096',
        prodi: 'Sistem Informasi',
      },
      {
        nama: 'Bimantara Prakasa Jatnika',
        nim: '247006111061',
        prodi: 'Informatika',
      },
    ],
  },
  {
    namaDivisi: 'Divisi Konsumsi',
    anggota: [
      {
        nama: 'Raisya Nurqoyyimah',
        nim: '244102111016',
        prodi: 'Gizi',
      },
      {
        nama: 'Sofi Apriliani Gafari',
        nim: '242121111014',
        prodi: 'Pendidikan Bahasa Indonesia',
      },
      {
        nama: 'Amelia Zahra',
        nim: '242165111001',
        prodi: 'Pendidikan Ekonomi',
      },
    ],
  },
  {
    namaDivisi: 'Divisi PDD',
    anggota: [
      {
        nama: 'Arnast Halimatus Sa’diyah',
        nim: '242151111088',
        prodi: 'Pendidikan Matematika',
      },
      {
        nama: 'Muhammad Rizla Dharmaarief',
        nim: '247011111038',
        prodi: 'Teknik Sipil',
      },
      {
        nama: 'Fajri Assiddiqy',
        nim: '241003111019',
        prodi: 'Manajemen Mutu Halal',
      },
    ],
  },
  {
    namaDivisi: 'Divisi Deklog',
    anggota: [
      {
        nama: 'Muhammad Faaiz',
        nim: '242154111120',
        prodi: 'Pendidikan Biologi',
      },
      {
        nama: 'Rosdiana Dewi',
        nim: '242103111118',
        prodi: 'Pendidikan Masyarakat',
      },
      {
        nama: 'Muhamad Rafli Ibrahim',
        nim: '242191111161',
        prodi: 'Pendidikan Jasmani',
      },
    ],
  },
];

export default function ProfilKKNPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 space-y-14">
      {/* Header Profil */}
      <header className="bg-surface rounded-panel border border-line p-8 sm:p-10 shadow-card relative overflow-hidden">
        <div className="max-w-3xl space-y-3 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cream-200 text-ink">
            <Users className="w-3.5 h-3.5 text-bumi-700" />
            <span>Kuliah Kerja Nyata Kelompok 56</span>
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Struktur Kepengurusan KKN 56
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Tim mahasiswa pengabdi masyarakat di Desa Tanjungmekar yang
            menginisiasi pengembangan katalog digital dan pendampingan pelaku
            UMKM lokal.
          </p>
        </div>
      </header>

      {/* Dewan Pembimbing Lapangan */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-6 rounded-full bg-primary-600" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
            Dewan Pembimbing Lapangan
          </h2>
        </div>

        <div className="bg-primary-700 text-white rounded-card p-6 sm:p-7 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-cream-200" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cream-200">
                {dpl.peran}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                {dpl.nama}
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Steering Committee */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-6 rounded-full bg-bumi-600" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
            Steering Committee
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steeringCommittee.map((item) => (
            <div
              key={item.jabatan}
              className="bg-surface rounded-card border border-line p-5 shadow-card hover:shadow-lift transition-shadow space-y-3"
            >
              <span className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-bumi-100 text-bumi-800">
                {item.jabatan}
              </span>
              <div>
                <h3 className="font-display font-bold text-lg text-ink">
                  {item.nama}
                </h3>
                <p className="text-xs font-mono text-ink-muted mt-1">
                  NIM: {item.nim}
                </p>
              </div>
              <div className="pt-2 border-t border-line flex items-center gap-2 text-xs font-medium text-primary-700">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>{item.prodi}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Divisi-Divisi */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-6 rounded-full bg-langit-500" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
            Divisi-Divisi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {divisiList.map((divisi) => (
            <div
              key={divisi.namaDivisi}
              className="bg-surface rounded-card border border-line shadow-card overflow-hidden"
            >
              <div className="px-6 py-4 bg-langit-100/70 border-b border-line flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-ink">
                  {divisi.namaDivisi}
                </h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface text-langit-900 border border-langit-200">
                  {divisi.anggota.length} Anggota
                </span>
              </div>

              <div className="divide-y divide-line">
                {divisi.anggota.map((anggota) => (
                  <div
                    key={anggota.nim}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-display font-semibold text-base text-ink">
                        {anggota.nama}
                      </p>
                      <p className="text-xs font-mono text-ink-muted">
                        {anggota.nim}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-lg bg-cream-100 text-bumi-800 self-start sm:self-center">
                      <GraduationCap className="w-3.5 h-3.5 text-bumi-600" />
                      {anggota.prodi}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}