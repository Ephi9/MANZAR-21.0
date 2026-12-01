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
