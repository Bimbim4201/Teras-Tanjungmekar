import { Suspense } from 'react';
import { connection } from 'next/server';
import { prisma } from '@/lib/prisma';
import { MapPin, Users, Building2 } from 'lucide-react';

type DusunKey = 'I' | 'II' | 'III';

interface PerangkatItem {
  id: string;
  jabatan: string;
  nama: string;
  urutan: number;
}

const fallbackPerangkat: PerangkatItem[] = [
  { id: '1', jabatan: 'Kepala Desa', nama: 'Ade Lukmanul Hakim, A.Md', urutan: 1 },
  { id: '2', jabatan: 'Sekretaris Desa', nama: 'Rina Yulianti', urutan: 2 },
  { id: '3', jabatan: 'Kaur TU & Umum', nama: 'Wina Nurfauziah', urutan: 3 },
  { id: '4', jabatan: 'Kaur Keuangan', nama: 'Wita Setiawati', urutan: 4 },
  { id: '5', jabatan: 'Kaur Perencanaan', nama: 'Tia Olistya', urutan: 5 },
  { id: '6', jabatan: 'Kasi Pemerintahan', nama: 'Wartiwan', urutan: 6 },
  { id: '7', jabatan: 'Kasi Kesejahteraan', nama: "Umar As'ari", urutan: 7 },
  { id: '8', jabatan: 'Kasi Pelayanan', nama: 'Jamaludin Latif', urutan: 8 },
  { id: '9', jabatan: 'Staff Umum', nama: 'Indri Anggraeni', urutan: 9 },
];

const DUSUN_LIST: {
  key: DusunKey;
  label: string;
  badgeClass: string;
  kampung: string;
  namaDusun: string;
  defaultKepala: string;
  kelompokTani: string;
}[] = [
  {
    key: 'I',
    label: 'Kedusunan I',
    badgeClass: 'bg-primary-50 text-primary-700',
    kampung: 'Kp. Muhara',
    namaDusun: 'Dusun Muhara',
    defaultKepala: 'Acep Gunawan',
    kelompokTani: 'TANI MEKAR',
  },
  {
    key: 'II',
    label: 'Kedusunan II',
    badgeClass: 'bg-gold-300/30 text-ink',
    kampung: 'Kp. Jamanis',
    namaDusun: 'Dusun Jamanis',
    defaultKepala: 'Dadang Mandar',
    kelompokTani: 'KELTAPENIS',
  },
  {
    key: 'III',
    label: 'Kedusunan III',
    badgeClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    kampung: 'Kp. Rajamandala',
    namaDusun: 'Dusun Rajamandala',
    defaultKepala: 'Mamat',
    kelompokTani: 'HITAPERA',
  },
];

const KEWILAYAHAN_REGEX = /kepala\s*kewilayahan|kewilayahan|kepala\s*dusun|\bkadus\b/i;

function isKepalaKewilayahan(jabatan: string): boolean {
  return KEWILAYAHAN_REGEX.test(jabatan);
}

function getDusunKey(jabatan: string): DusunKey | null {
  const j = jabatan.toLowerCase();
  if (!isKepalaKewilayahan(j)) return null;

  if (j.includes('rajamandala') || /\b(iii|3)\b/.test(j)) return 'III';
  if (j.includes('jamanis') || /\b(ii|2)\b/.test(j)) return 'II';
  if (j.includes('muhara') || /\b(i|1)\b/.test(j)) return 'I';
  return null;
}

