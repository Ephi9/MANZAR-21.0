import { ParticipantCategory } from '@prisma/client';
import { prisma } from '@/lib/db';
import { OFFICIAL_MANZAR_EVENTS } from '@/features/events/constants';
import {
  DEFAULT_REGISTRATION_POLICY,
  RegistrationAccessPolicy,
  getRegistrationPolicy,
} from './policy';

export interface PricedCompetitionLineItem {
  eventId: string;
  slug: string;
  title: string;
  subCategory: string | null;
  isTeamEvent: boolean;
  teamName: string | null;
  participantCount: number;
  unitPrice: number;
  lineTotal: number;
}

export interface CartPricingBreakdown {
  participantCategory: ParticipantCategory;
  priorPaidCompetitions: number;
  cartCompetitionsCount: number;
  effectivePaidCompetitions: number;
  competitionsSubtotal: number;
  manzarNightIncluded: boolean;
  manzarNightAlreadyOwned: boolean;
  manzarNightBasePrice: number;
  manzarNightDiscount: number;
  manzarNightFinalPrice: number;
  totalAmount: number;
  appliedTierLabel: string;
  nextTierHint: string | null;
  items: PricedCompetitionLineItem[];
}

export function getOfficialCompetitionPrice(slug: string, dbFee?: unknown): number {
  if (dbFee !== undefined && dbFee !== null) {
    const num = Number(dbFee);
    if (!Number.isNaN(num) && num >= 0) return num;
  }
  const official = OFFICIAL_MANZAR_EVENTS.find((e) => e.slug === slug);
  return official ? Number(official.registrationFee || 0) : 0;
}

export function computeManzarNightPrice(
  category: ParticipantCategory,
  totalPaidCompetitions: number,
  policy: RegistrationAccessPolicy = DEFAULT_REGISTRATION_POLICY
): {
  basePrice: number;
  finalPrice: number;
  discount: number;
  tierLabel: string;
  nextTierHint: string | null;
} {
  const basePrice = Number(policy.manzarNightBasePrice ?? 750);

  if (category === ParticipantCategory.ICT_STUDENT && policy.manzarNightFreeForIct) {
    return {
      basePrice: 0,
      finalPrice: 0,
      discount: 0,
      tierLabel: 'ICT Mumbai Student Pass (Complimentary)',
      nextTierHint: null,
    };
  }

  const sortedTiers = [...policy.manzarNightTiers].sort(
    (a, b) => b.minPaidCompetitions - a.minPaidCompetitions
  );

  let matched = sortedTiers[sortedTiers.length - 1] ?? {
    minPaidCompetitions: 0,
    price: basePrice,
  };
  for (const tier of sortedTiers) {
    if (totalPaidCompetitions >= tier.minPaidCompetitions) {
      matched = tier;
      break;
    }
  }

  const finalPrice = Math.max(0, Math.min(basePrice, Number(matched.price)));
  const discount = Math.max(0, basePrice - finalPrice);

  let tierLabel = 'Standard Pass (0–4 competitions)';
  if (totalPaidCompetitions >= 10) {
    tierLabel = 'All-Rounder Pass (10 competitions)';
  } else if (totalPaidCompetitions >= 5) {
    tierLabel = 'Bundle Discount Pass (5–9 competitions)';
  }

  let nextTierHint: string | null = null;
  if (totalPaidCompetitions < 5) {
    const needed = 5 - totalPaidCompetitions;
    nextTierHint = `Add ${needed} more competition${needed === 1 ? '' : 's'} to unlock ₹500 Manzar Night entry (save ₹250).`;
  } else if (totalPaidCompetitions < 10) {
    const needed = 10 - totalPaidCompetitions;
    nextTierHint = `Add ${needed} more competition${needed === 1 ? '' : 's'} to unlock ₹400 Manzar Night entry (save ₹350).`;
  }

  return {
    basePrice,
    finalPrice,
    discount,
    tierLabel,
    nextTierHint,
  };
}

/**
 * Counts strictly confirmed, successfully settled (or free official) competition registrations
 * already completed by this user in the database. Pending/Failed/Cancelled rows are excluded.
 */
