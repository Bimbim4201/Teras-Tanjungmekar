/**
 * Seed Teras Tanjungmekar
 * Sumber: (1) data lama dari teras_tanjungmekar.zip (script.js: DEFAULT_UMKM & DEFAULT_PRODUCTS)
 *         (2) 3 mitra UMKM baru dari tim KKN.
 * Aman dijalankan berulang (upsert berdasarkan slug / username).
 */
import "dotenv/config";
import { PrismaClient, StatusData, StatusQris } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

/** "+62 857-5910-3323" / "081977094893" -> "6285759103323" / "6281977094893" */
function waNumber(input?: string | null): string | null {
  if (!input) return null;
  const digits = input.replace(/\D/g, "");
  if (digits.length < 6) return null;
  if (digits.startsWith("62")) return digits;
  if (digits.startsWith("0")) return "62" + digits.slice(1);
  return "62" + digits;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");

type MitraSeed = {
  slug: string;
  namaUsaha: string;
  namaPemilik?: string;
  noWhatsapp?: string;
  lamaBerdiri?: string;
  statusQris: StatusQris;
  catatan: string;
  kategori: string;
  statusData: StatusData;
  tenagaKerja?: string;
  metodePembayaran?: string;
};

type ProdukSeed = {
  mitraSlug: string;
  namaProduk: string;
  harga?: number;
  keteranganHarga?: string;
  deskripsi: string;
  kategori: string;
  emoji?: string;
};

/* ------------------------------------------------------------------ */
/* A. DATA LAMA (9 mitra) — dari DEFAULT_UMKM                          */
/* ------------------------------------------------------------------ */
const mitraLama: MitraSeed[] = [
  {
    slug: "makaroni-al-29",
    namaUsaha: "Makaroni AL-29",
    namaPemilik: "Pak Dadang",
    noWhatsapp: "628122461983",
    lamaBerdiri: "Tahun 2018",
    statusQris: StatusQris.TERSEDIA,
    catatan:
      "Produksi makaroni bantet varian Original Pedas & Ekstra Pedas (kemasan 25g Rp2.000 & besar Rp25.000). Pemasaran menjangkau Bandung, Garut, Kuningan, dan Majalengka.",
    kategori: "Makanan & Camilan",
    statusData: StatusData.LENGKAP,
    tenagaKerja: "10–15 Orang",
    metodePembayaran: "Tunai, Transfer, & QRIS (terbatas)",
  },
  {
    slug: "gifar-sport",
    namaUsaha: "Gifar Sport / Gilang Farhan Jersey",
    namaPemilik: "Gilang Farhan",
    noWhatsapp: "6283819512997",
    lamaBerdiri: "2024 (Toko Offline 2026)",
    statusQris: StatusQris.DALAM_PENDATAAN,
    catatan:
      "Melayani pemesanan custom jersey dan T-shirt tanpa minimal order. Pemasaran aktif secara online di wilayah Tasikmalaya dan Ciamis. Instagram: @gifarsport.tsm",
    kategori: "Fashion & Konveksi",
    statusData: StatusData.LENGKAP,
    tenagaKerja: "Perantara Produksi Bandung",
    metodePembayaran: "Pemesanan Online (IG: @gifarsport.tsm)",
  },
  {
    slug: "warung-ceu-yayah",
    namaUsaha: "Warung Ceu Yayah",
    namaPemilik: "Ceu Yayah",
    lamaBerdiri: "Belum tercatat",
    statusQris: StatusQris.BELUM_ADA,
    catatan:
      "Warung kelontong kebutuhan warga. Menjadi prioritas pendampingan digitalisasi pemasaran oleh tim KKN 56 Desa Tanjungmekar.",
    kategori: "Warung & Sembako",
    statusData: StatusData.PERLU_PENDATAAN,
    tenagaKerja: "Usaha Keluarga",
    metodePembayaran: "Tunai (Target Pendampingan Digitalisasi)",
  },
  {
    slug: "umkm-sukamanah",
    namaUsaha: "UMKM Sukamanah",
    namaPemilik: "Warga Sukamanah",
    lamaBerdiri: "Belum tercatat",
    statusQris: StatusQris.DALAM_PENDATAAN,
    catatan:
      "Memproduksi keripik kaca (kripca), kue basah, dan bolu. Sedang dalam tahap pendataan lanjutan untuk penentuan produk unggulan dan katalog harga.",
    kategori: "Makanan & Camilan",
    statusData: StatusData.PERLU_PENDATAAN,
    tenagaKerja: "Home Industri",
    metodePembayaran: "Dalam Pendataan Lanjutan",
  },
  {
    slug: "tempe-tahu-pawon-biung",
    namaUsaha: "Tempe Tahu Pawon Biung",
    namaPemilik: "Rahmat",
    noWhatsapp: "6289669021048",
    lamaBerdiri: "±2 Tahun",
    statusQris: StatusQris.TERSEDIA,
    catatan:
      "Produksi tempe (Rp4.500/papan) dan tahu. Pemasaran di Ciawi serta menjadi pemasok dapur MBG di Pananjung, Sukaratu, dan Pagerageung.",
    kategori: "Produksi Pangan",
    statusData: StatusData.SEBAGIAN,
    tenagaKerja: "5 Orang (3 Tempe, 2 Tahu)",
    metodePembayaran: "Tunai; Transfer & QRIS untuk Dapur MBG",
  },
  {
    slug: "ager-d3r",
    namaUsaha: "Ager D3R",
    namaPemilik: "Pak Hendra",
    noWhatsapp: "6282316939065",
    lamaBerdiri: "±14–15 Tahun",
    statusQris: StatusQris.DALAM_PENDATAAN,
    catatan:
      "Usaha makanan ager dengan beragam pilihan warna menarik yang telah berjalan ±14–15 tahun dengan distribusi lintas wilayah.",
    kategori: "Makanan & Camilan",
    statusData: StatusData.SEBAGIAN,
    tenagaKerja: "Home Industri",
    metodePembayaran: "Dalam Pendataan",
  },
  {
    slug: "toko-nita",
    namaUsaha: "Toko Nita",
    namaPemilik: "Ibu Nita",
    lamaBerdiri: "Belum tercatat",
    statusQris: StatusQris.DALAM_PENDATAAN,
    catatan:
      "Usaha perdagangan kebutuhan rumah tangga dengan produk utama aneka keperluan kebersihan warga.",
    kategori: "Kebutuhan & Perlengkapan",
    statusData: StatusData.PERLU_PENDATAAN,
    tenagaKerja: "Usaha Mandiri",
    metodePembayaran: "Dalam Pendataan Lanjutan",
  },
  {
    slug: "toko-al-barokah",
    namaUsaha: "Toko Al-Barokah",
    namaPemilik: "Wafi",
    noWhatsapp: "6289691600906",
    lamaBerdiri: "Belum tercatat",
    statusQris: StatusQris.TERSEDIA,
    catatan:
      "Toko perdagangan yang menyediakan berbagai perlengkapan sekolah lengkap dan telah mendukung pembayaran non-tunai QRIS.",
    kategori: "Kebutuhan & Perlengkapan",
    statusData: StatusData.PERLU_PENDATAAN,
    tenagaKerja: "Usaha Mandiri",
    metodePembayaran: "Sudah Menyediakan QRIS",
  },
  {
    slug: "tasqira-amira-kazra",
    namaUsaha: "Tasqira / Amira / Kazra",
    namaPemilik: "Tasa",
    noWhatsapp: "6289666997555",
    lamaBerdiri: "Tahun 2007",
    statusQris: StatusQris.TERSEDIA,
    catatan:
      "Unit usaha multi-bidang sejak 2007 meliputi toko sembako, konveksi pembuatan seragam (berdasarkan pesanan), dan layanan rental mobil.",
    kategori: "Warung & Sembako",
    statusData: StatusData.LENGKAP,
    tenagaKerja: "48 Orang (18 Dalam, 30 Luar)",
    metodePembayaran: "Sudah Menyediakan QRIS & Online",
  },
];

/* ------------------------------------------------------------------ */
/* B. DATA LAMA (8 produk) — dari DEFAULT_PRODUCTS                      */
/* ------------------------------------------------------------------ */
const produkLama: ProdukSeed[] = [
  {
    mitraSlug: "makaroni-al-29",
    namaProduk: "Makaroni Bantet (Original & Ekstra Pedas)",
    harga: 2000,
    keteranganHarga: "Rp 2.000 – Rp 25.000 (kemasan 25g Rp2.000 / besar Rp25.000)",
    deskripsi:
      "Makaroni bantet gurih renyah khas Desa Tanjungmekar sejak 2018. Tersedia varian Original Pedas dan Ekstra Pedas.",
    kategori: "Makanan & Camilan",
    emoji: "🌶️",
  },
  {
    mitraSlug: "gifar-sport",
    namaProduk: "Custom Jersey & T-Shirt (Tanpa Minimal Order)",
    keteranganHarga: "Hubungi Penjual",
    deskripsi:
      "Pemesanan jersey olahraga & T-shirt custom tanpa minimal order. Melayani pengiriman sekitar Tasikmalaya & Ciamis. IG: @gifarsport.tsm",
    kategori: "Fashion & Konveksi",
    emoji: "👕",
  },
  {
    mitraSlug: "tempe-tahu-pawon-biung",
    namaProduk: "Tempe Papan Produksi Harian",
    harga: 4500,
    keteranganHarga: "Rp 4.500 / papan • Pemasok Dapur MBG",
    deskripsi:
      "Tempe kedelai segar produksi rumahan Desa Tanjungmekar. Dipercaya memasok dapur MBG Pananjung, Sukaratu, & Pagerageung.",
    kategori: "Pangan Segar",
    emoji: "🫘",
  },
  {
    mitraSlug: "tempe-tahu-pawon-biung",
    namaProduk: "Tahu Segar Pawon Biung",
    keteranganHarga: "Hubungi Penjual • Produksi segar harian",
    deskripsi:
      "Tahu putih segar olahan harian dengan tenaga kerja lokal Desa Tanjungmekar. Melayani eceran & pasokan dapur.",
    kategori: "Pangan Segar",
    emoji: "🍲",
  },
  {
    mitraSlug: "ager-d3r",
    namaProduk: "Ager Aneka Warna D3R",
    keteranganHarga: "Hubungi Penjual • Usaha ±14–15 Tahun",
    deskripsi:
      "Produk ager aneka pilihan warna menarik untuk bahan minuman, es campur, dan hidangan penutup.",
    kategori: "Makanan & Camilan",
    emoji: "🍮",
  },
  {
    mitraSlug: "umkm-sukamanah",
    namaProduk: "Keripik Kaca (Kripca), Kue Basah & Bolu",
    keteranganHarga: "Dalam Pendataan",
    deskripsi:
      "Aneka camilan keripik kaca (kripca), kue basah tradisional, dan bolu rumahan warga Dusun Sukamanah.",
    kategori: "Makanan & Camilan",
    emoji: "🍘",
  },
  {
    mitraSlug: "toko-al-barokah",
    namaProduk: "Paket Perlengkapan Sekolah Lengkap",
    keteranganHarga: "Hubungi Penjual • Alat Tulis & Sekolah",
    deskripsi:
      "Menyediakan berbagai kebutuhan dan perlengkapan sekolah siswa di Desa Tanjungmekar dengan pembayaran praktis.",
    kategori: "Kebutuhan & Perlengkapan",
    emoji: "🎒",
  },
  {
    mitraSlug: "tasqira-amira-kazra",
    namaProduk: "Paket Sembako, Konveksi Seragam & Rental Mobil",
    keteranganHarga: "Hubungi Penjual • Berdiri sejak 2007",
    deskripsi:
      "Layanan terpadu kebutuhan sembako harian, konveksi pembuatan seragam (pesanan), serta jasa rental mobil.",
    kategori: "Kebutuhan & Perlengkapan",
    emoji: "🏪",
  },
];

/* ------------------------------------------------------------------ */
/* C. MITRA BARU (3)                                                    */
/* ------------------------------------------------------------------ */
const mitraBaru: MitraSeed[] = [
  {
    slug: "aziz-melon",
    namaUsaha: "Aziz Melon",
    noWhatsapp: waNumber("+62 857-5910-3323") ?? undefined,
    lamaBerdiri: "2 tahun berjalan",
    statusQris: StatusQris.DALAM_PENDATAAN,
    catatan:
      "Usaha buah melon. Data lanjutan (pemilik, varian, harga, dan status QRIS) masih dalam pendataan.",
    kategori: "Pangan Segar",
    statusData: StatusData.SEBAGIAN,
  },
  {
    slug: "berkah-mandiri-motor",
    namaUsaha: "Berkah Mandiri Motor",
    namaPemilik: "Yana Suryana",
    noWhatsapp: waNumber("081977094893") ?? undefined,
    lamaBerdiri: "5 tahun dibuka",
    statusQris: StatusQris.TERSEDIA,
    catatan:
      "Usaha di bidang motor milik Yana Suryana. Sudah tersedia QRIS. Rincian layanan/produk masih dalam pendataan.",
    kategori: "Jasa & Lainnya",
    statusData: StatusData.SEBAGIAN,
    metodePembayaran: "QRIS tersedia",
  },
  {
    slug: "rengginang-ibu-wangsih",
    namaUsaha: "Rengginang (Ibu Wangsih)",
    namaPemilik: "Ibu Wangsih",
    noWhatsapp: waNumber("083873438550") ?? undefined,
    lamaBerdiri: "8 tahun",
    statusQris: StatusQris.DALAM_PENDATAAN,
    catatan:
      "Dititipkan di warung-warung sekitar dan melayani pesanan via WhatsApp. Pesanan luar daerah (Purwakarta, Bandung) dikirim lewat titipan warga Tanjungmekar yang bepergian ke sana. Tidak dijual lewat TikTok Shop/Shopee karena potongan mahal dan tekstur mudah hancur/bubuk.",
    kategori: "Makanan & Camilan",
    statusData: StatusData.SEBAGIAN,
    metodePembayaran: "Titip warung & pesanan via WhatsApp",
  },
];

/* ------------------------------------------------------------------ */
async function main() {
  // Admin awal (password dari env, tidak di-hardcode)
  const username = (process.env.ADMIN_USERNAME ?? "admin_desa").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 8 || password.startsWith("ganti-")) {
    throw new Error(
      "Set ADMIN_PASSWORD (min. 8 karakter, bukan nilai contoh) di .env sebelum seed.",
    );
  }
  await prisma.admin.upsert({
    where: { username },
    update: {},
    create: {
      username,
      name: process.env.ADMIN_NAME ?? "Perangkat Desa Tanjungmekar",
      passwordHash: await bcrypt.hash(password, 12),
    },
  });

  // Mitra (lama + baru)
  const semuaMitra = [...mitraLama, ...mitraBaru];
  const idBySlug = new Map<string, string>();
  for (const m of semuaMitra) {
    const data = {
      namaUsaha: m.namaUsaha,
      namaPemilik: m.namaPemilik ?? null,
      noWhatsapp: m.noWhatsapp ?? null,
      lamaBerdiri: m.lamaBerdiri ?? null,
      statusQris: m.statusQris,
      catatan: m.catatan,
      kategori: m.kategori,
      statusData: m.statusData,
      tenagaKerja: m.tenagaKerja ?? null,
      metodePembayaran: m.metodePembayaran ?? null,
    };
    const row = await prisma.mitraUMKM.upsert({
      where: { slug: m.slug },
      update: data,
      create: { slug: m.slug, ...data },
    });
    idBySlug.set(m.slug, row.id);
  }

  // Produk
  for (const p of produkLama) {
    const mitraId = idBySlug.get(p.mitraSlug);
    if (!mitraId) throw new Error(`Mitra tidak ditemukan: ${p.mitraSlug}`);
    const slug = slugify(p.namaProduk);
    const data = {
      namaProduk: p.namaProduk,
      harga: p.harga ?? null,
      keteranganHarga: p.keteranganHarga ?? null,
      deskripsi: p.deskripsi,
      kategori: p.kategori,
      emoji: p.emoji ?? null,
      mitraId,
    };
    await prisma.produkUMKM.upsert({
      where: { slug },
      update: data,
      create: { slug, ...data },
    });
  }

  console.log(
    `Seed selesai: 1 admin, ${semuaMitra.length} mitra (${mitraLama.length} lama + ${mitraBaru.length} baru), ${produkLama.length} produk.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
