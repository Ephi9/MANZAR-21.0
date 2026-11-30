import { z } from 'zod';
import { randomBytes } from 'crypto';
import { prisma } from '@/lib/db';
import { razorpay } from '@/lib/razorpay';
import { generateQRToken } from '@/lib/qr';
import { OFFICIAL_MANZAR_EVENTS } from '@/features/events/constants';
import { syncOfficialRegistrationCatalog } from './bootstrap';
import {
  evaluateParticipantEligibility,
  getEffectiveNow,
  getRegistrationPolicy,
  isIctInstitutionClaim,
  normalizeParticipantCategory,
  toLegacyAttendeeType,
} from './policy';
import {
  calculateCartBreakdown,
  CartPricingBreakdown,
  getOfficialCompetitionPrice,
  getUserConfirmedCompetitionCount,
} from './pricing';
import { checkSubmissionVerificationReadiness } from '@/features/verification/service';
import {
  CheckoutStatus,
  ParticipantCategory,
  PaymentStatus,
  Prisma,
  RegistrationStatus,
  TeamRole,
  TicketStatus,
  VerificationStatus,
} from '@prisma/client';

export const teammateInputSchema = z.object({
  name: z.string().trim().min(2, 'Teammate full name is required').max(100),
  email: z.string().trim().email('Valid teammate email is required').max(150),
  phone: z
    .string()
    .trim()
    .min(8, 'Valid teammate phone number is required')
    .max(20),
  college: z.string().trim().min(2, 'Teammate college/institution is required').max(150),
  extraFields: z.record(z.string(), z.string()).optional(),
});

export const cartCompetitionInputSchema = z.object({
  slug: z.string().trim().min(1),
  subCategory: z.enum(['SOLO', 'GROUP']).optional().nullable(),
  teamName: z.string().trim().max(100).optional().nullable(),
  teammates: z.array(teammateInputSchema).optional().default([]),
  customFormData: z.record(z.string(), z.string()).optional(),
});

export const cartCheckoutInputSchema = z.object({
  participantCategory: z.string().min(1),
  instituteName: z.string().trim().max(150).optional().nullable(),
  declaredAlumniInstitution: z.string().trim().max(150).optional().nullable(),
  leaderContact: z.object({
    name: z.string().trim().min(2, 'Full name is required').max(100),
    phone: z.string().trim().min(8, 'Valid contact number is required').max(20),
  }),
  items: z.array(cartCompetitionInputSchema).default([]),
  includeManzarNight: z.boolean().default(false),
  clientExpectedTotal: z.number().finite().nonnegative().optional(),
  idempotencyKey: z.string().trim().max(120).optional(),
  customFields: z.record(z.string(), z.string()).optional(),
});

export type CartCheckoutInput = z.infer<typeof cartCheckoutInputSchema>;

interface ValidatedParticipant {
  name: string;
  email: string;
  phone: string;
  college: string;
  role: TeamRole;
  participantCategory: ParticipantCategory;
  extraDetails?: Record<string, string>;
}

interface ValidatedCartItem {
  eventId: string;
  slug: string;
  title: string;
  subCategory: string | null;
  isTeamEvent: boolean;
  teamName: string | null;
  unitPrice: number;
  participants: ValidatedParticipant[];
  customFormData?: Record<string, string>;
}

export class CheckoutValidationError extends Error {
  statusCode: number;
  code: string;

  constructor(message: string, code = 'VALIDATION_ERROR', statusCode = 400) {
    super(message);
    this.name = 'CheckoutValidationError';
    this.code = code;
    this.statusCode = statusCode;
  }
}

