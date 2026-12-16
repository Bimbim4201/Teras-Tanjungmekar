import { z } from 'zod';

const optionalString = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((val) => (!val || val === '' ? null : val));

function normalizeWhatsapp(val: string | null): string | null {
  if (!val) return null;
  const digits = val.replace(/\D/g, '');
  if (!digits) return null;
  if (digits.startsWith('0')) {
    return '62' + digits.slice(1);
  }
  return digits;
}

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Username wajib diisi'),
  password: z.string().min(1, 'Password wajib diisi'),
});

export const mitraSchema = z.object({
  namaUsaha: z.string().trim().min(2, 'Nama usaha minimal 2 karakter'),
  namaPemilik: optionalString,
  noWhatsapp: optionalString.transform(normalizeWhatsapp),
  lamaBerdiri: optionalString,
  statusQris: z
    .enum(['TERSEDIA', 'BELUM_ADA', 'DALAM_PENDATAAN'])
    .default('DALAM_PENDATAAN'),
  catatan: z.string().trim().min(3, 'Deskripsi atau catatan usaha wajib diisi'),
  fotoUsaha: optionalString,
  kategori: z.string().trim().min(2, 'Kategori usaha wajib diisi'),
  statusData: z
    .enum(['LENGKAP', 'SEBAGIAN', 'PERLU_PENDATAAN'])
    .default('LENGKAP'),
  tenagaKerja: optionalString,
  metodePembayaran: optionalString,
});

export const produkSchema = z.object({
  namaProduk: z.string().trim().min(2, 'Nama produk minimal 2 karakter'),
  harga: z
    .number()
    .int()
    .nonnegative('Harga tidak boleh negatif')
    .nullable()
    .optional()
    .transform((val) => (val === undefined ? null : val)),
  keteranganHarga: optionalString,
  deskripsi: z.string().trim().min(3, 'Deskripsi produk wajib diisi'),
  fotoProduk: optionalString,
  emoji: optionalString,
  kategori: z.string().trim().min(2, 'Kategori produk wajib diisi'),
  mitraId: z.string().trim().min(1, 'Mitra UMKM wajib dipilih'),
});

export const perangkatDesaSchema = z.object({
  jabatan: z.string().trim().min(2, 'Jabatan wajib diisi'),
  nama: z.string().trim().min(2, 'Nama pejabat wajib diisi'),
  urutan: z.coerce.number().int().min(1).default(1),
});

export function generateSlug(text: string): string {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  const suffix = Math.random().toString(36).substring(2, 6);
  return `${base || 'item'}-${suffix}`;
}