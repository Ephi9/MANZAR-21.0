import { ParticipantCategory } from '@prisma/client';
import { DEFAULT_REGISTRATION_POLICY, type RegistrationAccessPolicy } from './policy-definition';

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