function getTeamSizeBounds(
  slug: string,
  subCategory: string | null,
  dbEvent: { isTeamEvent: boolean; minTeamSize: number; maxTeamSize: number }
): { min: number; max: number; requiresTeam: boolean } {
  if (slug === 'dance-competition') {
    if (subCategory === 'GROUP') return { min: 5, max: 20, requiresTeam: true };
    return { min: 1, max: 1, requiresTeam: false };
  }
  if (slug === 'street-dance-battle') {
    if (subCategory === 'GROUP') return { min: 6, max: 20, requiresTeam: true };
    return { min: 1, max: 1, requiresTeam: false };
  }
  if (!dbEvent.isTeamEvent) {
    return { min: 1, max: 1, requiresTeam: false };
  }
  return {
    min: Math.max(1, dbEvent.minTeamSize),
    max: Math.max(dbEvent.minTeamSize, dbEvent.maxTeamSize),
    requiresTeam: dbEvent.maxTeamSize > 1,
  };
}

export async function validateAndPriceCartCheckout(
  userId: string,
  rawInput: CartCheckoutInput,
  options?: { nowOverride?: Date }
): Promise<{
  category: ParticipantCategory;
  policy: Awaited<ReturnType<typeof getRegistrationPolicy>>;
  user: NonNullable<Awaited<ReturnType<typeof prisma.user.findUnique>>>;
  breakdown: CartPricingBreakdown;
  validatedItems: ValidatedCartItem[];
  manzarNightEventId: string | null;
  leaderCollege: string;
}> {
  const catNormalized = normalizeParticipantCategory(rawInput.participantCategory);
  if (!catNormalized.valid) {
    throw new CheckoutValidationError(catNormalized.error, 'INVALID_CATEGORY', 403);
  }
  const category = catNormalized.category;

  const policy = await getRegistrationPolicy();
  const effectiveNow = getEffectiveNow(options?.nowOverride);

  // Ensure DB events match catalog if missing
  const existingCompetitionCount = await prisma.event.count({
    where: { slug: { in: policy.competitionSlugs } },
  });
  if (existingCompetitionCount < policy.competitionSlugs.length) {
    await syncOfficialRegistrationCatalog();
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new CheckoutValidationError('Authenticated user not found.', 'UNAUTHORIZED', 401);
  }

  if (
    category === ParticipantCategory.ICT_ALUMNI &&
    rawInput.declaredAlumniInstitution &&
    !isIctInstitutionClaim(rawInput.declaredAlumniInstitution)
  ) {
    throw new CheckoutValidationError(
      'Only alumni of the Institute of Chemical Technology (ICT), Mumbai are eligible. Alumni of other institutions are not permitted.',
      'NON_ICT_ALUMNI_BLOCKED',
      403
    );
  }

  const baseEligibility = evaluateParticipantEligibility({
    category,
    declaredAlumniInstitution: rawInput.declaredAlumniInstitution,
    policy,
    now: effectiveNow,
  });
  if (!baseEligibility.allowed) {
    throw new CheckoutValidationError(
      baseEligibility.reason || 'Registration is not open for your category.',
      baseEligibility.code,
      403
    );
  }

  if (rawInput.items.length === 0 && !rawInput.includeManzarNight) {
    throw new CheckoutValidationError(
      'Your registration cart is empty. Add at least one competition or Manzar Night pass.',
      'EMPTY_CART',
      400
    );
  }

  const leaderInstitute =
    category === ParticipantCategory.ICT_STUDENT
      ? 'Institute of Chemical Technology, Mumbai'
      : category === ParticipantCategory.ICT_ALUMNI
      ? 'Institute of Chemical Technology, Mumbai (Alumni)'
      : rawInput.instituteName?.trim() || user.instituteName?.trim() || '';

  if (category === ParticipantCategory.OTHER_COLLEGE && leaderInstitute.length < 2) {
    throw new CheckoutValidationError(
      'College / Institute Name is required for students from other colleges.',
      'INSTITUTE_REQUIRED',
      400
    );
  }

  // Enforce mandatory verification checks (College ID for External Students, ICT verification for Alumni)
  const verificationReadiness = checkSubmissionVerificationReadiness({
    category,
    user: {
      collegeIdProofUrl: user.collegeIdProofUrl,
      verificationStatus: user.verificationStatus,
      alumniGraduationYear: user.alumniGraduationYear,
      alumniDepartment: user.alumniDepartment,
      alumniRollOrRef: user.alumniRollOrRef,
      alumniProofUrl: user.alumniProofUrl,
    },
    policy,
  });
  if (!verificationReadiness.ready) {
    throw new CheckoutValidationError(
      verificationReadiness.error || 'Verification requirements incomplete.',
      'VERIFICATION_REQUIRED',
      400
    );
  }

  // Query prior settled competition registrations cleanly
  const { paidCompetitionCount, ownedCompetitionSlugs, hasManzarNightPass } =
    await getUserConfirmedCompetitionCount(userId, policy);

  const requestedSlugs = Array.from(
    new Set(rawInput.items.map((it) => it.slug.trim().toLowerCase()))
  );

  // Deduplicate request payload by slug
  const dedupedItemsMap = new Map<string, CartCheckoutInput['items'][number]>();
  for (const item of rawInput.items) {
    const s = item.slug.trim().toLowerCase();
    if (!dedupedItemsMap.has(s)) {
      dedupedItemsMap.set(s, { ...item, slug: s });
    }
  }

  const dbEvents = await prisma.event.findMany({
    where: {
      slug: {
        in: [...requestedSlugs, policy.manzarNightEventSlug],
      },
    },
  });
  const eventBySlug = new Map(dbEvents.map((e) => [e.slug, e]));

  const validatedItems: ValidatedCartItem[] = [];
  const conflictCheckPairs: Array<{ email: string; eventId: string; eventTitle: string }> = [];

  for (const [slug, item] of dedupedItemsMap.entries()) {
    const dbEvent = eventBySlug.get(slug);
    if (!dbEvent) {
      throw new CheckoutValidationError(
        `Competition "${slug}" was not found.`,
        'EVENT_NOT_FOUND',
        404
      );
    }

    if (ownedCompetitionSlugs.includes(slug)) {
      throw new CheckoutValidationError(
        `You already have a confirmed registration for ${dbEvent.title}.`,
        'DUPLICATE_REGISTRATION',
        409
      );
    }

    const teammatesWithoutLeader = (item.teammates || []).filter(
      (tm) => tm.email.trim().toLowerCase() !== user.email.trim().toLowerCase()
    );
    const totalCountEstimate = 1 + teammatesWithoutLeader.length;

    let resolvedSubCategory: string | null = item.subCategory ?? null;
    if (
      (slug === 'dance-competition' || slug === 'street-dance-battle') &&
      !resolvedSubCategory
    ) {
      resolvedSubCategory = totalCountEstimate > 1 ? 'GROUP' : 'SOLO';
    }

    const evtEligibility = evaluateParticipantEligibility({
      category,
      eventSlug: slug,
      subCategory: resolvedSubCategory,
      teamSize: totalCountEstimate,
      declaredAlumniInstitution: rawInput.declaredAlumniInstitution,
      policy,
      now: effectiveNow,
    });
    if (!evtEligibility.allowed) {
      throw new CheckoutValidationError(
        evtEligibility.reason || `You are not eligible to register for ${dbEvent.title}.`,
        evtEligibility.code,
        403
      );
    }

    const bounds = getTeamSizeBounds(slug, resolvedSubCategory, dbEvent);

    const participants: ValidatedParticipant[] = [
      {
        name: rawInput.leaderContact.name.trim(),
        email: user.email.trim().toLowerCase(),
        phone: rawInput.leaderContact.phone.trim(),
        college: leaderInstitute,
        role: TeamRole.LEADER,
        participantCategory: category,
      },
    ];

    const seenEmails = new Set<string>([user.email.trim().toLowerCase()]);
    for (const tm of teammatesWithoutLeader) {
      const cleanEmail = tm.email.trim().toLowerCase();
      if (seenEmails.has(cleanEmail)) {
        throw new CheckoutValidationError(
          `Duplicate teammate email "${cleanEmail}" in team roster for ${dbEvent.title}.`,
          'DUPLICATE_TEAMMATE',
          400
        );
      }
      seenEmails.add(cleanEmail);
      participants.push({
        name: tm.name.trim(),
        email: cleanEmail,
        phone: tm.phone.trim(),
        college: tm.college.trim(),
        role: TeamRole.MEMBER,
        participantCategory: isIctInstitutionClaim(tm.college)
          ? ParticipantCategory.ICT_STUDENT
          : ParticipantCategory.OTHER_COLLEGE,
        extraDetails: tm.extraFields,
      });
    }

    if (participants.length < bounds.min || participants.length > bounds.max) {
      throw new CheckoutValidationError(
        `${dbEvent.title}${resolvedSubCategory ? ` (${resolvedSubCategory})` : ''} requires between ${bounds.min} and ${bounds.max} participant${bounds.max > 1 ? 's' : ''} (got ${participants.length}).`,
        'INVALID_TEAM_SIZE',
        400
      );
    }

    if (bounds.requiresTeam && participants.length > 1 && (!item.teamName || item.teamName.trim().length < 2)) {
      throw new CheckoutValidationError(
        `Please enter a Team Name for ${dbEvent.title}.`,
        'TEAM_NAME_REQUIRED',
        400
      );
    }

    if (dbEvent.soldCount + participants.length > dbEvent.capacity) {
      throw new CheckoutValidationError(
        `${dbEvent.title} does not have enough capacity remaining.`,
        'CAPACITY_EXCEEDED',
        409
      );
    }

    for (const p of participants) {
      conflictCheckPairs.push({
        email: p.email,
        eventId: dbEvent.id,
        eventTitle: dbEvent.title,
      });
    }

    const officialFee = getOfficialCompetitionPrice(slug, dbEvent.registrationFee);

    validatedItems.push({
      eventId: dbEvent.id,
      slug,
      title: dbEvent.title,
      subCategory: resolvedSubCategory,
      isTeamEvent: bounds.requiresTeam || participants.length > 1,
      teamName: item.teamName?.trim() || (participants.length > 1 ? `${rawInput.leaderContact.name.trim()}'s Team` : null),
      unitPrice: officialFee,
      participants,
      customFormData: item.customFormData,
    });
  }

  // Check duplicate active registrations for all leader & teammate emails across requested events
  if (conflictCheckPairs.length > 0) {
    const allEmails = Array.from(new Set(conflictCheckPairs.map((c) => c.email)));
    const allEventIds = Array.from(new Set(conflictCheckPairs.map((c) => c.eventId)));
    const existingUsers = await prisma.user.findMany({
      where: { email: { in: allEmails } },
      select: { id: true, email: true },
    });
    const userIdByEmail = new Map(existingUsers.map((u) => [u.email.toLowerCase(), u.id]));

    const activeRegs = await prisma.registration.findMany({
      where: {
        userId: { in: existingUsers.map((u) => u.id) },
        eventId: { in: allEventIds },
        deletedAt: null,
        status: { in: [RegistrationStatus.CONFIRMED, RegistrationStatus.WAITLISTED] },
      },
      select: { userId: true, eventId: true },
    });

    const activeSet = new Set(activeRegs.map((r) => `${r.userId}::${r.eventId}`));
    for (const check of conflictCheckPairs) {
      const uid = userIdByEmail.get(check.email);
      if (uid && activeSet.has(`${uid}::${check.eventId}`)) {
        throw new CheckoutValidationError(
          `Participant ${check.email} is already confirmed for ${check.eventTitle}. Remove duplicate entry before proceeding.`,
          'DUPLICATE_PARTICIPANT_REGISTRATION',
          409
        );
      }
    }
  }

  const manzarNightEvent = eventBySlug.get(policy.manzarNightEventSlug) || null;
  if (rawInput.includeManzarNight && !manzarNightEvent) {
    throw new CheckoutValidationError(
      'Manzar Night entry pass event is unavailable.',
      'MANZAR_NIGHT_MISSING',
      404
    );
  }

  const breakdown = calculateCartBreakdown({
    participantCategory: category,
    priorPaidCompetitions: paidCompetitionCount,
    selectedCompetitions: validatedItems.map((v) => ({
      eventId: v.eventId,
      slug: v.slug,
      title: v.title,
      subCategory: v.subCategory,
      isTeamEvent: v.isTeamEvent,
      teamName: v.teamName,
      participantCount: v.participants.length,
      unitPrice: v.unitPrice,
    })),
    includeManzarNight: rawInput.includeManzarNight,
    manzarNightAlreadyOwned: hasManzarNightPass,
    policy,
  });

  if (breakdown.items.length === 0 && !breakdown.manzarNightIncluded) {
    throw new CheckoutValidationError(
      hasManzarNightPass
        ? 'You already hold a confirmed Manzar Night pass and have no new competitions selected.'
        : 'No payable or registerable items remain in cart.',
      'NOTHING_TO_CHECKOUT',
      400
    );
  }

  // Reject manipulated frontend pricing / discount totals strictly
  if (rawInput.clientExpectedTotal !== undefined) {
    const clientPaise = Math.round(rawInput.clientExpectedTotal * 100);
    const serverPaise = Math.round(breakdown.totalAmount * 100);
    if (clientPaise !== serverPaise) {
      throw new CheckoutValidationError(
        `Checkout price validation failed: expected server total ₹${breakdown.totalAmount}, but client submitted ₹${rawInput.clientExpectedTotal}.`,
        'AMOUNT_MANIPULATION_REJECTED',
        400
      );
    }
  }

  return {
    category,
    policy,
    user,
    breakdown,
    validatedItems,
    manzarNightEventId: manzarNightEvent?.id ?? null,
    leaderCollege: leaderInstitute,
  };
}

