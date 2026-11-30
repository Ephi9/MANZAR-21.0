import { NextResponse } from 'next/server';
import { verifySession } from '@/features/auth/dal';
import { prisma } from '@/lib/db';
import { OFFICIAL_MANZAR_EVENTS } from '@/features/events/constants';
import {
  getEffectiveNow,
  getRegistrationPolicy,
  isPhase2RegistrationOpen,
  normalizeParticipantCategory,
} from '@/features/registration/policy';
import { getUserConfirmedCompetitionCount } from '@/features/registration/pricing';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await verifySession();
  const policy = await getRegistrationPolicy();
  const phase2 = isPhase2RegistrationOpen(policy, getEffectiveNow());

  const competitions = OFFICIAL_MANZAR_EVENTS.filter((e) =>
    policy.competitionSlugs.includes(e.slug)
  ).map((evt) => ({
    id: evt.id,
    slug: evt.slug,
    title: evt.title,
    category: evt.category?.name || 'Competition',
    registrationFee: Number(evt.registrationFee || 0),
    isTeamEvent: Boolean(evt.isTeamEvent),
    minTeamSize: evt.minTeamSize ?? 1,
    maxTeamSize: evt.maxTeamSize ?? 1,
    participationLabel: evt.participationLabel || (evt.isTeamEvent ? 'Team' : 'Individual'),
    feeLabel: evt.feeLabel || `₹${Number(evt.registrationFee || 0)}`,
    dateLabel: evt.dateLabel || 'Dates TBA',
    coverImage: evt.coverImage || '',
    hasDualTracks: evt.slug === 'dance-competition' || evt.slug === 'street-dance-battle',
    ictBlocked: policy.ictBlockedSlugs.includes(evt.slug),
    ictGroupBlocked: policy.ictBlockedGroupDanceSlugs.includes(evt.slug),
  }));

  if (!session.isAuth || !session.userId) {
    return NextResponse.json({
      authenticated: false,
      policy: {
        phase2Open: phase2.open,
        phase2OpensAt: phase2.opensAt,
        manzarNightBasePrice: policy.manzarNightBasePrice,
        manzarNightFreeForIct: policy.manzarNightFreeForIct,
        manzarNightTiers: policy.manzarNightTiers,
        ictBlockedSlugs: policy.ictBlockedSlugs,
        ictBlockedGroupDanceSlugs: policy.ictBlockedGroupDanceSlugs,
      },
      competitions,
      user: null,
      priorPaidCompetitions: 0,
      ownedCompetitionSlugs: [],
      hasManzarNightPass: false,
    });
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
      collegeIdUploadedAt: true,
      alumniGraduationYear: true,
      alumniDepartment: true,
      alumniDegree: true,
      alumniRollOrRef: true,
      alumniProofName: true,
      verificationNotes: true,
    },
  });

  if (!user) {
    return NextResponse.json({ authenticated: false, competitions, user: null });
  }

  const normalized = user.participantCategory
    ? { valid: true as const, category: user.participantCategory }
    : normalizeParticipantCategory(user.attendeeType || 'ict_student');

  const prior = await getUserConfirmedCompetitionCount(user.id, policy);

  return NextResponse.json({
    authenticated: true,
    policy: {
      phase2Open: phase2.open,
      phase2OpensAt: phase2.opensAt,
      manzarNightBasePrice: policy.manzarNightBasePrice,
      manzarNightFreeForIct: policy.manzarNightFreeForIct,
      manzarNightTiers: policy.manzarNightTiers,
      ictBlockedSlugs: policy.ictBlockedSlugs,
      ictBlockedGroupDanceSlugs: policy.ictBlockedGroupDanceSlugs,
    },
    competitions,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      college: user.college,
      instituteName: user.instituteName || '',
      participantCategory: normalized.valid ? normalized.category : 'ICT_STUDENT',
      verificationStatus: user.verificationStatus,
      hasCollegeIdProof: Boolean(user.collegeIdProofName || user.collegeIdUploadedAt),
      collegeIdProofName: user.collegeIdProofName,
      hasAlumniProof: Boolean(
        user.alumniGraduationYear &&
          user.alumniDepartment &&
          (user.alumniRollOrRef || user.alumniProofName)
      ),
      alumniGraduationYear: user.alumniGraduationYear,
      alumniDepartment: user.alumniDepartment,
      alumniDegree: user.alumniDegree,
      alumniRollOrRef: user.alumniRollOrRef,
      alumniProofName: user.alumniProofName,
      verificationNotes: user.verificationNotes,
    },
    priorPaidCompetitions: prior.paidCompetitionCount,
    ownedCompetitionSlugs: prior.ownedCompetitionSlugs,
    hasManzarNightPass: prior.hasManzarNightPass,
  });
}
