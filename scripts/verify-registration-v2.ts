import 'dotenv/config';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';
import {
  DEFAULT_REGISTRATION_POLICY,
  evaluateParticipantEligibility,
  normalizeParticipantCategory,
} from '@/features/registration/policy';
import { calculateCartBreakdown } from '@/features/registration/pricing';
import {
  submitCollegeIdProof,
  submitIctAlumniVerification,
  reviewParticipantVerification,
} from '@/features/verification/service';
import {
  createCartCheckoutOrder,
  markCheckoutPaymentFailed,
  CheckoutValidationError,
} from '@/features/registration/checkout-service';
import { fulfillPayment } from '@/features/payments/service';
import {
  performAtomicCheckIn,
  inspectTicketForScanner,
} from '@/features/tickets/check-in-service';
import { ParticipantCategory, TicketStatus, UserRole } from '@prisma/client';

const PREFIX = `v2test_${Date.now()}`;
const BEFORE_DEC1 = new Date('2026-11-30T23:59:00+05:30');
const AFTER_DEC1 = new Date('2026-12-01T00:05:00+05:30');

// Minimal valid 1x1 PNG buffer
const TINY_PNG = Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082',
  'hex'
);

async function main() {
  console.log('Running MANZAR 21.0 Registration V2 Domain & Integration Tests...');
  const hash = await bcrypt.hash('TestPass#123', 10);

  const createdUserIds: string[] = [];
  const createdEventSlugs = [
    'bandwars',
    'open-mic',
    'fashion-show',
    'street-dance-battle',
    'belladonna-pageant',
    'dance-competition',
    'mingle-matrix',
    'instrumentals',
    'cine-maa',
    'e-clash',
  ];

  async function makeUser(suffix: string, role: UserRole = UserRole.STUDENT, category?: ParticipantCategory) {
    const email = `${PREFIX}_${suffix}@v2test.manzar.local`;
    const u = await prisma.user.create({
      data: {
        email,
        name: `Test ${suffix}`,
        phone: '9876543210',
        passwordHash: hash,
        role,
        participantCategory: category ?? null,
      },
    });
    createdUserIds.push(u.id);
    return u;
  }

  try {
    // ── Pure Policy & Pricing Unit Assertions (Scenarios 1-13 & 18) ──
    const policy = DEFAULT_REGISTRATION_POLICY;

    // 1. ICT student eligible event -> Allowed
    assert.equal(
      evaluateParticipantEligibility({
        category: ParticipantCategory.ICT_STUDENT,
        eventSlug: 'open-mic',
        policy,
        now: BEFORE_DEC1,
      }).allowed,
      true,
      'ICT student should be allowed for Open Mic in Phase 1'
    );

    // 2. ICT student Fashion Show -> Blocked
    const ictFashion = evaluateParticipantEligibility({
      category: ParticipantCategory.ICT_STUDENT,
      eventSlug: 'fashion-show',
      policy,
      now: AFTER_DEC1,
    });
    assert.equal(ictFashion.allowed, false, 'ICT student must be blocked from Fashion Show');
    assert.equal(ictFashion.code, 'ICT_FASHION_SHOW_BLOCKED');

    // 3. ICT student Group Dance -> Blocked (Solo Dance allowed)
    assert.equal(
      evaluateParticipantEligibility({
        category: ParticipantCategory.ICT_STUDENT,
        eventSlug: 'dance-competition',
        subCategory: 'SOLO',
        teamSize: 1,
        policy,
        now: BEFORE_DEC1,
      }).allowed,
      true,
      'ICT student Solo Dance should be allowed'
    );
    const ictGroupDance = evaluateParticipantEligibility({
      category: ParticipantCategory.ICT_STUDENT,
      eventSlug: 'dance-competition',
      subCategory: 'GROUP',
      teamSize: 6,
      policy,
      now: AFTER_DEC1,
    });
    assert.equal(ictGroupDance.allowed, false, 'ICT student must be blocked from Group Dance');
    assert.equal(ictGroupDance.code, 'ICT_GROUP_DANCE_BLOCKED');

    // 4. External student before Dec 1 -> Blocked
    const extBefore = evaluateParticipantEligibility({
      category: ParticipantCategory.OTHER_COLLEGE,
      eventSlug: 'open-mic',
      policy,
      now: BEFORE_DEC1,
    });
    assert.equal(extBefore.allowed, false);
    assert.equal(extBefore.code, 'PHASE2_LOCKED');

    // 5. External student from Dec 1 -> Allowed
    assert.equal(
      evaluateParticipantEligibility({
        category: ParticipantCategory.OTHER_COLLEGE,
        eventSlug: 'open-mic',
        policy,
        now: AFTER_DEC1,
      }).allowed,
      true
    );

    // 7 & 8. Strict ICT Alumni eligibility
    assert.equal(normalizeParticipantCategory('other_alumni').valid, false);
    const nonIctAlum = evaluateParticipantEligibility({
      category: ParticipantCategory.ICT_ALUMNI,
      declaredAlumniInstitution: 'VJTI Mumbai',
      policy,
      now: AFTER_DEC1,
    });
    assert.equal(nonIctAlum.allowed, false);
    assert.equal(nonIctAlum.code, 'NON_ICT_ALUMNI_BLOCKED');

    assert.equal(
      evaluateParticipantEligibility({
        category: ParticipantCategory.ICT_ALUMNI,
        declaredAlumniInstitution: 'ICT Mumbai',
        policy,
        now: AFTER_DEC1,
      }).allowed,
      true
    );

    // 9, 10, 11, 12, 13. Pricing & Manzar Night Discounts
    const makeCompItems = (n: number) =>
      createdEventSlugs.slice(0, n).map((slug, idx) => ({
        eventId: `id_${idx}`,
        slug,
        title: slug,
        isTeamEvent: false,
        participantCount: 1,
        unitPrice: slug === 'open-mic' ? 59 : slug === 'cine-maa' ? 49 : 0,
      }));

    const tier4 = calculateCartBreakdown({
      participantCategory: ParticipantCategory.OTHER_COLLEGE,
      priorPaidCompetitions: 0,
      selectedCompetitions: makeCompItems(4),
      includeManzarNight: true,
      policy,
    });
    assert.equal(tier4.manzarNightFinalPrice, 750, '4 competitions -> Manzar Night ₹750');

    const tier5 = calculateCartBreakdown({
      participantCategory: ParticipantCategory.OTHER_COLLEGE,
      priorPaidCompetitions: 0,
      selectedCompetitions: makeCompItems(5),
      includeManzarNight: true,
      policy,
    });
    assert.equal(tier5.manzarNightFinalPrice, 500, '5 competitions -> Manzar Night ₹500');
    assert.equal(tier5.manzarNightDiscount, 250);

    const tier10 = calculateCartBreakdown({
      participantCategory: ParticipantCategory.ICT_ALUMNI,
      priorPaidCompetitions: 0,
      selectedCompetitions: makeCompItems(10),
      includeManzarNight: true,
      policy,
    });
    assert.equal(tier10.manzarNightFinalPrice, 400, '10 competitions -> Manzar Night ₹400');
    assert.equal(tier10.manzarNightDiscount, 350);

    const ictNight = calculateCartBreakdown({
      participantCategory: ParticipantCategory.ICT_STUDENT,
      priorPaidCompetitions: 0,
      selectedCompetitions: [{
        eventId: 'id_om',
        slug: 'open-mic',
        title: 'Open Mic',
        isTeamEvent: false,
        participantCount: 1,
        unitPrice: 59,
      }],
      includeManzarNight: true,
      policy,
    });
    assert.equal(ictNight.manzarNightFinalPrice, 0, 'ICT student Manzar Night must be FREE');
    assert.equal(ictNight.competitionsSubtotal, 59, 'ICT student competition fee still applies');
    assert.equal(ictNight.totalAmount, 59);

    // ── Live DB Transactional Integration Tests ──
    const ictStudent = await makeUser('ict1', UserRole.STUDENT, ParticipantCategory.ICT_STUDENT);
    const extStudent = await makeUser('ext1', UserRole.STUDENT, ParticipantCategory.OTHER_COLLEGE);
    const ictAlumUser = await makeUser('alum1', UserRole.STUDENT, ParticipantCategory.ICT_ALUMNI);
    const nonIctAlumUser = await makeUser('alum_other', UserRole.STUDENT);
    const adminUser = await makeUser('admin1', UserRole.ADMIN);
    const coordAssigned = await makeUser('coord_assigned', UserRole.COORDINATOR);
    const coordOther = await makeUser('coord_other', UserRole.COORDINATOR);

    const openMicEvent = await prisma.event.findUniqueOrThrow({ where: { slug: 'open-mic' } });
    const bandwarsEvent = await prisma.event.findUniqueOrThrow({ where: { slug: 'bandwars' } });
    await prisma.coordinatorEventAssignment.create({
      data: { userId: coordAssigned.id, eventId: bandwarsEvent.id },
    });

    // Scenario 6: External student without College ID -> Blocked
    await assert.rejects(
      () =>
        createCartCheckoutOrder(
          extStudent.id,
          {
            participantCategory: 'OTHER_COLLEGE',
            instituteName: 'VJTI Mumbai',
            leaderContact: { name: extStudent.name, phone: '9876543210' },
            items: [{ slug: 'open-mic', teammates: [] }],
            includeManzarNight: true,
          },
          { nowOverride: AFTER_DEC1 }
        ),
      (err: unknown) => err instanceof CheckoutValidationError && err.code === 'VERIFICATION_REQUIRED'
    );

    // Upload valid College ID -> status PENDING_VERIFICATION -> allowed to check out, admin verifies
    await submitCollegeIdProof({
      userId: extStudent.id,
      buffer: TINY_PNG,
      fileName: 'vjti-id.png',
      mimeType: 'image/png',
      instituteName: 'VJTI Mumbai',
    });

    // Scenario 8 (DB): Alumni of other institution -> Rejected on verification submit
    await assert.rejects(() =>
      submitIctAlumniVerification({
        userId: nonIctAlumUser.id,
        graduationYear: 2020,
        department: 'Mechanical',
        rollOrRef: 'OTHER-123',
        declaredInstitution: 'COEP Pune',
      })
    );

    // Scenario 7 (DB): ICT Alumnus verification -> Pending -> Admin verifies
    await submitIctAlumniVerification({
      userId: ictAlumUser.id,
      graduationYear: 2020,
      department: 'Chemical Engineering',
      degree: 'B.Chem.Engg',
      rollOrRef: 'ICT-2020-881',
      declaredInstitution: 'ICT Mumbai',
      file: { buffer: TINY_PNG, fileName: 'ict-degree.png', mimeType: 'image/png' },
    });
    await reviewParticipantVerification({
      targetUserId: ictAlumUser.id,
      reviewerId: adminUser.id,
      decision: 'VERIFIED',
      notes: 'Matched 2020 alumni directory',
    });

    // Scenario 18: Manipulated frontend discount rejected server-side!
    await assert.rejects(
      () =>
        createCartCheckoutOrder(
          extStudent.id,
          {
            participantCategory: 'OTHER_COLLEGE',
            instituteName: 'VJTI Mumbai',
            leaderContact: { name: extStudent.name, phone: '9876543210' },
            items: [{ slug: 'open-mic', teammates: [] }],
            includeManzarNight: true,
            clientExpectedTotal: 459, // trying to spoof ₹500 Manzar Night discount with only 1 competition
          },
          { nowOverride: AFTER_DEC1 }
        ),
      (err: unknown) =>
        err instanceof CheckoutValidationError && err.code === 'AMOUNT_MANIPULATION_REJECTED'
    );

    // Scenario 17: Failed payment -> No confirmed paid registration / no valid QR
    const pendingPaid = await createCartCheckoutOrder(
      extStudent.id,
      {
        participantCategory: 'OTHER_COLLEGE',
        instituteName: 'VJTI Mumbai',
        leaderContact: { name: extStudent.name, phone: '9876543210' },
        items: [{ slug: 'open-mic', teammates: [] }],
        includeManzarNight: true,
        clientExpectedTotal: 59 + 750,
      },
      { nowOverride: AFTER_DEC1 }
    );
    assert.equal(pendingPaid.status, 'PAYMENT_REQUIRED');
    assert.equal(pendingPaid.tickets.length, 0);
    await markCheckoutPaymentFailed({
      checkoutOrderId: pendingPaid.checkoutOrderId,
      razorpayOrderId: pendingPaid.razorpayOrder!.id,
      reason: 'Simulated payment decline',
    });
    const extTicketsAfterFail = await prisma.ticket.count({
      where: { registration: { userId: extStudent.id } },
    });
    assert.equal(extTicketsAfterFail, 0, 'Failed payment must not issue any QR pass');

    // Now test successful webhook/payment fulfillment on a fresh paid checkout for ICT student (Open Mic ₹59 + Free Manzar Night)
    const ictPaidOrder = await createCartCheckoutOrder(
      ictStudent.id,
      {
        participantCategory: 'ICT_STUDENT',
        leaderContact: { name: ictStudent.name, phone: '9876543210' },
        items: [
          { slug: 'open-mic', teammates: [] },
          { slug: 'dance-competition', subCategory: 'SOLO', teammates: [] },
        ],
        includeManzarNight: true,
        clientExpectedTotal: 59,
      },
      { nowOverride: BEFORE_DEC1 }
    );
    assert.equal(ictPaidOrder.status, 'PAYMENT_REQUIRED');
    assert.equal(ictPaidOrder.amount, 59);
    const fulfilled = await fulfillPayment({
      razorpayOrderId: ictPaidOrder.razorpayOrder!.id,
      razorpayPaymentId: `pay_test_${Date.now()}`,
      amountPaid: 59,
      source: 'TEST_VERIFY',
    });
    assert.equal(fulfilled.status, 'FULFILLED');
    // Independent event registration records + QRs for Open Mic, Dance Solo, and Manzar Night!
    const ictTickets = await prisma.ticket.findMany({
      where: { registration: { checkoutOrderId: ictPaidOrder.checkoutOrderId } },
      include: { registration: { include: { event: true } } },
    });
    assert.equal(ictTickets.length, 3, 'Participant gets independent QR per event + Manzar Night');
    assert.equal(new Set(ictTickets.map((t) => t.ticketCode)).size, 3);

    // Scenario 14: Group registration (Bandwars, 3 members) -> 3 separate individual QRs!
    const bandOrder = await createCartCheckoutOrder(
      ictAlumUser.id,
      {
        participantCategory: 'ICT_ALUMNI',
        declaredAlumniInstitution: 'ICT Mumbai',
        leaderContact: { name: ictAlumUser.name, phone: '9876543210' },
        items: [
          {
            slug: 'bandwars',
            teamName: `Prism Echo ${PREFIX}`,
            teammates: [
              {
                name: 'Teammate One',
                email: `${PREFIX}_tm1@v2test.manzar.local`,
                phone: '9811111111',
                college: 'ICT Mumbai',
              },
              {
                name: 'Teammate Two',
                email: `${PREFIX}_tm2@v2test.manzar.local`,
                phone: '9822222222',
                college: 'ICT Mumbai',
              },
            ],
          },
        ],
        includeManzarNight: false,
      },
      { nowOverride: AFTER_DEC1 }
    );
    assert.equal(bandOrder.status, 'CONFIRMED');
    assert.equal(bandOrder.tickets.length, 3, 'Every teammate + leader receives individual QR');
    const bandTickets = await prisma.ticket.findMany({
      where: { registration: { checkoutOrderId: bandOrder.checkoutOrderId } },
      include: { registration: { include: { user: true, team: true } } },
    });
    assert.equal(bandTickets.length, 3);
    assert.equal(new Set(bandTickets.map((t) => t.registration.userId)).size, 3);
    assert.equal(new Set(bandTickets.map((t) => t.registration.teamId)).size, 1);

    // Track generated teammate users for cleanup
    for (const bt of bandTickets) {
      if (!createdUserIds.includes(bt.registration.userId)) {
        createdUserIds.push(bt.registration.userId);
      }
    }

    // Coordinator Isolation + Duplicate Check-In Blocking (Scenario 16)
    const sampleTicket = bandTickets[0];
    const unauthScan = await inspectTicketForScanner(sampleTicket.ticketCode, {
      userId: coordOther.id,
      role: UserRole.COORDINATOR,
    });
    assert.equal(unauthScan.status, 'UNAUTHORIZED_EVENT', 'Coordinator must only scan assigned events');

    const validInspect = await inspectTicketForScanner(sampleTicket.ticketCode, {
      userId: coordAssigned.id,
      role: UserRole.COORDINATOR,
    });
    assert.equal(validInspect.status, 'VALID');

    // Concurrent check-in test: 2 simultaneous scans of same QR -> exactly 1 SUCCESS, 1 ALREADY_CHECKED_IN!
    const [scanA, scanB] = await Promise.all([
      performAtomicCheckIn(sampleTicket.ticketCode, {
        userId: coordAssigned.id,
        role: UserRole.COORDINATOR,
      }),
      performAtomicCheckIn(sampleTicket.ticketCode, {
        userId: coordAssigned.id,
        role: UserRole.COORDINATOR,
      }),
    ]);
    const outcomes = [scanA.status, scanB.status].sort();
    assert.deepEqual(
      outcomes,
      ['ALREADY_CHECKED_IN', 'SUCCESS'],
      'Concurrent scan must allow exactly 1 entry and block duplicate atomically'
    );

    // Verify CheckInAttempt recorded DUPLICATE_BLOCKED
    const dupAttempts = await prisma.checkInAttempt.count({
      where: { ticketId: sampleTicket.id, outcome: 'DUPLICATE_BLOCKED' },
    });
    assert.equal(dupAttempts, 1);

    console.log('ALL_V2_DOMAIN_AND_DB_TESTS_PASSED');
  } finally {
    // Clean up ONLY test records created by this test run
    if (createdUserIds.length > 0) {
      await prisma.checkInAttempt.deleteMany({
        where: {
          OR: [
            { scannerId: { in: createdUserIds } },
            { ticket: { registration: { userId: { in: createdUserIds } } } },
          ],
        },
      });
      await prisma.auditLog.deleteMany({
        where: { performedBy: { in: createdUserIds } },
      });
      await prisma.ticket.deleteMany({
        where: { registration: { userId: { in: createdUserIds } } },
      });
      await prisma.payment.deleteMany({
        where: { userId: { in: createdUserIds } },
      });
      await prisma.registration.deleteMany({
        where: { userId: { in: createdUserIds } },
      });
      await prisma.teamMember.deleteMany({
        where: { userId: { in: createdUserIds } },
      });
      await prisma.team.deleteMany({
        where: { leaderId: { in: createdUserIds } },
      });
      await prisma.checkoutOrder.deleteMany({
        where: { userId: { in: createdUserIds } },
      });
      await prisma.coordinatorEventAssignment.deleteMany({
        where: { userId: { in: createdUserIds } },
      });
      await prisma.user.deleteMany({
        where: { id: { in: createdUserIds } },
      });
    }
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error('TEST_FAILED:', err);
  process.exit(1);
});