function generateTicketCredentials() {
  const ticketCode = `MNZ21-${randomBytes(4).toString('hex').toUpperCase()}`;
  const qrToken = generateQRToken();
  return { ticketCode, qrToken };
}

export async function createCartCheckoutOrder(
  userId: string,
  rawInput: CartCheckoutInput,
  options?: { nowOverride?: Date }
) {
  const ctx = await validateAndPriceCartCheckout(userId, rawInput, options);
  const { category, user, breakdown, validatedItems, manzarNightEventId, leaderCollege } = ctx;

  const isZeroAmount = breakdown.totalAmount <= 0;
  const verificationStatusForUser =
    category === ParticipantCategory.ICT_STUDENT
      ? VerificationStatus.NOT_REQUIRED
      : user.verificationStatus === VerificationStatus.VERIFIED
      ? VerificationStatus.VERIFIED
      : VerificationStatus.PENDING_VERIFICATION;

  // Step 1: Transactionally create CheckoutOrder, participant Users, Teams, Registrations (PENDING until paid if totalAmount > 0)
  const txResult = await prisma.$transaction(async (tx) => {
    // Update leader's contact / category profile
    await tx.user.update({
      where: { id: user.id },
      data: {
        name: rawInput.leaderContact.name.trim(),
        phone: rawInput.leaderContact.phone.trim(),
        participantCategory: category,
        attendeeType: toLegacyAttendeeType(category),
        college: leaderCollege,
        ...(category === ParticipantCategory.OTHER_COLLEGE ? { instituteName: leaderCollege } : {}),
      },
    });

    const orderNumber = `MNZ-ORD-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString('hex').toUpperCase()}`;

    const order = await tx.checkoutOrder.create({
      data: {
        orderNumber,
        userId: user.id,
        participantCategory: category,
        status: isZeroAmount ? CheckoutStatus.PAID : CheckoutStatus.PENDING_PAYMENT,
        priorPaidCompetitions: breakdown.priorPaidCompetitions,
        cartCompetitionsCount: breakdown.cartCompetitionsCount,
        competitionsSubtotal: breakdown.competitionsSubtotal,
        manzarNightIncluded: breakdown.manzarNightIncluded,
        manzarNightBasePrice: breakdown.manzarNightBasePrice,
        manzarNightDiscount: breakdown.manzarNightDiscount,
        manzarNightFinalPrice: breakdown.manzarNightFinalPrice,
        totalAmount: breakdown.totalAmount,
        cartPayload: {
          items: validatedItems,
          includeManzarNight: breakdown.manzarNightIncluded,
          manzarNightFinalPrice: breakdown.manzarNightFinalPrice,
          appliedTierLabel: breakdown.appliedTierLabel,
        } as unknown as Prisma.InputJsonValue,
        paidAt: isZeroAmount ? new Date() : null,
      },
    });

    const createdRegistrationIds: string[] = [];
    const createdTickets: Array<{
      ticketId: string;
      ticketCode: string;
      participantEmail: string;
      eventTitle: string;
    }> = [];

    // Resolve & register every competition item (individual & team)
    for (const item of validatedItems) {
      const eventRecord = await tx.event.findUnique({ where: { id: item.eventId } });
      if (!eventRecord || eventRecord.soldCount + item.participants.length > eventRecord.capacity) {
        throw new CheckoutValidationError(
          `Capacity exhausted for ${item.title}.`,
          'CAPACITY_EXCEEDED',
          409
        );
      }

      let teamId: string | null = null;
      if (item.isTeamEvent || item.participants.length > 1) {
        const teamCode = `T-${randomBytes(3).toString('hex').toUpperCase()}`;
        const team = await tx.team.create({
          data: {
            name: item.teamName || `${rawInput.leaderContact.name.trim()}'s Team`,
            code: teamCode,
            eventId: item.eventId,
            leaderId: user.id,
            checkoutOrderId: order.id,
            college: leaderCollege,
            subCategory: item.subCategory,
            extraDetails: (item.customFormData ?? {}) as unknown as Prisma.InputJsonValue,
          },
        });
        teamId = team.id;
      }

      for (const participant of item.participants) {
        let participantUser = await tx.user.findFirst({
          where: { email: { equals: participant.email, mode: 'insensitive' } },
        });

        if (!participantUser) {
          participantUser = await tx.user.create({
            data: {
              email: participant.email,
              name: participant.name,
              phone: participant.phone,
              college: participant.college,
              instituteName:
                participant.participantCategory === ParticipantCategory.OTHER_COLLEGE
                  ? participant.college
                  : null,
              participantCategory: participant.participantCategory,
              attendeeType: toLegacyAttendeeType(participant.participantCategory),
              verificationStatus:
                participant.participantCategory === ParticipantCategory.ICT_STUDENT
                  ? VerificationStatus.NOT_REQUIRED
                  : VerificationStatus.PENDING_VERIFICATION,
              role: 'STUDENT',
              passwordHash: `team_member_${randomBytes(16).toString('hex')}`,
            },
          });
        } else if (participantUser.id !== user.id) {
          await tx.user.update({
            where: { id: participantUser.id },
            data: {
              name: participant.name || participantUser.name,
              phone: participant.phone || participantUser.phone,
              ...(participantUser.role === 'STUDENT' && participant.college
                ? { college: participant.college }
                : {}),
            },
          });
        }

        if (teamId) {
          await tx.teamMember.create({
            data: {
              teamId,
              userId: participantUser.id,
              role: participant.role,
              name: participant.name,
              email: participant.email,
              phone: participant.phone,
              college: participant.college,
              participantCategory: participant.participantCategory,
              extraDetails: (participant.extraDetails ??
                item.customFormData ??
                {}) as unknown as Prisma.InputJsonValue,
            },
          });
        }

        const existingReg = await tx.registration.findFirst({
          where: { userId: participantUser.id, eventId: item.eventId },
        });

        if (existingReg && existingReg.status === RegistrationStatus.CONFIRMED && !existingReg.deletedAt) {
          throw new CheckoutValidationError(
            `${participant.email} is already confirmed for ${item.title}.`,
            'DUPLICATE_REGISTRATION',
            409
          );
        }

        const feeForRow = participant.role === TeamRole.LEADER ? item.unitPrice : 0;
        const regData = {
          teamId,
          checkoutOrderId: order.id,
          leaderUserId: user.id,
          status: isZeroAmount ? RegistrationStatus.CONFIRMED : RegistrationStatus.PENDING,
          participantCategory: participant.participantCategory,
          instituteName: participant.college,
          subCategory: item.subCategory,
          feeAmount: feeForRow,
          isManzarNight: false,
          verificationStatus:
            participantUser.id === user.id
              ? verificationStatusForUser
              : participant.participantCategory === ParticipantCategory.ICT_STUDENT
              ? VerificationStatus.NOT_REQUIRED
              : VerificationStatus.PENDING_VERIFICATION,
          collegeIdProofSnapshot:
            participantUser.id === user.id ? user.collegeIdProofUrl : null,
          customFormData: (participant.extraDetails ||
            item.customFormData ||
            rawInput.customFields ||
            {}) as unknown as Prisma.InputJsonValue,
          expiresAt: isZeroAmount ? null : new Date(Date.now() + 30 * 60 * 1000),
          deletedAt: null,
        };

        const registration = existingReg
          ? await tx.registration.update({
              where: { id: existingReg.id },
              data: regData,
            })
          : await tx.registration.create({
              data: {
                userId: participantUser.id,
                eventId: item.eventId,
                ...regData,
              },
            });

        createdRegistrationIds.push(registration.id);

        if (isZeroAmount) {
          await tx.event.update({
            where: { id: item.eventId },
            data: { soldCount: { increment: 1 } },
          });
          const existingTicket = await tx.ticket.findFirst({
            where: { registrationId: registration.id, status: { not: TicketStatus.REVOKED } },
          });
          if (!existingTicket) {
            const { ticketCode, qrToken } = generateTicketCredentials();
            const t = await tx.ticket.create({
              data: {
                registrationId: registration.id,
                ticketCode,
                qrToken,
                status: TicketStatus.VALID,
              },
            });
            createdTickets.push({
              ticketId: t.id,
              ticketCode: t.ticketCode,
              participantEmail: participant.email,
              eventTitle: item.title,
            });
          }
        }
      }
    }

    // Manzar Night Pass Line Item
    if (breakdown.manzarNightIncluded && manzarNightEventId) {
      const existingNight = await tx.registration.findFirst({
        where: { userId: user.id, eventId: manzarNightEventId },
      });

      const nightData = {
        checkoutOrderId: order.id,
        leaderUserId: user.id,
        status: isZeroAmount ? RegistrationStatus.CONFIRMED : RegistrationStatus.PENDING,
        participantCategory: category,
        instituteName: leaderCollege,
        feeAmount: breakdown.manzarNightFinalPrice,
        isManzarNight: true,
        verificationStatus: verificationStatusForUser,
        collegeIdProofSnapshot: user.collegeIdProofUrl,
        customFormData: {
          appliedTierLabel: breakdown.appliedTierLabel,
          discountApplied: breakdown.manzarNightDiscount,
        } as unknown as Prisma.InputJsonValue,
        expiresAt: isZeroAmount ? null : new Date(Date.now() + 30 * 60 * 1000),
        deletedAt: null,
      };

      const nightReg = existingNight
        ? await tx.registration.update({
            where: { id: existingNight.id },
            data: nightData,
          })
        : await tx.registration.create({
            data: {
              userId: user.id,
              eventId: manzarNightEventId,
              ...nightData,
            },
          });

      createdRegistrationIds.push(nightReg.id);

      if (isZeroAmount) {
        await tx.event.update({
          where: { id: manzarNightEventId },
          data: { soldCount: { increment: 1 } },
        });
        const existingTicket = await tx.ticket.findFirst({
          where: { registrationId: nightReg.id, status: { not: TicketStatus.REVOKED } },
        });
        if (!existingTicket) {
          const { ticketCode, qrToken } = generateTicketCredentials();
          const t = await tx.ticket.create({
            data: {
              registrationId: nightReg.id,
              ticketCode,
              qrToken,
              status: TicketStatus.VALID,
            },
          });
          createdTickets.push({
            ticketId: t.id,
            ticketCode: t.ticketCode,
            participantEmail: user.email,
            eventTitle: 'Manzar Night',
          });
        }
      }
    }

    if (isZeroAmount) {
      await tx.auditLog.create({
        data: {
          entity: 'CheckoutOrder',
          entityId: order.id,
          action: 'FREE_CHECKOUT_CONFIRMED',
          newValues: {
            orderNumber: order.orderNumber,
            totalAmount: 0,
            ticketsIssued: createdTickets.length,
          },
          performedBy: user.id,
        },
      });
    }

    return {
      order,
      createdRegistrationIds,
      createdTickets,
    };
  });

  if (isZeroAmount) {
    return {
      status: 'CONFIRMED' as const,
      checkoutOrderId: txResult.order.id,
      orderNumber: txResult.order.orderNumber,
      amount: 0,
      breakdown,
      tickets: txResult.createdTickets,
      razorpayOrder: null,
    };
  }

  // Step 2: Paid order -> Create Razorpay Order on server
  const amountPaise = Math.round(breakdown.totalAmount * 100);
  const idempotencyKey =
    rawInput.idempotencyKey || `cart_${txResult.order.id}_${Date.now()}`;

  let rzpOrderId = `order_local_${randomBytes(8).toString('hex')}`;
  let rzpCurrency = 'INR';

  try {
    const rzpOrder = await razorpay.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt: txResult.order.orderNumber,
      notes: {
        checkoutOrderId: txResult.order.id,
        orderNumber: txResult.order.orderNumber,
        userId: user.id,
        participantCategory: category,
      },
    });
    rzpOrderId = rzpOrder.id;
    rzpCurrency = rzpOrder.currency;
  } catch (err) {
    if (process.env.NODE_ENV === 'production') {
      throw err;
    }
    console.warn('Razorpay API unavailable in local environment; using signed local test order:', err);
  }

  await prisma.payment.create({
    data: {
      checkoutOrderId: txResult.order.id,
      registrationId: txResult.createdRegistrationIds[0] ?? null,
      userId: user.id,
      amount: breakdown.totalAmount,
      currency: rzpCurrency,
      status: PaymentStatus.PENDING,
      provider: 'RAZORPAY',
      providerOrderId: rzpOrderId,
      idempotencyKey,
      metadata: {
        orderNumber: txResult.order.orderNumber,
        breakdown,
      } as unknown as Prisma.InputJsonValue,
    },
  });

  return {
    status: 'PAYMENT_REQUIRED' as const,
    checkoutOrderId: txResult.order.id,
    orderNumber: txResult.order.orderNumber,
    amount: breakdown.totalAmount,
    breakdown,
    tickets: [],
    razorpayOrder: {
      id: rzpOrderId,
      amount: amountPaise,
      currency: rzpCurrency,
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || '',
    },
  };
}