function PembagianAdministrasiSection({
  kepalaMap,
}: {
  kepalaMap?: Map<DusunKey, string>;
}) {
  return (
    <section className="space-y-4">
      <h2 className="font-display font-bold text-xl text-ink">
        Pembagian Administrasi: 3 Kedusunan, 6 RW &amp; 22 RT
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {DUSUN_LIST.map((dusun) => {
          const namaKepala = kepalaMap?.get(dusun.key) ?? dusun.defaultKepala;

          return (
            <div
              key={dusun.key}
              className="bg-surface rounded-2xl border border-line p-5 space-y-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span
                  className={`px-2.5 py-0.5 rounded-md font-semibold ${dusun.badgeClass}`}
                >
                  {dusun.label}
                </span>
                <span className="text-ink-muted flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {dusun.kampung}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-ink">
                {dusun.namaDusun}
              </h3>
              <p className="text-xs text-ink-muted">
                Kepala Kewilayahan:{' '}
                <strong className="text-ink">{namaKepala}</strong>
              </p>
              <p className="text-[11px] text-primary-700 pt-2 border-t border-line">
                Kelompok Tani: &ldquo;{dusun.kelompokTani}&rdquo;
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function DemografiCard() {
  return (
    <div className="bg-surface rounded-2xl border border-line p-6 sm:p-7 space-y-5">
      <div className="flex items-start gap-3">
        <Users className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
        <div>
          <h2 className="font-display font-bold text-lg text-ink">
            Demografi &amp; Mata Pencaharian
          </h2>
          <p className="text-xs text-ink-muted">
            Total 3.908 Jiwa (1.958 Laki-laki &bull; 1.950 Perempuan) &bull;
            1.390 KK
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-xl bg-cream-50 border border-line">
          <p className="font-display font-bold text-xl text-primary-700">
            1.958
          </p>
          <p className="text-[11px] text-ink-muted">Laki-laki (50,1%)</p>
        </div>
        <div className="p-3 rounded-xl bg-cream-50 border border-line">
          <p className="font-display font-bold text-xl text-bumi-600">1.950</p>
          <p className="text-[11px] text-ink-muted">Perempuan (49,9%)</p>
        </div>
        <div className="p-3 rounded-xl bg-cream-50 border border-line">
          <p className="font-display font-bold text-xl text-ink">1.390</p>
          <p className="text-[11px] text-ink-muted">Kepala Keluarga</p>
        </div>
      </div>

      <div className="space-y-3 pt-1 text-xs">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-ink-soft">Buruh Tani</span>
            <span className="font-bold text-ink">685 Orang</span>
          </div>
          <div className="h-1.5 rounded-full bg-cream-100">
            <div className="h-full bg-primary-600 rounded-full w-[85%]" />
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-ink-soft">
              Pedagang / Wiraswasta / Pengusaha (Basis UMKM)
            </span>
            <span className="font-bold text-ink">350 Orang</span>
          </div>
          <div className="h-1.5 rounded-full bg-cream-100">
            <div className="h-full bg-gold-500 rounded-full w-[55%]" />
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-ink-soft">Petani</span>
            <span className="font-bold text-ink">175 Orang</span>
          </div>
          <div className="h-1.5 rounded-full bg-cream-100">
            <div className="h-full bg-primary-500 rounded-full w-[32%]" />
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-ink-soft">
              PNS (32) &bull; Karyawan Swasta (30) &bull; Guru Swasta (15)
            </span>
            <span className="font-bold text-ink">77 Orang</span>
          </div>
          <div className="h-1.5 rounded-full bg-cream-100">
            <div className="h-full bg-langit-500 rounded-full w-[18%]" />
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-ink-soft">
              Supir (10) &bull; Tukang Kayu (10) &bull; Pengrajin (6) &bull;
              Penjahit (5) &bull; Montir (4)
            </span>
            <span className="font-bold text-ink">35 Orang</span>
          </div>
          <div className="h-1.5 rounded-full bg-cream-100">
            <div className="h-full bg-bumi-600 rounded-full w-[10%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StrukturPerangkatCard({ perangkat }: { perangkat: PerangkatItem[] }) {
  const kepala = perangkat[0];
  const anggota = perangkat.slice(1);

  return (
    <div className="bg-surface rounded-2xl border border-line p-6 sm:p-7 space-y-5">
      <div className="flex items-start gap-3">
        <Building2 className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
        <div>
          <h2 className="font-display font-bold text-lg text-ink">
            Struktur Pemerintahan Desa
          </h2>
          <p className="text-xs text-ink-muted">
            Perangkat Desa Tanjungmekar, Kec. Jamanis
          </p>
        </div>
      </div>

      {kepala && (
        <div className="px-4 py-3 rounded-xl bg-primary-600 text-white flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-white/85">
            {kepala.jabatan}
          </span>
          <span className="font-display font-bold text-sm text-right">
            {kepala.nama}
          </span>
        </div>
      )}

      <div className="divide-y divide-line">
        {anggota.map((item) => (
          <div
            key={item.id}
            className="py-3 flex items-center justify-between gap-4 text-xs sm:text-sm"
          >
            <span className="text-ink-muted">{item.jabatan}</span>
            <span className="font-semibold text-ink text-right">
              {item.nama}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

async function DynamicWilayahDanStruktur() {
  await connection();
  const dbList = await prisma.perangkatDesa.findMany({
    orderBy: [{ urutan: 'asc' }, { createdAt: 'asc' }],
  });

  const kepalaMap = new Map<DusunKey, string>();
  const perangkatUtama: PerangkatItem[] = [];

  for (const item of dbList) {
    if (isKepalaKewilayahan(item.jabatan)) {
      const key = getDusunKey(item.jabatan);
      if (key && !kepalaMap.has(key)) {
        kepalaMap.set(key, item.nama);
      }
    } else {
      perangkatUtama.push(item);
    }
  }

  const perangkatTampil =
    perangkatUtama.length > 0 ? perangkatUtama : fallbackPerangkat;

  return (
    <>
      <PembagianAdministrasiSection kepalaMap={kepalaMap} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DemografiCard />
        <StrukturPerangkatCard perangkat={perangkatTampil} />
      </div>
    </>
  );
}

export default function ProfilDesaPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 space-y-10">
      <header className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary-700">
          Mengenal Wilayah Kami
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
          Profil Desa Tanjungmekar
        </h1>
        <p className="text-sm text-ink-muted">
          Desa dataran rendah dengan hamparan persawahan produktif di Kecamatan
          Jamanis, Kabupaten Tasikmalaya.
        </p>
      </header>

      {/* Geografi & Batas Wilayah */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-surface rounded-2xl border border-line p-6 sm:p-7 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-lg text-ink">
                Geografi &amp; Tata Guna Lahan
              </h2>
              <p className="text-xs text-ink-muted">
                Topografi dataran rendah / datar &bull; Total Luas Wilayah:
                195,5 Ha
              </p>
            </div>
            <span className="px-3 py-1 rounded-lg bg-primary-50 text-primary-700 text-xs font-bold shrink-0">
              195,5 Ha
            </span>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-ink-soft">
                  Persawahan (Sawah Tadah Hujan)
                </span>
                <span className="font-bold text-ink">135 Ha (69,1%)</span>
              </div>
              <div className="h-2 rounded-full bg-cream-100 overflow-hidden">
                <div className="h-full bg-primary-600 rounded-full w-[69%]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-ink-soft">
                  Pemukiman Warga
                </span>
                <span className="font-bold text-ink">45,5 Ha (23,3%)</span>
              </div>
              <div className="h-2 rounded-full bg-cream-100 overflow-hidden">
                <div className="h-full bg-gold-500 rounded-full w-[23%]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-ink-soft">
                  Prasarana Umum Lainnya
                </span>
                <span className="font-bold text-ink">11 Ha (5,6%)</span>
              </div>
              <div className="h-2 rounded-full bg-cream-100 overflow-hidden">
                <div className="h-full bg-langit-500 rounded-full w-[6%]" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-cream-50 border border-line">
              <p className="text-[11px] text-ink-muted">Kebun</p>
              <p className="font-display font-bold text-sm text-ink mt-0.5">
                2,105 Ha
              </p>
            </div>
            <div className="p-3 rounded-xl bg-cream-50 border border-line">
              <p className="text-[11px] text-ink-muted">Pekarangan</p>
              <p className="font-display font-bold text-sm text-ink mt-0.5">
                1,5 Ha
              </p>
            </div>
            <div className="p-3 rounded-xl bg-cream-50 border border-line">
              <p className="text-[11px] text-ink-muted">Kuburan</p>
              <p className="font-display font-bold text-sm text-ink mt-0.5">
                1,235 Ha
              </p>
            </div>
            <div className="p-3 rounded-xl bg-cream-50 border border-line">
              <p className="text-[11px] text-ink-muted">Perkantoran</p>
              <p className="font-display font-bold text-sm text-ink mt-0.5">
                0,16 Ha
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="bg-surface rounded-2xl border border-line p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-ink">
              Batas Pemerintahan Desa
            </h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-cream-50 border border-line">
                <p className="text-[10px] font-semibold uppercase text-ink-muted">
                  Sebelah Utara
                </p>
                <p className="font-semibold text-ink mt-1">Desa Margamulya</p>
              </div>
              <div className="p-3 rounded-xl bg-cream-50 border border-line">
                <p className="text-[10px] font-semibold uppercase text-ink-muted">
                  Sebelah Selatan
                </p>
                <p className="font-semibold text-ink mt-1">Desa Tanjungpura</p>
              </div>
              <div className="p-3 rounded-xl bg-cream-50 border border-line">
                <p className="text-[10px] font-semibold uppercase text-ink-muted">
                  Sebelah Timur
                </p>
                <p className="font-semibold text-ink mt-1">
                  Desa Medanglayang (Kab. Ciamis)
                </p>
              </div>
              <div className="p-3 rounded-xl bg-cream-50 border border-line">
                <p className="text-[10px] font-semibold uppercase text-ink-muted">
                  Sebelah Barat
                </p>
                <p className="font-semibold text-ink mt-1">Desa Sindangraja</p>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-2xl border border-line p-6 space-y-4">
            <h3 className="font-display font-bold text-base text-ink">
              Sarana Industri &amp; Ekonomi
            </h3>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-cream-50 border border-line">
                <p className="font-display font-bold text-2xl text-ink">10</p>
                <p className="text-[11px] text-ink-muted mt-0.5">
                  Home Industri
                </p>
              </div>
              <div className="p-3 rounded-xl bg-cream-50 border border-line">
                <p className="font-display font-bold text-2xl text-primary-700">
                  3
                </p>
                <p className="text-[11px] text-ink-muted mt-0.5">
                  Perusahaan Kecil
                </p>
              </div>
              <div className="p-3 rounded-xl bg-cream-50 border border-line">
                <p className="font-display font-bold text-2xl text-bumi-600">
                  1
                </p>
                <p className="text-[11px] text-ink-muted mt-0.5">
                  Layanan Bank
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pembagian Administrasi (Dinamis) & Demografi + Struktur Pemerintahan */}
      <Suspense
        fallback={
          <>
            <PembagianAdministrasiSection />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <DemografiCard />
              <div className="bg-surface rounded-2xl border border-line p-6 text-xs text-ink-muted">
                Memuat struktur pemerintahan desa...
              </div>
            </div>
          </>
        }
      >
        <DynamicWilayahDanStruktur />
      </Suspense>
    </div>
  );
}