import { prisma } from '@/lib/db';
import { getStorageProvider } from '@/lib/storage';
import { ParticipantCategory, VerificationStatus } from '@prisma/client';
import {
  DEFAULT_REGISTRATION_POLICY,
  RegistrationAccessPolicy,
  isIctInstitutionClaim,
} from '@/features/registration/policy';

export const ALLOWED_ID_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

export const MAX_VERIFICATION_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.byteLength < 4) return false;

  if (mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (mimeType === 'application/pdf') {
    return buffer.subarray(0, 4).toString('ascii') === '%PDF';
  }
  return false;
}

export async function storeVerificationDocument(params: {
  buffer: Buffer;
  fileName: string;
  mimeType: string;
}) {
  const mimeType = params.mimeType.trim().toLowerCase();
  if (!ALLOWED_ID_MIME_TYPES.has(mimeType)) {
    throw new Error(
      'Unsupported document format. Please upload a valid JPEG, PNG, WEBP, or PDF file.'
    );
  }

  if (params.buffer.byteLength === 0) {
    throw new Error('Uploaded file is empty.');
  }
  if (params.buffer.byteLength > MAX_VERIFICATION_FILE_BYTES) {
    throw new Error('Uploaded document exceeds the 5 MB size limit.');
  }

  if (!validateMagicBytes(params.buffer, mimeType)) {
    throw new Error(
      'Document file signature does not match its declared format (JPEG, PNG, WEBP, or PDF).'
    );
  }

  const provider = getStorageProvider();
  const safeName = (params.fileName || 'verification-proof')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .slice(0, 80);

  return provider.upload(params.buffer, safeName, mimeType);
}

export async function submitCollegeIdProof(params: {
  userId: string;
  buffer: Buffer;
  fileName: string;
  mimeType: string;
  instituteName?: string;
}) {
  const stored = await storeVerificationDocument({
    buffer: params.buffer,
    fileName: params.fileName,
    mimeType: params.mimeType,
  });

  const cleanInst = params.instituteName?.trim();
  const updated = await prisma.user.update({
    where: { id: params.userId },
    data: {
      participantCategory: ParticipantCategory.OTHER_COLLEGE,
      attendeeType: 'other_college',
      ...(cleanInst ? { instituteName: cleanInst, college: cleanInst } : {}),
      collegeIdProofUrl: stored.url,
      collegeIdProofName: params.fileName.slice(0, 120),
      collegeIdProofMime: stored.mimeType,
      collegeIdUploadedAt: new Date(),
      verificationStatus: VerificationStatus.PENDING_VERIFICATION,
      verificationNotes: null,
    },
    select: {
      id: true,
      verificationStatus: true,
      collegeIdProofName: true,
      collegeIdProofMime: true,
      collegeIdUploadedAt: true,
      instituteName: true,
    },
  });

  await prisma.registration.updateMany({
    where: {
      userId: params.userId,
      participantCategory: ParticipantCategory.OTHER_COLLEGE,
    },
    data: {
      verificationStatus: VerificationStatus.PENDING_VERIFICATION,
      collegeIdProofSnapshot: stored.url,
    },
  });

  await prisma.auditLog.create({
    data: {
      entity: 'User',
      entityId: params.userId,
      action: 'COLLEGE_ID_UPLOADED',
      newValues: {
        fileName: updated.collegeIdProofName,
        mimeType: updated.collegeIdProofMime,
        verificationStatus: updated.verificationStatus,
      },
      performedBy: params.userId,
    },
  });

  return updated;
}

export async function submitIctAlumniVerification(params: {
  userId: string;
  graduationYear: number;
  department: string;
  degree?: string;
  rollOrRef?: string;
  declaredInstitution?: string;
  file?: {
    buffer: Buffer;
    fileName: string;
    mimeType: string;
  };
}) {
  if (params.declaredInstitution && !isIctInstitutionClaim(params.declaredInstitution)) {
    throw new Error(
      'Only alumni of the Institute of Chemical Technology (ICT), Mumbai are eligible. Alumni of other institutions cannot register.'
    );
  }

  const year = Number(params.graduationYear);
  const currentYear = new Date().getFullYear();
  if (!Number.isInteger(year) || year < 1933 || year > currentYear) {
    throw new Error(
      `Please enter a valid ICT Mumbai graduation year between 1933 and ${currentYear}.`
    );
  }

  const cleanDept = params.department.trim();
  const cleanDegree = params.degree?.trim() || null;
  const cleanRef = params.rollOrRef?.trim() || null;

  if (cleanDept.length < 2) {
    throw new Error('Please enter your ICT Mumbai department or course.');
  }

  if (!cleanRef && !params.file) {
    throw new Error(
      'Please provide either your ICT registration/roll number or upload an ICT alumni proof document (degree/transcript/alumni card).'
    );
  }

  let storedFile: Awaited<ReturnType<typeof storeVerificationDocument>> | null = null;
  if (params.file) {
    storedFile = await storeVerificationDocument(params.file);
  }

  const updated = await prisma.user.update({
    where: { id: params.userId },
    data: {
      participantCategory: ParticipantCategory.ICT_ALUMNI,
      attendeeType: 'alumni',
      college: 'Institute of Chemical Technology, Mumbai (Alumni)',
      instituteName: null,
      alumniGraduationYear: year,
      alumniDepartment: cleanDept,
      alumniDegree: cleanDegree,
      alumniRollOrRef: cleanRef,
      ...(storedFile
        ? {
            alumniProofUrl: storedFile.url,
            alumniProofName: params.file!.fileName.slice(0, 120),
            alumniProofMime: storedFile.mimeType,
          }
        : {}),
      verificationStatus: VerificationStatus.PENDING_VERIFICATION,
      verificationNotes: null,
    },
    select: {
      id: true,
      verificationStatus: true,
      alumniGraduationYear: true,
      alumniDepartment: true,
      alumniDegree: true,
      alumniRollOrRef: true,
      alumniProofName: true,
    },
  });

  await prisma.auditLog.create({
    data: {
      entity: 'User',
      entityId: params.userId,
      action: 'ICT_ALUMNI_VERIFICATION_SUBMITTED',
      newValues: {
        graduationYear: year,
        department: cleanDept,
        hasProofDocument: Boolean(storedFile),
        verificationStatus: updated.verificationStatus,
      },
      performedBy: params.userId,
    },
  });

  return updated;
}