export async function getUserConfirmedCompetitionCount(
  userId: string,
  policy?: RegistrationAccessPolicy
): Promise<{
  paidCompetitionCount: number;
  ownedCompetitionSlugs: string[];
  hasManzarNightPass: boolean;
}> {
  const activePolicy = policy || (await getRegistrationPolicy());
  const competitionSet = new Set(activePolicy.competitionSlugs);

  const registrations = await prisma.registration.findMany({
    where: {
      userId,
      status: 'CONFIRMED',
      deletedAt: null,
    },
    include: {
      event: { select: { slug: true, registrationFee: true } },
      checkoutOrder: { select: { status: true } },
      payments: { select: { status: true } },
    },
  });

  const ownedSlugs = new Set<string>();
  let hasManzarNightPass = false;

  for (const reg of registrations) {
    const slug = reg.event.slug;
    const regFee = Number(reg.feeAmount || reg.event.registrationFee || 0);
    const hasPaidCheckout = reg.checkoutOrder?.status === 'PAID';
    const hasSucceededPayment = reg.payments.some((p) => p.status === 'SUCCEEDED');
    const isSettled = regFee <= 0 || hasPaidCheckout || hasSucceededPayment;

    if (!isSettled) continue;

    if (slug === activePolicy.manzarNightEventSlug || reg.isManzarNight) {
      hasManzarNightPass = true;
    } else if (competitionSet.has(slug)) {
      ownedSlugs.add(slug);
    }
  }

  return {
    paidCompetitionCount: ownedSlugs.size,
    ownedCompetitionSlugs: Array.from(ownedSlugs),
    hasManzarNightPass,
  };
}

export function calculateCartBreakdown(params: {
  participantCategory: ParticipantCategory;
  priorPaidCompetitions: number;
  selectedCompetitions: Array<{
    eventId: string;
    slug: string;
    title: string;
    subCategory?: string | null;
    isTeamEvent: boolean;
    teamName?: string | null;
    participantCount: number;
    unitPrice: number;
  }>;
  includeManzarNight: boolean;
  manzarNightAlreadyOwned?: boolean;
  policy?: RegistrationAccessPolicy;
}): CartPricingBreakdown {
  const policy = params.policy || DEFAULT_REGISTRATION_POLICY;

  // Deduplicate selected competitions by slug so duplicates cannot inflate tier discounts
  const uniqueMap = new Map<string, PricedCompetitionLineItem>();
  for (const item of params.selectedCompetitions) {
    if (item.slug === policy.manzarNightEventSlug) continue;
    if (!uniqueMap.has(item.slug)) {
      const unitPrice = Math.max(0, Number(item.unitPrice || 0));
      uniqueMap.set(item.slug, {
        eventId: item.eventId,
        slug: item.slug,
        title: item.title,
        subCategory: item.subCategory ?? null,
        isTeamEvent: item.isTeamEvent,
        teamName: item.teamName ?? null,
        participantCount: Math.max(1, item.participantCount || 1),
        unitPrice,
        lineTotal: unitPrice,
      });
    }
  }

  const items = Array.from(uniqueMap.values());
  const competitionsSubtotal = items.reduce((sum, it) => sum + it.lineTotal, 0);
  const cartCompetitionsCount = items.length;
  const effectivePaidCompetitions = params.priorPaidCompetitions + cartCompetitionsCount;

  const nightPricing = computeManzarNightPrice(
    params.participantCategory,
    effectivePaidCompetitions,
    policy
  );

  const manzarNightAlreadyOwned = Boolean(params.manzarNightAlreadyOwned);
  const manzarNightIncluded = Boolean(params.includeManzarNight) && !manzarNightAlreadyOwned;
  const manzarNightBasePrice = manzarNightIncluded ? nightPricing.basePrice : 0;
  const manzarNightDiscount = manzarNightIncluded ? nightPricing.discount : 0;
  const manzarNightFinalPrice = manzarNightIncluded ? nightPricing.finalPrice : 0;

  return {
    participantCategory: params.participantCategory,
    priorPaidCompetitions: params.priorPaidCompetitions,
    cartCompetitionsCount,
    effectivePaidCompetitions,
    competitionsSubtotal,
    manzarNightIncluded,
    manzarNightAlreadyOwned,
    manzarNightBasePrice,
    manzarNightDiscount,
    manzarNightFinalPrice,
    totalAmount: competitionsSubtotal + manzarNightFinalPrice,
    appliedTierLabel: nightPricing.tierLabel,
    nextTierHint: nightPricing.nextTierHint,
    items,
  };
}
