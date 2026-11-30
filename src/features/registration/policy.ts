import { prisma } from '@/lib/db';
import { ParticipantCategory } from '@prisma/client';
import { MANZAR_COMPETITION_DEFINITIONS } from '@/features/events/competitions';

export const REGISTRATION_POLICY_CONTENT_KEY = 'registration_access_policy';

export interface ManzarNightTier {
  minPaidCompetitions: number;
  price: number;
}

export interface RegistrationAccessPolicy {
  phase2OpenAt: string;
  allowIctStudents: boolean;
  allowOtherCollegeStudents: boolean;
  allowIctAlumni: boolean;
  allowNonIctAlumni: boolean;
  externalRegistrationOverrideOpen: boolean | null;
  ictBlockedSlugs: string[];
  ictBlockedGroupDanceSlugs: string[];
  manzarNightEventSlug: string;
  manzarNightBasePrice: number;
  manzarNightFreeForIct: boolean;
  manzarNightTiers: ManzarNightTier[];
  requireCollegeIdForOtherCollege: boolean;
  requireAlumniVerificationForIctAlumni: boolean;
  competitionSlugs: string[];
}

export const DEFAULT_COMPETITION_SLUGS: string[] = MANZAR_COMPETITION_DEFINITIONS.map((c) => c.slug);

export const DEFAULT_REGISTRATION_POLICY: RegistrationAccessPolicy = {
  phase2OpenAt: '2026-12-01T00:00:00+05:30',
  allowIctStudents: true,
  allowOtherCollegeStudents: true,
  allowIctAlumni: true,
  allowNonIctAlumni: false,
  externalRegistrationOverrideOpen: null,
  ictBlockedSlugs: ['fashion-show'],
  ictBlockedGroupDanceSlugs: ['dance-competition', 'street-dance-battle'],
  manzarNightEventSlug: 'manzar-main-event',
  manzarNightBasePrice: 750,
  manzarNightFreeForIct: true,
  manzarNightTiers: [
    { minPaidCompetitions: 10, price: 400 },
    { minPaidCompetitions: 5, price: 500 },
    { minPaidCompetitions: 0, price: 750 },
  ],
  requireCollegeIdForOtherCollege: true,
  requireAlumniVerificationForIctAlumni: true,
  competitionSlugs: DEFAULT_COMPETITION_SLUGS,
};

