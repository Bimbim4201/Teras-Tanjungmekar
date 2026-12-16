'use client';

import { useState } from 'react';
import { Award, GraduationCap, ExternalLink, Search } from 'lucide-react';

interface AnggotaKKN {
  jabatan: string;
  nama: string;
  nim: string;
  prodi: string;
  igHandle: string;
  igUrl: string;
}

const steeringCommittee: AnggotaKKN[] = [
  {
    jabatan: 'Koordinator Desa',
    nama: 'Indra Purnama',
    nim: '242191111144',
    prodi: 'Pendidikan Jasmani',
    igHandle: '@indra.purnama10',
    igUrl: 'https://www.instagram.com/indra.purnama10?gwpx=YW41MWtqeG5leW5s',
  },
  {
    jabatan: 'Wakil Kordes',
    nama: 'Sandra Puspita Dewi',
    nim: '243507111062',
    prodi: 'Ilmu Politik',
    igHandle: '@sndraa22_',
    igUrl: 'https://www.instagram.com/sndraa22_?dmpr=MXZsdHFseXQwMDNrZg==',
  },
  {
    jabatan: 'Sekretaris I',
    nama: 'Azkia Nur Pajrin',
    nim: '242154111119',
    prodi: 'Pendidikan Biologi',
    igHandle: '@kiaaa_24106',
    igUrl: 'https://www.instagram.com/kiaaa_24106?cnvx=MXF6YjRhbW8wcW53MQ==',
  },
  {
    jabatan: 'Sekretaris II',
    nama: 'Dara Adzkia',
    nim: '247006111022',
    prodi: 'Informatika',
    igHandle: '@dardzk',
    igUrl: 'https://www.instagram.com/dardzk',
  },
  {
    jabatan: 'Bendahara I',
    nama: 'Imas Aulia Putri',
    nim: '242171111011',
    prodi: 'Pendidikan Sejarah',
    igHandle: '@auliiapt_',
    igUrl:
      'https://www.instagram.com/auliiapt_?evlk=eDF5ZGVoMHkyZzc2&utm_source=qr',
  },
  {
    jabatan: 'Bendahara II',
    nama: 'Nasywa Nafisa Istiqomah',
    nim: '242170111057',
    prodi: 'Pendidikan Geografi',
    igHandle: '@piepiw._',
    igUrl: 'https://www.instagram.com/piepiw._?knvt=dmk0a2lyNWQ4enZ0',
  },
];

