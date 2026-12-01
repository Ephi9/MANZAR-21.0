import { prisma } from '@/lib/db';
import { UserRole, TicketStatus, EventStatus } from '@prisma/client';

export async function getAdminStats() {
  try {
    const [totalStudents, totalEvents, totalRegistrations, successfulPayments, checkInsCount, ticketsIssued, pendingPayments, confirmedRegistrations, merchByStatus] = await Promise.all([
      prisma.user.count(), // totalUsers
      prisma.event.count(), // totalEvents
      prisma.registration.count(), // totalRegistrations
      prisma.payment.aggregate({ _sum: { amount: true }, where: { status: 'SUCCEEDED' } }), // revenue
      prisma.ticket.count({ where: { status: TicketStatus.CHECKED_IN } }), // checkInsCount
      prisma.ticket.count(), // ticketsIssued
      prisma.payment.count({ where: { status: 'PENDING' } }), // pendingPayments
      prisma.registration.count({ where: { status: 'CONFIRMED' } }), // confirmedRegistrations
      prisma.merchOrder.groupBy({ by: ['status'], _count: { _all: true } }),
    ]);
    
    return {
      available: true,
      merchOrders: merchByStatus.reduce((total, group) => total + group._count._all, 0),
      pendingMerchOrders: merchByStatus.find((group) => group.status === 'PENDING')?._count._all ?? 0,
      totalUsers: totalStudents || 0,
      totalEvents: totalEvents || 0,
      totalRegistrations: totalRegistrations || 0,
      revenue: Number(successfulPayments._sum.amount || 0),
      checkInsCount: checkInsCount || 0,
      ticketsIssued: ticketsIssued || 0,
      pendingPayments: pendingPayments || 0,
      confirmedRegistrations: confirmedRegistrations || 0
    };
  } catch (err) {
    console.warn('Admin overview counts unavailable', err instanceof Error ? err.name : 'DatabaseError');
    return { available: false, merchOrders: 0, pendingMerchOrders: 0, totalUsers: 0, totalEvents: 0, totalRegistrations: 0, revenue: 0, checkInsCount: 0, ticketsIssued: 0, pendingPayments: 0, confirmedRegistrations: 0 };
  }
}

