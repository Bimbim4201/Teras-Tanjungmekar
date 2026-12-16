import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { perangkatDesaSchema } from '@/lib/validations';

export async function GET() {
  try {
    const list = await prisma.perangkatDesa.findMany({
      orderBy: [{ urutan: 'asc' }, { createdAt: 'asc' }],
    });
    return NextResponse.json({ data: list });
  } catch (error) {
    console.error('GET /api/perangkat-desa error:', error);
    return NextResponse.json(
      { error: 'Gagal memuat data perangkat desa.' },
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
    const parsed = perangkatDesaSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Data tidak valid.' },
        { status: 400 }
      );
    }

    const created = await prisma.perangkatDesa.create({
      data: parsed.data,
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    console.error('POST /api/perangkat-desa error:', error);
    return NextResponse.json(
      { error: 'Gagal menambahkan data perangkat desa.' },
      { status: 500 }
    );
  }
}