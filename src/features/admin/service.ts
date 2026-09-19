import { prisma } from '@/lib/db';
import { UserRole, TicketStatus } from '@prisma/client';

export async function getAdminStats() {
  try {
    const [totalStudents, totalEvents, totalRegistrations, successfulPayments, checkInsCount] = await Promise.all([
      prisma.user.count({ where: { role: UserRole.STUDENT } }),
      prisma.event.count(),
      prisma.registration.count(),
      prisma.payment.aggregate({ _sum: { amount: true }, where: { status: 'SUCCEEDED' } }),
      prisma.ticket.count({ where: { status: TicketStatus.CHECKED_IN } }),
    ]);
    
    return {
      totalStudents: totalStudents || 0,
      totalEvents: totalEvents || 0,
      totalRegistrations: totalRegistrations || 0,
      revenue: Number(successfulPayments._sum.amount || 0),
      checkInsCount: checkInsCount || 0,
    };
  } catch (err) {
    console.warn('DB not connected during prerender:', err);
    return {
      totalStudents: 0,
      totalEvents: 0,
      totalRegistrations: 0,
      revenue: 0,
      checkInsCount: 0,
    };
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

export async function createEventAdmin(data: any) {
  return prisma.event.create({ data });
}

export async function updateEventAdmin(id: string, data: any) {
  return prisma.event.update({ where: { id }, data });
}

export async function deleteEventAdmin(id: string) {
  return prisma.event.delete({ where: { id } });
}

export async function getRegistrationsAdmin(filters: any = {}) {
  try {
    return await prisma.registration.findMany({
      where: filters,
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

export async function getAuditLogsAdmin() {
  try {
    return await prisma.auditLog.findMany({
      include: {
        user: { select: { name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  } catch (err) {
    console.warn('DB not connected during prerender:', err);
    return [];
  }
}

export async function getUsersAdmin() {
  try {
    return await prisma.user.findMany({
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
  } catch (err) {
    console.warn('DB not connected during prerender:', err);
    return [];
  }
}
