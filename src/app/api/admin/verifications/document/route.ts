import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAdminSession } from '@/lib/admin-auth';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
  if (!(await verifyAdminSession(request))) return new Response(null, { status: 401 });
  const params = z.object({ id: z.string().uuid(), kind: z.enum(['college', 'alumni', 'entry']) }).safeParse(Object.fromEntries(request.nextUrl.searchParams));
  if (!params.success) return new Response(null, { status: 400 });
  const { id, kind } = params.data;
  const proof = kind === 'entry'
    ? (await prisma.registration.findUnique({ where: { id, deletedAt: null }, select: { collegeIdProofSnapshot: true } }))?.collegeIdProofSnapshot
    : await prisma.user.findUnique({ where: { id, deletedAt: null }, select: { collegeIdProofUrl: true, alumniProofUrl: true } })
      .then((user) => kind === 'college' ? user?.collegeIdProofUrl : user?.alumniProofUrl);
  const attachment = /^data:(image\/(?:jpeg|png|webp)|application\/pdf);base64,([A-Za-z0-9+/=]+)$/.exec(proof || '');
  if (!attachment) return NextResponse.json({ error: 'No supported stored document found.' }, { status: 404 });
  const [, type, base64] = attachment;
  return new Response(new Uint8Array(Buffer.from(base64, 'base64')), { headers: {
    'Content-Type': type, 'Content-Disposition': type === 'application/pdf' ? 'attachment; filename="proof.pdf"' : 'inline',
    'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff',
  } });
}
