import type { Metadata } from 'next';
import { MapPin, Users, Sprout, Landmark } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Profil Desa Tanjungmekar — Kecamatan Jamanis, Tasikmalaya',
  description:
    'Data geografi, tata guna lahan, pembagian kedusunan, demografi, dan struktur pemerintahan Desa Tanjungmekar.',
};

const kedusunanList = [
  {
    nomor: 'Kedusunan I',
    kampung: 'Kp. Muhara',
    nama: 'Dusun Muhara',
    kadus: 'Acep Gunawan',
    poktan: 'TANI MEKAR',
  },
  {
    nomor: 'Kedusunan II',
    kampung: 'Kp. Jamanis',
    nama: 'Dusun Jamanis',
    kadus: 'Dadang Masdar',
    poktan: 'KELTAPENIS',
  },
  {
    nomor: 'Kedusunan III',
    kampung: 'Kp. Rajamandala',
    nama: 'Dusun Rajamandala',
    kadus: 'Mamat',
    poktan: 'HITAPERA',
  },
];

const mataPencaharian = [
  { label: 'Buruh Tani', jumlah: '685 Orang', persen: '100%', color: 'bg-primary-600' },
  {
    label: 'Pedagang / Wiraswasta / Pengusaha (Basis UMKM)',
    jumlah: '350 Orang',
    persen: '51%',
    color: 'bg-gold-500',
  },
  { label: 'Petani', jumlah: '175 Orang', persen: '26%', color: 'bg-primary-500' },
  {
    label: 'PNS (32) • Karyawan Swasta (30) • Guru Swasta (15)',
    jumlah: '77 Orang',
    persen: '12%',
    color: 'bg-langit-500',
  },
  {
    label: 'Supir (10) • Tukang Kayu (10) • Pengrajin (6) • Penjahit (5) • Montir (4)',
    jumlah: '35 Orang',
    persen: '6%',
    color: 'bg-bumi-500',
  },
];

const perangkatDesa = [
  { jabatan: 'Sekretaris Desa', nama: 'Rina Yulianti' },
  { jabatan: 'Kaur TU & Umum', nama: 'Wina Nurfauziah' },
  { jabatan: 'Kaur Keuangan', nama: 'Wita Setiawati' },
  { jabatan: 'Kaur Perencanaan', nama: 'Tia Olistya' },
  { jabatan: 'Kasi Pemerintahan', nama: 'Wartiwan' },
  { jabatan: 'Kasi Kesejahteraan', nama: "Umar As'ari" },
  { jabatan: 'Kasi Pelayanan', nama: 'Jamaludin Latif' },
];