export function getEffectiveNow(overrideDate?: Date): Date {
  if (overrideDate) return overrideDate;
  if (process.env.NODE_ENV !== 'production' && process.env.REGISTRATION_NOW_OVERRIDE) {
    const parsed = new Date(process.env.REGISTRATION_NOW_OVERRIDE);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date();
}

export function normalizeParticipantCategory(
  raw?: string | null
): { valid: true; category: ParticipantCategory } | { valid: false; error: string } {
  const val = (raw || '').trim().toLowerCase();
  if (val === 'ict_student' || val === 'ict' || val === 'ict_mumbai') {
    return { valid: true, category: ParticipantCategory.ICT_STUDENT };
  }
  if (val === 'other_college' || val === 'other_student' || val === 'external') {
    return { valid: true, category: ParticipantCategory.OTHER_COLLEGE };
  }
  if (val === 'ict_alumni' || val === 'alumni') {
    return { valid: true, category: ParticipantCategory.ICT_ALUMNI };
  }
  if (val === 'other_alumni' || val === 'non_ict_alumni' || val === 'external_alumni') {
    return {
      valid: false,
      error:
        'Only alumni of the Institute of Chemical Technology (ICT), Mumbai are eligible. Alumni of other institutions cannot register.',
    };
  }
  return {
    valid: false,
    error: 'Invalid participant category. Select ICT Mumbai Student, Other College Student, or ICT Mumbai Alumni.',
  };
}

export function toLegacyAttendeeType(category: ParticipantCategory): string {
  switch (category) {
    case ParticipantCategory.ICT_STUDENT:
      return 'ict_student';
    case ParticipantCategory.ICT_ALUMNI:
      return 'alumni';
    case ParticipantCategory.OTHER_COLLEGE:
    default:
      return 'other_college';
  }
}

export async function getRegistrationPolicy(): Promise<RegistrationAccessPolicy> {
  try {
    const row = await prisma.siteContent.findUnique({
      where: { key: REGISTRATION_POLICY_CONTENT_KEY },
    });
    if (!row?.value || typeof row.value !== 'object') {
      return DEFAULT_REGISTRATION_POLICY;
    }
    const raw = row.value as Partial<RegistrationAccessPolicy>;
    return {
      ...DEFAULT_REGISTRATION_POLICY,
      ...raw,
      ictBlockedSlugs: Array.isArray(raw.ictBlockedSlugs)
        ? raw.ictBlockedSlugs
        : DEFAULT_REGISTRATION_POLICY.ictBlockedSlugs,
      ictBlockedGroupDanceSlugs: Array.isArray(raw.ictBlockedGroupDanceSlugs)
        ? raw.ictBlockedGroupDanceSlugs
        : DEFAULT_REGISTRATION_POLICY.ictBlockedGroupDanceSlugs,
      manzarNightTiers:
        Array.isArray(raw.manzarNightTiers) && raw.manzarNightTiers.length > 0
          ? raw.manzarNightTiers
          : DEFAULT_REGISTRATION_POLICY.manzarNightTiers,
      competitionSlugs:
        Array.isArray(raw.competitionSlugs) && raw.competitionSlugs.length > 0
          ? raw.competitionSlugs
          : DEFAULT_REGISTRATION_POLICY.competitionSlugs,
    };
  } catch {
    return DEFAULT_REGISTRATION_POLICY;
  }
}

export function isPhase2RegistrationOpen(
  policy: RegistrationAccessPolicy,
  now: Date = getEffectiveNow()
): { open: boolean; opensAt: string } {
  if (policy.externalRegistrationOverrideOpen === true) {
    return { open: true, opensAt: policy.phase2OpenAt };
  }
  if (policy.externalRegistrationOverrideOpen === false) {
    return { open: false, opensAt: policy.phase2OpenAt };
  }
  const openAt = new Date(policy.phase2OpenAt);
  if (Number.isNaN(openAt.getTime())) {
    return { open: false, opensAt: policy.phase2OpenAt };
  }
  return {
    open: now.getTime() >= openAt.getTime(),
    opensAt: policy.phase2OpenAt,
  };
}

export function isIctInstitutionClaim(institution?: string | null): boolean {
  if (!institution) return false;
  const clean = institution.trim().toLowerCase();
  return (
    clean === 'ict' ||
    clean === 'ict mumbai' ||
    clean.includes('institute of chemical technology') ||
    clean.includes('udct')
  );
}

export interface EligibilityCheckInput {
  category: ParticipantCategory;
  eventSlug?: string;
  subCategory?: string | null;
  teamSize?: number;
  declaredAlumniInstitution?: string | null;
  policy: RegistrationAccessPolicy;
  now?: Date;
}

export interface EligibilityCheckResult {
  allowed: boolean;
  code:
    | 'ALLOWED'
    | 'PHASE2_LOCKED'
    | 'CATEGORY_DISABLED'
    | 'NON_ICT_ALUMNI_BLOCKED'
    | 'ICT_FASHION_SHOW_BLOCKED'
    | 'ICT_GROUP_DANCE_BLOCKED';
  reason?: string;
  phase2Open: boolean;
  phase2OpensAt: string;
}

export function evaluateParticipantEligibility(
  input: EligibilityCheckInput
): EligibilityCheckResult {
  const now = getEffectiveNow(input.now);
  const phase2 = isPhase2RegistrationOpen(input.policy, now);

  if (input.category === ParticipantCategory.ICT_ALUMNI) {
    if (
      input.declaredAlumniInstitution &&
      !isIctInstitutionClaim(input.declaredAlumniInstitution)
    ) {
      return {
        allowed: false,
        code: 'NON_ICT_ALUMNI_BLOCKED',
        reason:
          'Only alumni of the Institute of Chemical Technology (ICT), Mumbai are eligible. Alumni of other colleges/institutions cannot register.',
        phase2Open: phase2.open,
        phase2OpensAt: phase2.opensAt,
      };
    }

    if (!phase2.open) {
      return {
        allowed: false,
        code: 'PHASE2_LOCKED',
        reason:
          'External and ICT Alumni registrations open on 1 December 2026 at 12:00 AM IST.',
        phase2Open: phase2.open,
        phase2OpensAt: phase2.opensAt,
      };
    }

    if (!input.policy.allowIctAlumni) {
      return {
        allowed: false,
        code: 'CATEGORY_DISABLED',
        reason: 'ICT Mumbai Alumni registration is currently disabled by policy.',
        phase2Open: phase2.open,
        phase2OpensAt: phase2.opensAt,
      };
    }
  }

  if (input.category === ParticipantCategory.OTHER_COLLEGE) {
    if (!phase2.open) {
      return {
        allowed: false,
        code: 'PHASE2_LOCKED',
        reason:
          'Registrations for students from other colleges and universities open on 1 December 2026 at 12:00 AM IST.',
        phase2Open: phase2.open,
        phase2OpensAt: phase2.opensAt,
      };
    }

    if (!input.policy.allowOtherCollegeStudents) {
      return {
        allowed: false,
        code: 'CATEGORY_DISABLED',
        reason: 'External student registration is currently disabled by policy.',
        phase2Open: phase2.open,
        phase2OpensAt: phase2.opensAt,
      };
    }
  }

  if (input.category === ParticipantCategory.ICT_STUDENT) {
    if (!input.policy.allowIctStudents) {
      return {
        allowed: false,
        code: 'CATEGORY_DISABLED',
        reason: 'ICT student registration is currently paused by policy.',
        phase2Open: phase2.open,
        phase2OpensAt: phase2.opensAt,
      };
    }

    if (input.eventSlug) {
      const slug = input.eventSlug.trim().toLowerCase();
      if (input.policy.ictBlockedSlugs.includes(slug)) {
        return {
          allowed: false,
          code: 'ICT_FASHION_SHOW_BLOCKED',
          reason:
            'ICT Mumbai students are not eligible to register for Fashion Show under MANZAR 21.0 policy.',
          phase2Open: phase2.open,
          phase2OpensAt: phase2.opensAt,
        };
      }

      const sub = (input.subCategory || '').trim().toUpperCase();
      const isGroupMode = sub === 'GROUP' || (typeof input.teamSize === 'number' && input.teamSize > 1);
      if (
        slug === 'group-dance' ||
        (input.policy.ictBlockedGroupDanceSlugs.includes(slug) && isGroupMode)
      ) {
        return {
          allowed: false,
          code: 'ICT_GROUP_DANCE_BLOCKED',
          reason:
            'ICT Mumbai students are not eligible to register for Group Dance. You may register under Solo Dance only.',
          phase2Open: phase2.open,
          phase2OpensAt: phase2.opensAt,
        };
      }
    }
  }

  return {
    allowed: true,
    code: 'ALLOWED',
    phase2Open: phase2.open,
    phase2OpensAt: phase2.opensAt,
  };
}