const divisiList: { namaDivisi: string; anggota: AnggotaKKN[] }[] = [
  {
    namaDivisi: 'Divisi Acara',
    anggota: [
      {
        jabatan: 'Divisi Acara',
        nama: 'Mila Sartika',
        nim: '243404111024',
        prodi: 'Ekonomi Syariah',
        igHandle: '@miilaasartikaa_',
        igUrl:
          'https://www.instagram.com/miilaasartikaa_?jplx=cmJ2d2psbWJjcnQz',
      },
      {
        jabatan: 'Divisi Acara',
        nama: 'Defa Fauziyah Nurdin',
        nim: '244101111015',
        prodi: 'Kesehatan Masyarakat',
        igHandle: '@defa.fzyahh',
        igUrl:
          'https://www.instagram.com/defa.fzyahh?fqnt=MWI5NzI2ejJlemV5cg%3D%3D&utm_source=qr',
      },
    ],
  },
  {
    namaDivisi: 'Divisi Humas',
    anggota: [
      {
        jabatan: 'Divisi Humas',
        nama: 'Mochamad Rifka Mulana Yusuf',
        nim: '247007111056',
        prodi: 'Sistem Informasi',
        igHandle: '@ripkaaam',
        igUrl:
          'https://www.instagram.com/ripkaaam?utm_source=qr&avpt=MW4zNnZlNTN2cHVhNQ==',
      },
      {
        jabatan: 'Divisi Humas',
        nama: 'Bimantara Prakasa Jatnika',
        nim: '247006111020',
        prodi: 'Informatika',
        igHandle: '@bimbim4201',
        igUrl:
          'https://www.instagram.com/bimbim4201?evlk=Z3BiajVzaXN5OHVq',
      },
    ],
  },
  {
    namaDivisi: 'Divisi Konsumsi',
    anggota: [
      {
        jabatan: 'Divisi Konsumsi',
        nama: 'Raisya Nurqoyyimah',
        nim: '244102111035',
        prodi: 'Gizi',
        igHandle: '@raisyanq_',
        igUrl:
          'https://www.instagram.com/raisyanq_?fqnt=emFleHlpY3kxN3M5',
      },
      {
        jabatan: 'Divisi Konsumsi',
        nama: 'Sofi Apriliani Gafari',
        nim: '242121111044',
        prodi: 'Pendidikan Bahasa Indonesia',
        igHandle: '@sofiagafari',
        igUrl: 'https://www.instagram.com/sofiagafari',
      },
      {
        jabatan: 'Divisi Konsumsi',
        nama: 'Amelia Zahra',
        nim: '242165111002',
        prodi: 'Pendidikan Ekonomi',
        igHandle: '@ameliaaaa.z',
        igUrl:
          'https://www.instagram.com/ameliaaaa.z?bqrl=amo2OXl6dzdmdG1s',
      },
    ],
  },
  {
    namaDivisi: 'Divisi PDD',
    anggota: [
      {
        jabatan: 'Divisi PDD',
        nama: "Arnast Halimatus Sa'diyah",
        nim: '242151111068',
        prodi: 'Pendidikan Matematika',
        igHandle: '@nast_hs_',
        igUrl:
          'https://www.instagram.com/nast_hs_?gwpx=MWI2MXBwZ3Bqb2U4dg==',
      },
      {
        jabatan: 'Divisi PDD',
        nama: 'Muhammad Rizla Dharmaarief',
        nim: '247011111058',
        prodi: 'Teknik Sipil',
        igHandle: '@mhmmdrizla_',
        igUrl:
          'https://www.instagram.com/mhmmdrizla_?knvt=MTBiNG9hcjYzeWhpbQ%3D%3D&utm_source=qr',
      },
      {
        jabatan: 'Divisi PDD',
        nama: 'Fajri Assiddiqy',
        nim: '243404111022',
        prodi: 'Manajemen Mutu Halal',
        igHandle: '@fajriassiddiqy',
        igUrl:
          'https://www.instagram.com/fajriassiddiqy?evlk=MWx3d2p4emUzNzJw&utm_source=qr',
      },
    ],
  },
  {
    namaDivisi: 'Divisi Deklog',
    anggota: [
      {
        jabatan: 'Divisi Deklog',
        nama: 'Muhammad Faaiz',
        nim: '242154111138',
        prodi: 'Pendidikan Biologi',
        igHandle: '@iziz_faaiz',
        igUrl:
          'https://www.instagram.com/iziz_faaiz?avpt=NDNsdjRwNHJsd3V1',
      },
      {
        jabatan: 'Divisi Deklog',
        nama: 'Rosdiana Dewi',
        nim: '242103111114',
        prodi: 'Pendidikan Masyarakat',
        igHandle: '@zlfkr38',
        igUrl:
          'https://www.instagram.com/zlfkr38?avpt=czF5anl2NDhib2Nk',
      },
      {
        jabatan: 'Divisi Deklog',
        nama: 'Muhamad Rafli Ibrahim',
        nim: '242191111161',
        prodi: 'Pendidikan Jasmani',
        igHandle: '@rflimlk',
        igUrl:
          'https://www.instagram.com/rflimlk?cnvx=MTJvbXI5YjB5emV0YQ%3D%3D&utm_source=qr',
      },
    ],
  },
];

function InstagramBadge({ handle, url }: { handle: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={`Buka Instagram ${handle}`}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-pink-500/10 hover:bg-pink-600 text-pink-700 dark:text-pink-300 hover:text-white text-[11px] font-semibold transition-all duration-200"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-3.5 h-3.5 shrink-0"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
      <span>{handle}</span>
      <ExternalLink className="w-3 h-3 opacity-75" />
    </a>
  );
}