export async function reviewParticipantVerification(params: {
  targetUserId: string;
  reviewerId: string;
  decision: 'VERIFIED' | 'REJECTED';
  notes?: string;
}) {
  const existing = await prisma.user.findUnique({
    where: { id: params.targetUserId },
    select: {
      id: true,
      verificationStatus: true,
      participantCategory: true,
      attendeeType: true,
    },
  });
  if (!existing) {
    throw new Error('Participant not found.');
  }

  const newStatus =
    params.decision === 'VERIFIED'
      ? VerificationStatus.VERIFIED
      : VerificationStatus.REJECTED;
  const now = new Date();
  const isAlumni =
    existing.participantCategory === ParticipantCategory.ICT_ALUMNI ||
    existing.attendeeType === 'alumni';

  const updated = await prisma.user.update({
    where: { id: params.targetUserId },
    data: {
      verificationStatus: newStatus,
      verifiedAt: now,
      verifiedById: params.reviewerId,
      verificationNotes: params.notes?.trim() || null,
      ...(isAlumni && params.decision === 'VERIFIED' ? { alumniVerifiedAt: now } : {}),
    },
    select: {
      id: true,
      name: true,
      email: true,
      verificationStatus: true,
      verifiedAt: true,
      verificationNotes: true,
    },
  });

  await prisma.registration.updateMany({
    where: { userId: params.targetUserId },
    data: { verificationStatus: newStatus },
  });

  await prisma.auditLog.create({
    data: {
      entity: 'User',
      entityId: params.targetUserId,
      action: `VERIFICATION_${params.decision}`,
      oldValues: { verificationStatus: existing.verificationStatus },
      newValues: { verificationStatus: newStatus, notes: params.notes?.trim() || null },
      performedBy: params.reviewerId,
    },
  });

  return updated;
}

export function checkSubmissionVerificationReadiness(params: {
  category: ParticipantCategory;
  user: {
    collegeIdProofUrl: string | null;
    verificationStatus: VerificationStatus;
    alumniGraduationYear: number | null;
    alumniDepartment: string | null;
    alumniRollOrRef: string | null;
    alumniProofUrl: string | null;
  };
  policy?: RegistrationAccessPolicy;
}): {
  ready: boolean;
  initialRegistrationStatus: VerificationStatus;
  error?: string;
} {
  const policy = params.policy || DEFAULT_REGISTRATION_POLICY;

  if (params.category === ParticipantCategory.ICT_STUDENT) {
    return {
      ready: true,
      initialRegistrationStatus: VerificationStatus.NOT_REQUIRED,
    };
  }

  if (params.category === ParticipantCategory.OTHER_COLLEGE) {
    if (params.user.verificationStatus === VerificationStatus.REJECTED) {
      return {
        ready: false,
        initialRegistrationStatus: VerificationStatus.REJECTED,
        error:
          'Your previous College ID proof was rejected. Please upload a clear, valid college ID card before submitting.',
      };
    }

    if (policy.requireCollegeIdForOtherCollege && !params.user.collegeIdProofUrl) {
      return {
        ready: false,
        initialRegistrationStatus: VerificationStatus.PENDING_VERIFICATION,
        error:
          'College ID card upload is mandatory for students from other colleges before submitting registration.',
      };
    }

    return {
      ready: true,
      initialRegistrationStatus:
        params.user.verificationStatus === VerificationStatus.VERIFIED
          ? VerificationStatus.VERIFIED
          : VerificationStatus.PENDING_VERIFICATION,
    };
  }

  // ICT_ALUMNI
  if (params.user.verificationStatus === VerificationStatus.REJECTED) {
    return {
      ready: false,
      initialRegistrationStatus: VerificationStatus.REJECTED,
      error:
        'Your previous ICT Mumbai alumni verification was rejected. Please submit updated ICT alumni details/proof before registering.',
    };
  }

  if (policy.requireAlumniVerificationForIctAlumni) {
    const hasAlumniDetails =
      Boolean(params.user.alumniGraduationYear) &&
      Boolean(params.user.alumniDepartment) &&
      (Boolean(params.user.alumniRollOrRef) || Boolean(params.user.alumniProofUrl));

    if (!hasAlumniDetails) {
      return {
        ready: false,
        initialRegistrationStatus: VerificationStatus.PENDING_VERIFICATION,
        error:
          'ICT Mumbai alumni verification (graduation year, department, and ICT roll/reference or proof document) is mandatory before registering.',
      };
    }
  }

  return {
    ready: true,
    initialRegistrationStatus:
      params.user.verificationStatus === VerificationStatus.VERIFIED
        ? VerificationStatus.VERIFIED
        : VerificationStatus.PENDING_VERIFICATION,
  };
}
