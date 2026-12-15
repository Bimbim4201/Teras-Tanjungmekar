import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { generateSlug, produkSchema } from '@/lib/validations';

export async function GET() {
  try {
    const produkList = await prisma.produkUMKM.findMany({
      include: {
        mitra: {
          select: {
            id: true,
            namaUsaha: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ data: produkList });
  } catch (error) {
    console.error('GET /api/produk error:', error);
    return NextResponse.json(
      { error: 'Gagal mengambil data produk UMKM.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { error: 'Akses ditolak. Silakan login terlebih dahulu.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = produkSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Data produk tidak valid.' },
        { status: 400 }
      );
    }

    const created = await prisma.produkUMKM.create({
      data: {
        ...parsed.data,
        slug: generateSlug(parsed.data.namaProduk),
      },
      include: {
        mitra: {
          select: {
            id: true,
            namaUsaha: true,
          },
        },
      },
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    console.error('POST /api/produk error:', error);
    return NextResponse.json(
      { error: 'Gagal menambahkan produk UMKM baru.' },
      { status: 500 }
    );
  }
}