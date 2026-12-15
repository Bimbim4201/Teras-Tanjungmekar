import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { produkSchema } from '@/lib/validations';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { error: 'Akses ditolak. Silakan login terlebih dahulu.' },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const body = await request.json();
    const parsed = produkSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Data produk tidak valid.' },
        { status: 400 }
      );
    }

    const updated = await prisma.produkUMKM.update({
      where: { id },
      data: parsed.data,
      include: {
        mitra: {
          select: {
            id: true,
            namaUsaha: true,
          },
        },
      },
    });

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error('PUT /api/produk/[id] error:', error);
    return NextResponse.json(
      { error: 'Gagal memperbarui data produk UMKM.' },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { error: 'Akses ditolak. Silakan login terlebih dahulu.' },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    await prisma.produkUMKM.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/produk/[id] error:', error);
    return NextResponse.json(
      { error: 'Gagal menghapus data produk UMKM.' },
      { status: 500 }
    );
  }
}