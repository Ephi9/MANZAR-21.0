import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/admin-auth';
import { prisma } from '@/lib/db';
import { reviewParticipantVerification } from '@/features/verification/service';
import { ParticipantCategory } from '@prisma/client';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const session = await verifyAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: Admin privileges required.' }, { status: 401 });
  }

  const statusFilter = request.nextUrl.searchParams.get('status');
  const categoryFilter = request.nextUrl.searchParams.get('category');

  const users = await prisma.user.findMany({
    where: {
      ...(statusFilter && statusFilter !== 'ALL'
        ? { verificationStatus: statusFilter as any }
        : {
            OR: [
              { collegeIdProofUrl: { not: null } },
              { alumniGraduationYear: { not: null } },
              { participantCategory: { in: [ParticipantCategory.OTHER_COLLEGE, ParticipantCategory.ICT_ALUMNI] } },
            ],
          }),
      ...(categoryFilter && categoryFilter !== 'ALL'
        ? { participantCategory: categoryFilter as ParticipantCategory }
        : {}),
    },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      college: true,
      instituteName: true,
      attendeeType: true,
      participantCategory: true,
      verificationStatus: true,
      collegeIdProofUrl: true,
      collegeIdProofName: true,
      collegeIdProofMime: true,
      collegeIdUploadedAt: true,
      alumniGraduationYear: true,
      alumniDepartment: true,
      alumniDegree: true,
      alumniRollOrRef: true,
      alumniProofUrl: true,
      alumniProofName: true,
      alumniProofMime: true,
      alumniVerifiedAt: true,
      verifiedAt: true,
      verificationNotes: true,
      createdAt: true,
      _count: { select: { registrations: true } },
    },
    orderBy: [{ createdAt: 'desc' }],
  });

  return NextResponse.json({ verifications: users });
}

export async function PATCH(request: NextRequest) {
  const session = await verifyAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: Admin privileges required.' }, { status: 401 });
  }

  try {
    const input = z.strictObject({ userId: z.string().uuid(), decision: z.enum(['VERIFIED', 'REJECTED']), notes: z.string().trim().max(500).optional() }).safeParse(await request.json());
    if (!input.success) {
      return NextResponse.json(
        { error: 'userId and decision (VERIFIED | REJECTED) are required.' },
        { status: 400 }
      );
    }
    const { userId, decision, notes } = input.data;

    const updated = await reviewParticipantVerification({
      targetUserId: userId,
      reviewerId: session.userId,
      decision,
      notes,
    });

    return NextResponse.json({ success: true, verification: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update verification.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
