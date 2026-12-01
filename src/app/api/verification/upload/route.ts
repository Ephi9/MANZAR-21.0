import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/features/auth/dal';
import { prisma } from '@/lib/db';
import { storeVerificationDocument, MAX_VERIFICATION_FILE_BYTES } from '@/infrastructure/storage/documents';
import {
  submitCollegeIdProof,
  submitIctAlumniVerification,
} from '@/features/verification/service';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await verifySession();
  if (!session.isAuth || !session.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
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
      collegeIdProofName: true,
      collegeIdProofMime: true,
      collegeIdUploadedAt: true,
      alumniGraduationYear: true,
      alumniDepartment: true,
      alumniDegree: true,
      alumniRollOrRef: true,
      alumniProofName: true,
      alumniVerifiedAt: true,
      verifiedAt: true,
      verificationNotes: true,
    },
  });

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  return NextResponse.json({
    verification: {
      ...user,
      hasCollegeIdProof: Boolean(user.collegeIdProofName || user.collegeIdUploadedAt),
      hasAlumniProof: Boolean(user.alumniProofName || user.alumniRollOrRef),
    },
  });
}

export async function POST(request: NextRequest) {
  const session = await verifySession();
  if (!session.isAuth || !session.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const contentType = request.headers.get('content-type') || '';

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const mode = String(formData.get('mode') || 'college_id').trim();
      const fileEntry = formData.get('file');

      if (mode === 'event_id') {
        if (!(fileEntry instanceof File) || !fileEntry.size || fileEntry.size > MAX_VERIFICATION_FILE_BYTES) {
          return NextResponse.json({ error: 'Choose an ID document up to 5 MB.' }, { status: 400 });
        }
        const stored = await storeVerificationDocument({ buffer: Buffer.from(await fileEntry.arrayBuffer()), fileName: fileEntry.name, mimeType: fileEntry.type });
        const proof = await prisma.auditLog.create({ data: {
          entity: 'RegistrationProof', entityId: session.userId, action: 'ID_UPLOADED', performedBy: session.userId,
          newValues: { url: stored.url, fileName: fileEntry.name.slice(0, 120) },
        } });
        return NextResponse.json({ proofId: proof.id });
      }

      if (mode === 'ict_alumni') {
        const graduationYear = Number(formData.get('graduationYear') || 0);
        const department = String(formData.get('department') || '');
        const degree = String(formData.get('degree') || '');
        const rollOrRef = String(formData.get('rollOrRef') || '');
        const declaredInstitution = String(formData.get('institution') || '');

        let filePayload:
          | { buffer: Buffer; fileName: string; mimeType: string }
          | undefined;
        if (fileEntry && fileEntry instanceof File && fileEntry.size > 0) {
          const arr = await fileEntry.arrayBuffer();
          filePayload = {
            buffer: Buffer.from(arr),
            fileName: fileEntry.name || 'alumni-proof',
            mimeType: fileEntry.type || 'application/octet-stream',
          };
        }

        const updated = await submitIctAlumniVerification({
          userId: session.userId,
          graduationYear,
          department,
          degree,
          rollOrRef,
          declaredInstitution,
          file: filePayload,
        });

        return NextResponse.json({ success: true, verification: updated });
      }

      // Default: college_id proof upload
      if (!fileEntry || !(fileEntry instanceof File)) {
        return NextResponse.json(
          { error: 'Please select a valid college ID card image (JPEG/PNG/WEBP) or PDF file.' },
          { status: 400 }
        );
      }

      const instituteName = String(formData.get('instituteName') || '');
      const arr = await fileEntry.arrayBuffer();
      const updated = await submitCollegeIdProof({
        userId: session.userId,
        buffer: Buffer.from(arr),
        fileName: fileEntry.name || 'college-id',
        mimeType: fileEntry.type || 'application/octet-stream',
        instituteName,
      });

      return NextResponse.json({ success: true, verification: updated });
    }

    // JSON mode (for ICT alumni metadata submission without binary attachment)
    const body = await request.json();
    if (body?.mode === 'ict_alumni') {
      const updated = await submitIctAlumniVerification({
        userId: session.userId,
        graduationYear: Number(body.graduationYear || 0),
        department: String(body.department || ''),
        degree: body.degree ? String(body.degree) : undefined,
        rollOrRef: body.rollOrRef ? String(body.rollOrRef) : undefined,
        declaredInstitution: body.institution ? String(body.institution) : undefined,
      });

      return NextResponse.json({ success: true, verification: updated });
    }

    return NextResponse.json(
      { error: 'Invalid verification submission request.' },
      { status: 400 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Verification upload failed.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