export default function ProfilKKNPage() {
  const [search, setSearch] = useState('');
  const q = search.toLowerCase();

  const filteredSC = steeringCommittee.filter(
    (m) =>
      !q ||
      m.nama.toLowerCase().includes(q) ||
      m.jabatan.toLowerCase().includes(q) ||
      m.prodi.toLowerCase().includes(q) ||
      m.igHandle.toLowerCase().includes(q)
  );

  const filteredDivisi = divisiList
    .map((div) => ({
      ...div,
      anggota: div.anggota.filter(
        (m) =>
          !q ||
          m.nama.toLowerCase().includes(q) ||
          div.namaDivisi.toLowerCase().includes(q) ||
          m.prodi.toLowerCase().includes(q) ||
          m.igHandle.toLowerCase().includes(q)
      ),
    }))
    .filter((div) => div.anggota.length > 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 space-y-10">
      {/* Header */}
      <div className="bg-surface rounded-2xl border border-line p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-300/30 text-ink text-xs font-semibold">
            <Award className="w-3.5 h-3.5 text-bumi-600" />
            Kuliah Kerja Nyata Kelompok 56
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Struktur Kepengurusan KKN 56
          </h1>
          <p className="text-sm text-ink-muted">
            Tim mahasiswa pengabdi masyarakat di Desa Tanjungmekar yang
            menginisiasi pengembangan katalog digital dan pendampingan pelaku
            UMKM lokal.
          </p>
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-4 h-4 text-ink-faint absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari anggota, prodi, atau IG..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-cream-50 border border-line text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary-600"
          />
        </div>
      </div>

      {/* DPL */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-lg text-ink flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-primary-600" />
          <span>Dosen Pembimbing Lapangan</span>
        </h2>
        <div className="bg-primary-600 text-white rounded-2xl p-5 sm:p-6 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
              Dosen Pembimbing Lapangan (DPL)
            </p>
            <p className="font-display font-bold text-lg sm:text-xl mt-0.5">
              Anisa Dwi Utami, S.T., M.Gizi
            </p>
          </div>
        </div>
      </section>

      {/* Steering Committee */}
      {filteredSC.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display font-bold text-lg text-ink flex items-center gap-2">
            <span className="w-1.5 h-5 rounded-full bg-bumi-600" />
            <span>Steering Committee</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSC.map((member) => (
              <div
                key={member.nim}
                className="bg-surface rounded-2xl border border-line hover:border-primary-600/40 hover:shadow-card transition-all duration-300 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-cream-100 text-bumi-800">
                    {member.jabatan}
                  </span>
                  <h3 className="font-display font-bold text-base text-ink pt-1">
                    {member.nama}
                  </h3>
                  <p className="text-xs text-ink-muted">NIM: {member.nim}</p>
                </div>

                <div className="pt-3 border-t border-line/70 flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-medium text-primary-700 flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                    {member.prodi}
                  </span>
                  <InstagramBadge
                    handle={member.igHandle}
                    url={member.igUrl}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Divisi-Divisi */}
      {filteredDivisi.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display font-bold text-lg text-ink flex items-center gap-2">
            <span className="w-1.5 h-5 rounded-full bg-langit-500" />
            <span>Divisi-Divisi</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDivisi.map((div) => (
              <div
                key={div.namaDivisi}
                className="bg-surface rounded-2xl border border-line overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-cream-50 border-b border-line flex items-center justify-between">
                  <h3 className="font-display font-bold text-base text-ink">
                    {div.namaDivisi}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-surface border border-line text-ink-muted">
                    {div.anggota.length} Anggota
                  </span>
                </div>

                <div className="divide-y divide-line">
                  {div.anggota.map((member) => (
                    <div
                      key={member.nim}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-cream-50/50 transition-colors"
                    >
                      <div>
                        <p className="font-display font-bold text-sm text-ink">
                          {member.nama}
                        </p>
                        <p className="text-xs text-ink-muted mt-0.5">
                          {member.nim} &bull;{' '}
                          <span className="text-primary-700 font-medium">
                            {member.prodi}
                          </span>
                        </p>
                      </div>

                      <InstagramBadge
                        handle={member.igHandle}
                        url={member.igUrl}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}