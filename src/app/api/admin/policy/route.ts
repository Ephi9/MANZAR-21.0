import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/admin-auth';
import {
  DEFAULT_REGISTRATION_POLICY,
  getRegistrationPolicy,
  REGISTRATION_POLICY_CONTENT_KEY,
  RegistrationAccessPolicy,
} from '@/features/registration/policy';
import { prisma } from '@/lib/db';
import { z } from 'zod';

const policyUpdate = z.strictObject({
  allowIctStudents: z.boolean().optional(),
  allowOtherCollegeStudents: z.boolean().optional(),
  allowIctAlumni: z.boolean().optional(),
  externalRegistrationOverrideOpen: z.boolean().nullable().optional(),
  requireCollegeIdForOtherCollege: z.boolean().optional(),
  requireAlumniVerificationForIctAlumni: z.boolean().optional(),
  competitionSlugs: z.array(z.enum(DEFAULT_REGISTRATION_POLICY.competitionSlugs)).optional(),
});

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const session = await verifyAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const policy = await getRegistrationPolicy();
  return NextResponse.json({ policy });
}

export async function PUT(request: NextRequest) {
  const session = await verifyAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: Admin required.' }, { status: 401 });
  }

  try {
    const body = policyUpdate.parse(await request.json());
    const current = await getRegistrationPolicy();

    const updated: RegistrationAccessPolicy = {
      ...DEFAULT_REGISTRATION_POLICY,
      ...current,
      ...body,
      allowNonIctAlumni: false, // Hard invariant: alumni from other institutions are strictly disallowed
    };

    await prisma.siteContent.upsert({
      where: { key: REGISTRATION_POLICY_CONTENT_KEY },
      create: {
        key: REGISTRATION_POLICY_CONTENT_KEY,
        value: updated as unknown as object,
        updatedBy: session.userId,
      },
      update: {
        value: updated as unknown as object,
        updatedBy: session.userId,
      },
    });

    await prisma.auditLog.create({
      data: {
        entity: 'SiteContent',
        entityId: REGISTRATION_POLICY_CONTENT_KEY,
        action: 'UPDATE_REGISTRATION_POLICY',
        oldValues: current as unknown as object,
        newValues: updated as unknown as object,
        performedBy: session.userId,
      },
    });

    return NextResponse.json({ success: true, policy: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update registration policy.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