export async function markCheckoutPaymentFailed(params: {
  checkoutOrderId?: string;
  razorpayOrderId?: string;
  reason?: string;
  cancelled?: boolean;
}) {
  const payment = params.razorpayOrderId
    ? await prisma.payment.findUnique({ where: { providerOrderId: params.razorpayOrderId } })
    : params.checkoutOrderId
    ? await prisma.payment.findFirst({
        where: { checkoutOrderId: params.checkoutOrderId },
        orderBy: { createdAt: 'desc' },
      })
    : null;

  const targetOrderId = params.checkoutOrderId || payment?.checkoutOrderId;

  await prisma.$transaction(async (tx) => {
    if (payment && payment.status === PaymentStatus.PENDING) {
      await tx.payment.update({
        where: { id: payment.id },
        data: {
          status: PaymentStatus.FAILED,
          failureReason:
            params.reason || (params.cancelled ? 'Cancelled by participant' : 'Payment failed'),
        },
      });
    }

    if (targetOrderId) {
      const order = await tx.checkoutOrder.findUnique({ where: { id: targetOrderId } });
      if (order && order.status === CheckoutStatus.PENDING_PAYMENT) {
        await tx.checkoutOrder.update({
          where: { id: order.id },
          data: {
            status: params.cancelled ? CheckoutStatus.CANCELLED : CheckoutStatus.FAILED,
          },
        });
      }

      // Release PENDING registrations back to CANCELLED (only PENDING ones; never touch CONFIRMED)
      await tx.registration.updateMany({
        where: {
          checkoutOrderId: targetOrderId,
          status: RegistrationStatus.PENDING,
        },
        data: {
          status: RegistrationStatus.CANCELLED,
        },
      });
    }
  });
}
