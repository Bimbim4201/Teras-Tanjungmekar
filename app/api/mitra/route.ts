import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { generateSlug, mitraSchema } from '@/lib/validations';

export async function GET() {
  try {
    const mitraList = await prisma.mitraUMKM.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ data: mitraList });
  } catch (error) {
    console.error('GET /api/mitra error:', error);
    return NextResponse.json(
      { error: 'Gagal mengambil data mitra UMKM.' },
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
    const parsed = mitraSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Data mitra tidak valid.' },
        { status: 400 }
      );
    }

    const created = await prisma.mitraUMKM.create({
      data: {
        ...parsed.data,
        slug: generateSlug(parsed.data.namaUsaha),
      },
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    console.error('POST /api/mitra error:', error);
    return NextResponse.json(
      { error: 'Gagal menambahkan mitra UMKM baru.' },
      { status: 500 }
    );
  }
}