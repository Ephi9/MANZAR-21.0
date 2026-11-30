import { prisma } from '@/lib/db';

export async function getRegistrationsExtendedAdmin(filters?: {
  eventId?: string;
  eventIds?: string[] | null;
  status?: any;
  search?: string;
}) {
  try {
    const where: any = {};
    if (filters?.eventId) {
      where.eventId = filters.eventId;
    } else if (filters?.eventIds) {
      where.eventId = { in: filters.eventIds };
    }
    if (filters?.status) where.status = filters.status;
    if (filters?.search) {
      where.OR = [
        { user: { name: { contains: filters.search, mode: 'insensitive' } } },
        { user: { email: { contains: filters.search, mode: 'insensitive' } } },
        { user: { college: { contains: filters.search, mode: 'insensitive' } } },
        { instituteName: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    return await prisma.registration.findMany({
      where,
      include: {
        user: {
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
            collegeIdProofUrl: true,
            alumniGraduationYear: true,
            alumniDepartment: true,
            alumniDegree: true,
            alumniRollOrRef: true,
            alumniProofName: true,
            alumniProofUrl: true,
            verificationNotes: true,
          },
        },
        event: {
          select: {
            id: true,
            title: true,
            slug: true,
            registrationFee: true,
            isTeamEvent: true,
          },
        },
        team: {
          select: {
            id: true,
            name: true,
            code: true,
            subCategory: true,
            leaderId: true,
            leader: { select: { name: true, email: true } },
            members: {
              select: {
                userId: true,
                role: true,
                name: true,
                email: true,
                college: true,
              },
            },
          },
        },
        checkoutOrder: {
          select: {
            id: true,
            orderNumber: true,
            status: true,
            totalAmount: true,
            manzarNightFinalPrice: true,
            manzarNightDiscount: true,
          },
        },
        tickets: {
          include: {
            checkedInBy: { select: { name: true } },
          },
        },
        payments: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  } catch (err) {
    console.warn('DB error fetching extended registrations:', err);
    return [];
  }
}

export async function getRegistrationAnalyticsAdmin(allowedEventIds?: string[] | null) {
  try {
    const regWhere: any = allowedEventIds ? { eventId: { in: allowedEventIds } } : {};
    const attemptWhere: any = allowedEventIds ? { eventId: { in: allowedEventIds } } : {};

    const [regs, checkInAttempts] = await Promise.all([
      prisma.registration.findMany({
        where: regWhere,
        select: {
          id: true,
          status: true,
          participantCategory: true,
          verificationStatus: true,
          isManzarNight: true,
          feeAmount: true,
          event: { select: { id: true, title: true, slug: true } },
          tickets: { select: { status: true } },
        },
      }),
      prisma.checkInAttempt.findMany({
        where: attemptWhere,
        select: { eventId: true, outcome: true },
      }),
    ]);

    const categoryCounts = { ICT_STUDENT: 0, OTHER_COLLEGE: 0, ICT_ALUMNI: 0, LEGACY: 0 };
    const verificationCounts = { PENDING_VERIFICATION: 0, VERIFIED: 0, REJECTED: 0 };
    const manzarNightStats = {
      totalPasses: 0,
      freeIctPasses: 0,
      paidFull750: 0,
      paidTier500: 0,
      paidTier400: 0,
      revenue: 0,
    };
    const eventStatsMap = new Map<
      string,
      {
        eventId: string;
        title: string;
        slug: string;
        total: number;
        confirmed: number;
        checkedIn: number;
        duplicateAttempts: number;
      }
    >();

    for (const r of regs) {
      if (r.participantCategory === 'ICT_STUDENT') categoryCounts.ICT_STUDENT++;
      else if (r.participantCategory === 'OTHER_COLLEGE') categoryCounts.OTHER_COLLEGE++;
      else if (r.participantCategory === 'ICT_ALUMNI') categoryCounts.ICT_ALUMNI++;
      else categoryCounts.LEGACY++;

      if (r.verificationStatus === 'PENDING_VERIFICATION') verificationCounts.PENDING_VERIFICATION++;
      else if (r.verificationStatus === 'VERIFIED') verificationCounts.VERIFIED++;
      else if (r.verificationStatus === 'REJECTED') verificationCounts.REJECTED++;

      const cur = eventStatsMap.get(r.event.id) || {
        eventId: r.event.id,
        title: r.event.title,
        slug: r.event.slug,
        total: 0,
        confirmed: 0,
        checkedIn: 0,
        duplicateAttempts: 0,
      };
      cur.total++;
      if (r.status === 'CONFIRMED') cur.confirmed++;
      if (r.tickets.some((t) => t.status === 'CHECKED_IN')) cur.checkedIn++;
      eventStatsMap.set(r.event.id, cur);

      if ((r.isManzarNight || r.event.slug === 'manzar-main-event') && r.status === 'CONFIRMED') {
        manzarNightStats.totalPasses++;
        const fee = Number(r.feeAmount || 0);
        manzarNightStats.revenue += fee;
        if (fee === 0) manzarNightStats.freeIctPasses++;
        else if (fee >= 750) manzarNightStats.paidFull750++;
        else if (fee >= 500) manzarNightStats.paidTier500++;
        else manzarNightStats.paidTier400++;
      }
    }

    let totalDuplicateAttempts = 0;
    for (const a of checkInAttempts) {
      if (a.outcome === 'DUPLICATE_BLOCKED') {
        totalDuplicateAttempts++;
        if (a.eventId && eventStatsMap.has(a.eventId)) {
          eventStatsMap.get(a.eventId)!.duplicateAttempts++;
        }
      }
    }

    return {
      categoryCounts,
      verificationCounts,
      manzarNightStats,
      totalDuplicateAttempts,
      eventStats: Array.from(eventStatsMap.values()).sort((a, b) => b.total - a.total),
    };
  } catch (err) {
    console.warn('Error computing registration analytics:', err);
    return {
      categoryCounts: { ICT_STUDENT: 0, OTHER_COLLEGE: 0, ICT_ALUMNI: 0, LEGACY: 0 },
      verificationCounts: { PENDING_VERIFICATION: 0, VERIFIED: 0, REJECTED: 0 },
      manzarNightStats: {
        totalPasses: 0,
        freeIctPasses: 0,
        paidFull750: 0,
        paidTier500: 0,
        paidTier400: 0,
        revenue: 0,
      },
      totalDuplicateAttempts: 0,
      eventStats: [],
    };
  }
}

export async function exportRegistrationsExtendedCSV(
  eventId?: string,
  allowedEventIds?: string[] | null
) {
  const registrations = await getRegistrationsExtendedAdmin({
    ...(eventId ? { eventId } : {}),
    ...(allowedEventIds ? { eventIds: allowedEventIds } : {}),
  });

  const header =
    "ID,Name,Email,Phone,Category,Institution,Event,SubCategory,Team,Leader,VerificationStatus,RegistrationStatus,PaymentStatus,TicketCode,TicketStatus,FeeAmount,Date\n";
  if (!registrations || registrations.length === 0) {
    return header;
  }

  const esc = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;

  const rows = registrations
    .map((r: any) => {
      const ticket = r.tickets?.[0];
      const paymentStatus =
        r.checkoutOrder?.status === 'PAID' || r.payments?.some((p: any) => p.status === 'SUCCEEDED')
          ? 'PAID'
          : Number(r.feeAmount || 0) === 0 && r.status === 'CONFIRMED'
          ? 'FREE'
          : r.checkoutOrder?.status || r.payments?.[0]?.status || 'PENDING';
      const amount = r.feeAmount?.toString() || r.payments?.[0]?.amount?.toString() || '0';

      return [
        esc(r.id),
        esc(r.user?.name),
        esc(r.user?.email),
        esc(r.user?.phone),
        esc(r.participantCategory || r.user?.participantCategory || r.user?.attendeeType || ''),
        esc(r.instituteName || r.user?.instituteName || r.user?.college),
        esc(r.event?.title),
        esc(r.subCategory || ''),
        esc(r.team?.name || ''),
        esc(r.team?.leader?.name || ''),
        esc(r.verificationStatus || r.user?.verificationStatus || ''),
        esc(r.status),
        esc(paymentStatus),
        esc(ticket?.ticketCode || ''),
        esc(ticket?.status || ''),
        esc(amount),
        esc(r.createdAt.toISOString()),
      ].join(',');
    })
    .join('\n');

  return header + rows;
}