export default function ProfilDesaPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-10">
      {/* Header */}
      <header className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-primary-700">
          Mengenal Wilayah Kami
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Profil <span className="text-primary-600">Desa Tanjungmekar</span>
        </h1>
        <p className="text-sm sm:text-base text-ink-muted">
          Desa dataran rendah dengan hamparan persawahan produktif di Kecamatan
          Jamanis, Kabupaten Tasikmalaya.
        </p>
      </header>

      {/* Baris 1: Geografi & Batas Wilayah */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kiri: Geografi & Tata Guna Lahan */}
        <section className="lg:col-span-7 bg-surface rounded-panel border border-line p-6 sm:p-7 shadow-card flex flex-col justify-between space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-lg sm:text-xl text-ink">
                Geografi &amp; Tata Guna Lahan
              </h2>
              <p className="text-xs text-ink-muted mt-0.5">
                Topografi dataran rendah / datar &bull; Total Luas Wilayah: 195,5 Ha
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary-50 text-primary-700 border border-primary-200 shrink-0">
              195,5 Ha
            </span>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-ink-soft">
                  Persawahan (Sawah Tadah Hujan)
                </span>
                <span className="text-primary-700">135 Ha (69,1%)</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-cream-100 overflow-hidden">
                <div className="h-full bg-primary-600 rounded-full w-[69.1%]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-ink-soft">Pemukiman Warga</span>
                <span className="text-gold-700">45,5 Ha (23,3%)</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-cream-100 overflow-hidden">
                <div className="h-full bg-gold-500 rounded-full w-[23.3%]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-ink-soft">Prasarana Umum Lainnya</span>
                <span className="text-langit-700">11 Ha (5,6%)</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-cream-100 overflow-hidden">
                <div className="h-full bg-langit-500 rounded-full w-[8%]" />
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
        </section>

        {/* Kanan: Batas Desa & Sarana Ekonomi */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-surface rounded-panel border border-line p-6 shadow-card space-y-4">
            <h2 className="font-display font-bold text-lg text-ink">
              Batas Pemerintahan Desa
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-cream-50 border border-line">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-700 block">
                  Sebelah Utara
                </span>
                <span className="font-bold text-sm text-ink mt-0.5 block">
                  Desa Margamulya
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-cream-50 border border-line">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-700 block">
                  Sebelah Selatan
                </span>
                <span className="font-bold text-sm text-ink mt-0.5 block">
                  Desa Tanjungpura
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-cream-50 border border-line">
                <span className="text-[10px] font-bold uppercase tracking-wider text-bumi-700 block">
                  Sebelah Timur
                </span>
                <span className="font-bold text-sm text-ink mt-0.5 block">
                  Desa Medanglayang (Kab. Ciamis)
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-cream-50 border border-line">
                <span className="text-[10px] font-bold uppercase tracking-wider text-bumi-700 block">
                  Sebelah Barat
                </span>
                <span className="font-bold text-sm text-ink mt-0.5 block">
                  Desa Sindangraja
                </span>
              </div>
            </div>
          </section>

          <section className="bg-[#0F172A] text-white rounded-panel p-6 shadow-card space-y-4">
            <h2 className="font-display font-bold text-base text-gold-400">
              Sarana Industri &amp; Ekonomi
            </h2>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
                <p className="font-display font-extrabold text-2xl text-white">
                  10
                </p>
                <p className="text-[11px] text-slate-300 mt-0.5">Home Industri</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
                <p className="font-display font-extrabold text-2xl text-primary-400">
                  3
                </p>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  Perusahaan Kecil
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
                <p className="font-display font-extrabold text-2xl text-langit-400">
                  1
                </p>
                <p className="text-[11px] text-slate-300 mt-0.5">Layanan Bank</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Baris 2: Pembagian Administrasi (3 Kedusunan) */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-lg sm:text-xl text-ink">
          Pembagian Administrasi: 3 Kedusunan, 6 RW &amp; 22 RT
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {kedusunanList.map((dusun) => (
            <div
              key={dusun.nomor}
              className="bg-surface rounded-card border border-line p-5 shadow-card space-y-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="px-2.5 py-0.5 rounded-md font-bold bg-primary-50 text-primary-700">
                  {dusun.nomor}
                </span>
                <span className="text-ink-muted font-medium flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-bumi-600" />
                  {dusun.kampung}
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-ink">
                  {dusun.nama}
                </h3>
                <p className="text-xs text-ink-muted mt-0.5">
                  Kepala Kewilayahan:{' '}
                  <strong className="text-ink">{dusun.kadus}</strong>
                </p>
              </div>
              <div className="pt-2.5 border-t border-line flex items-center gap-1.5 text-xs font-semibold text-primary-700">
                <Sprout className="w-3.5 h-3.5" />
                <span>Kelompok Tani: &ldquo;{dusun.poktan}&rdquo;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Baris 3: Demografi & Struktur Pemerintahan Desa */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kiri: Demografi & Mata Pencaharian */}
        <section className="lg:col-span-7 bg-surface rounded-panel border border-line p-6 sm:p-7 shadow-card space-y-6">
          <div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-ink flex items-center gap-2">
              <Users className="w-5 h-5 text-primary-600" />
              <span>Demografi &amp; Mata Pencaharian</span>
            </h2>
            <p className="text-xs text-ink-muted mt-1">
              Total 3.908 Jiwa (1.958 Laki-laki &bull; 1.950 Perempuan) &bull;
              1.390 KK
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3.5 rounded-xl bg-primary-50/70 border border-primary-100">
              <p className="font-display font-extrabold text-xl sm:text-2xl text-primary-700">
                1.958
              </p>
              <p className="text-[11px] text-ink-muted mt-0.5">
                Laki-laki (50,1%)
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-gold-50 border border-gold-200">
              <p className="font-display font-extrabold text-xl sm:text-2xl text-gold-700">
                1.950
              </p>
              <p className="text-[11px] text-ink-muted mt-0.5">
                Perempuan (49,9%)
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-langit-50 border border-langit-200">
              <p className="font-display font-extrabold text-xl sm:text-2xl text-langit-800">
                1.390
              </p>
              <p className="text-[11px] text-ink-muted mt-0.5">Kepala Keluarga</p>
            </div>
          </div>

          <div className="space-y-3.5">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              Komposisi Mata Pencaharian Utama
            </h3>
            {mataPencaharian.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="flex justify-between gap-2 text-xs font-semibold">
                  <span className="text-ink-soft">{item.label}</span>
                  <span className="text-primary-700 shrink-0">
                    {item.jumlah}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-cream-100 overflow-hidden">
                  <div
                    style={{ width: item.persen }}
                    className={`h-full rounded-full ${item.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Kanan: Struktur Pemerintahan Desa */}
        <section className="lg:col-span-5 bg-surface rounded-panel border border-line p-6 sm:p-7 shadow-card space-y-4">
          <div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-ink flex items-center gap-2">
              <Landmark className="w-5 h-5 text-bumi-600" />
              <span>Struktur Pemerintahan Desa</span>
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Perangkat Desa Tanjungmekar, Kec. Jamanis
            </p>
          </div>

          {/* Kepala Desa */}
          <div className="px-4 py-3.5 rounded-xl bg-primary-700 text-white flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-cream-200">
              Kepala Desa
            </span>
            <span className="font-display font-bold text-sm text-right">
              Ade Lukmanul Hakim, A.Md
            </span>
          </div>

          {/* Daftar Perangkat */}
          <div className="divide-y divide-line border border-line rounded-xl overflow-hidden">
            {perangkatDesa.map((p) => (
              <div
                key={p.jabatan}
                className="px-4 py-3 bg-cream-50/40 flex items-center justify-between gap-2 text-xs sm:text-sm"
              >
                <span className="text-ink-muted">{p.jabatan}</span>
                <span className="font-bold text-ink text-right">{p.nama}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}