export async function getRecentRegistrations(limit: number = 5) {
  try {
    return await prisma.registration.findMany({
      take: limit,
      include: {
        user: { select: { name: true, email: true } },
        event: { select: { title: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
  } catch (err) {
    return [];
  }
}

export async function getRecentCheckIns(limit: number = 5) {
  try {
    return await prisma.ticket.findMany({
      take: limit,
      where: { status: TicketStatus.CHECKED_IN },
      include: {
        registration: {
          include: {
            user: { select: { name: true, email: true } },
            event: { select: { title: true } }
          }
        },
        checkedInBy: { select: { name: true } }
      },
      orderBy: { checkedInAt: 'desc' }
    });
  } catch (err) {
    return [];
  }
}

export async function getRegistrationsAdmin(filters?: { eventId?: string, status?: any, search?: string }) {
  try {
    const where: any = {};
    if (filters?.eventId) where.eventId = filters.eventId;
    if (filters?.status) where.status = filters.status;
    if (filters?.search) {
      where.OR = [
        { user: { name: { contains: filters.search, mode: 'insensitive' } } },
        { user: { email: { contains: filters.search, mode: 'insensitive' } } }
      ];
    }

    return await prisma.registration.findMany({
      where,
      include: {
        user: { select: { name: true, email: true, phone: true, college: true } },
        event: { select: { title: true, slug: true, registrationFee: true } },
        team: { select: { name: true, code: true } },
        tickets: true,
        payments: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  } catch (err) {
    console.warn('DB not connected during prerender:', err);
    return [];
  }
}

export async function getPaymentsAdmin() {
  try {
    return await prisma.payment.findMany({
      include: {
        user: { select: { name: true, email: true } },
        registration: { include: { event: { select: { title: true } } } },
      },
      orderBy: { createdAt: 'desc' },
    });
  } catch (err) {
    console.warn('DB not connected during prerender:', err);
    return [];
  }
}

export async function getMerchOrdersAdmin() {
  try {
    return await prisma.merchOrder.findMany({
      include: {
        user: { select: { name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  } catch (err) {
    console.warn('DB not connected during prerender:', err);
    return [];
  }
}

export async function updateMerchOrderStatusAdmin(id: string, status: unknown, actorId: string) {
  const { updateMerchOrderStatus } = await import('@/features/merch/service');
  return updateMerchOrderStatus(id, status, actorId);
}

export async function getAuditLogsAdmin(limit: number = 100) {
  try {
    return await prisma.auditLog.findMany({
      include: {
        user: { select: { name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  } catch (err) {
    console.warn('DB not connected during prerender:', err);
    return [];
  }
}

export async function getUsersAdmin() {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        college: true,
        role: true,
        createdAt: true,
        _count: { select: { registrations: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone || 'N/A',
      college: u.college || 'ICT Mumbai',
      role: u.role,
      registrationCount: u._count.registrations,
      createdAt: u.createdAt,
    }));
  } catch (err) {
    console.warn('DB not connected during prerender:', err);
    return [];
  }
}

export async function getAllEventsAdmin() {
  try {
    return await prisma.event.findMany({
      include: {
        category: true,
        coordinator: { select: { name: true, email: true } },
        _count: { select: { registrations: true } },
      },
      orderBy: { startDate: 'asc' },
    });
  } catch (err) {
    console.warn('DB not connected during prerender:', err);
    return [];
  }
}

export async function getEventByIdAdmin(id: string) {
  try {
    return await prisma.event.findUnique({
      where: { id },
      include: {
        category: true,
        theme: true,
      },
    });
  } catch (err) {
    console.warn('DB error fetching event by id:', err);
    return null;
  }
}

export async function getAllCategoriesAdmin() {
  try {
    return await prisma.eventCategory.findMany({
      orderBy: { sortOrder: 'asc' },
    });
  } catch (err) {
    console.warn('DB error fetching categories:', err);
    return [];
  }
}

export async function createEventAdmin(data: any) {
  const { theme, ...eventData } = data;
  const created = await prisma.event.create({ data: eventData });

  if (theme) {
    await prisma.eventTheme.create({
      data: {
        eventId: created.id,
        accentColor: theme.accentColor || '#6366f1',
        coverImage: theme.coverImage || eventData.coverImage,
        backgroundStyle: theme.backgroundStyle || 'gradient',
        typographyStyle: theme.typographyStyle || 'cinematic',
      },
    });
  }

  return created;
}

export async function updateEventAdmin(id: string, data: any) {
  const { theme, ...eventData } = data;
  const updated = await prisma.event.update({
    where: { id },
    data: {
      ...eventData,
      version: { increment: 1 },
    },
  });

  if (theme) {
    await prisma.eventTheme.upsert({
      where: { eventId: id },
      update: {
        accentColor: theme.accentColor,
        coverImage: theme.coverImage || eventData.coverImage,
        backgroundStyle: theme.backgroundStyle,
        typographyStyle: theme.typographyStyle,
      },
      create: {
        eventId: id,
        accentColor: theme.accentColor || '#6366f1',
        coverImage: theme.coverImage || eventData.coverImage,
        backgroundStyle: theme.backgroundStyle || 'gradient',
        typographyStyle: theme.typographyStyle || 'cinematic',
      },
    });
  }

  return updated;
}

export async function deleteEventAdmin(id: string) {
  return prisma.event.update({ where: { id }, data: { status: 'CANCELLED' } });
}

export async function exportRegistrationsCSV(eventId?: string) {
  const registrations = await getRegistrationsAdmin(eventId ? { eventId } : {});
  
  if (!registrations || registrations.length === 0) {
    return "ID,Name,Email,Phone,College,Event,Status,Amount,Date\n";
  }

  const header = "ID,Name,Email,Phone,College,Event,Status,Amount,Date\n";
  const rows = registrations.map(r => {
    const name = `"${(r.user?.name || '').replace(/"/g, '""')}"`;
    const email = `"${(r.user?.email || '').replace(/"/g, '""')}"`;
    const phone = `"${(r.user?.phone || '').replace(/"/g, '""')}"`;
    const college = `"${(r.user?.college || '').replace(/"/g, '""')}"`;
    const eventName = `"${(r.event?.title || '').replace(/"/g, '""')}"`;
    const amount = r.payments?.[0]?.amount?.toString() || "0";
    
    return `${r.id},${name},${email},${phone},${college},${eventName},${r.status},${amount},${r.createdAt.toISOString()}`;
  }).join("\n");

  return header + rows;
}

export async function getDashboardChartData() {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const registrations = await prisma.registration.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true }
    });
    
    // Aggregate by day
    const countsByDay = registrations.reduce((acc: any, reg) => {
      const date = reg.createdAt.toISOString().split('T')[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {});
    
    return Object.keys(countsByDay).sort((a, b) => a.localeCompare(b)).map(date => ({
      date,
      count: countsByDay[date]
    }));
  } catch (err) {
    return [];
  }
}

export async function updateUserRole(userId: string, newRole: UserRole) {
  return await prisma.user.update({
    where: { id: userId },
    data: { role: newRole }
  });
}


export async function updateEventStatusAdmin(id: string, status: EventStatus) {
  return await prisma.event.update({
    where: { id },
    data: {
      status,
      version: { increment: 1 }
    }
  });
}

export async function updateEventScheduleAdmin(id: string, data: { startDate?: Date; endDate?: Date; venue?: string | null }) {
  return await prisma.event.update({
    where: { id },
    data: {
      ...(data.startDate && { startDate: data.startDate }),
      ...(data.endDate && { endDate: data.endDate }),
      ...(data.venue !== undefined && { venue: data.venue }),
      version: { increment: 1 }
    }
  });
}

export async function getAnnouncementsAdmin() {
  try {
    return await prisma.announcement.findMany({
      orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }]
    });
  } catch (err) {
    console.warn('DB error fetching announcements:', err);
    return [];
  }
}

export async function createAnnouncementAdmin(data: {
  title: string;
  content: string;
  priority?: number;
  active?: boolean;
  expiresAt?: Date | null;
}) {
  return await prisma.announcement.create({
    data: {
      title: data.title,
      content: data.content,
      priority: data.priority ?? 0,
      active: data.active ?? true,
      expiresAt: data.expiresAt ?? null
    }
  });
}

export async function updateAnnouncementAdmin(
  id: string,
  data: Partial<{
    title: string;
    content: string;
    priority: number;
    active: boolean;
    expiresAt: Date | null;
  }>
) {
  return await prisma.announcement.update({
    where: { id },
    data
  });
}

export async function deleteAnnouncementAdmin(id: string) {
  return await prisma.announcement.delete({
    where: { id }
  });
}

export async function getSiteContentListAdmin() {
  try {
    return await prisma.siteContent.findMany({
      orderBy: { updatedAt: 'desc' }
    });
  } catch (err) {
    console.warn('DB error fetching site content:', err);
    return [];
  }
}

export async function getSiteContentByKeyAdmin(key: string) {
  try {
    return await prisma.siteContent.findUnique({
      where: { key }
    });
  } catch (err) {
    console.warn('DB error fetching site content by key:', err);
    return null;
  }
}

export async function upsertSiteContentAdmin(key: string, value: any, updatedBy?: string) {
  return await prisma.siteContent.upsert({
    where: { key },
    create: { key, value, updatedBy },
    update: { value, updatedBy }
  });
}

export async function deleteSiteContentAdmin(idOrKey: string) {
  return await prisma.siteContent.deleteMany({
    where: {
      OR: [{ id: idOrKey }, { key: idOrKey }],
      NOT: { key: { startsWith: 'merch_backup_order_' } },
    }
  });
}
