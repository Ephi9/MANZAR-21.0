import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyAdminSession } from '@/lib/admin-auth';
import { revalidatePath } from 'next/cache';
import {
  getAdminStats,
  getDashboardChartData,
  getRecentCheckIns,
  createEventAdmin,
  exportRegistrationsCSV,
  getAnnouncementsAdmin,
  createAnnouncementAdmin,
  getSiteContentListAdmin,
  upsertSiteContentAdmin
} from '@/features/admin/service';
import { checkInTicketAction } from '@/features/registration/guest-action';
import { createRegistrationAdmin } from '@/features/registration/service';
import { Prisma } from '@prisma/client';

export const dynamic = 'force-dynamic';

type RouteProps = {
  params: Promise<{ resource: string }>;
};

function parsePaginationAndSort(url: URL, defaultSort: Record<string, 'asc' | 'desc'> = { createdAt: 'desc' }) {
  const startParam = url.searchParams.get('_start');
  const endParam = url.searchParams.get('_end');
  const pageParam = url.searchParams.get('page');
  const limitParam = url.searchParams.get('limit') || url.searchParams.get('_limit');
  const sortParam = url.searchParams.get('_sort');
  const orderParam = (url.searchParams.get('_order') || 'asc').toLowerCase();

  let skip = 0;
  let take = 25;

  if (startParam !== null && endParam !== null) {
    skip = Math.max(0, parseInt(startParam, 10) || 0);
    const end = Math.max(skip, parseInt(endParam, 10) || skip + 25);
    take = Math.min(200, Math.max(1, end - skip));
  } else if (pageParam !== null) {
    const page = Math.max(1, parseInt(pageParam, 10) || 1);
    take = Math.min(200, Math.max(1, parseInt(limitParam || '25', 10) || 25));
    skip = (page - 1) * take;
  } else if (limitParam !== null) {
    take = Math.min(200, Math.max(1, parseInt(limitParam, 10) || 25));
  }

  const orderBy: any = {};
  if (sortParam) {
    orderBy[sortParam] = orderParam === 'desc' ? 'desc' : 'asc';
  } else {
    Object.assign(orderBy, defaultSort);
  }

  return { skip, take, orderBy };
}

export async function GET(req: NextRequest, props: RouteProps) {
  const session = await verifyAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: Admin privileges required' }, { status: 401 });
  }

  const { resource } = await props.params;
  const url = req.nextUrl;
  const search = url.searchParams.get('q') || url.searchParams.get('search') || '';

  try {
    switch (resource) {
      case 'events': {
        const { skip, take, orderBy } = parsePaginationAndSort(url, { startDate: 'asc' });
        const status = url.searchParams.get('status') as any;
        const categoryId = url.searchParams.get('categoryId');

        const where: Prisma.EventWhereInput = {};
        if (status) where.status = status;
        if (categoryId) where.categoryId = categoryId;
        if (search) {
          where.OR = [
            { title: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
            { venue: { contains: search, mode: 'insensitive' } },
          ];
        }

        const [total, events] = await Promise.all([
          prisma.event.count({ where }),
          prisma.event.findMany({
            where,
            skip,
            take,
            orderBy,
            include: {
              category: true,
              coordinator: { select: { id: true, name: true, email: true } },
              theme: true,
              _count: { select: { registrations: true } },
            },
          }),
        ]);

        return NextResponse.json({ data: events, total }, {
          headers: { 'x-total-count': total.toString() }
        });
      }

      case 'schedule': {
        const events = await prisma.event.findMany({
          orderBy: { startDate: 'asc' },
          include: {
            category: true,
            theme: true,
          },
        });
        return NextResponse.json({ data: events, total: events.length }, {
          headers: { 'x-total-count': events.length.toString() }
        });
      }

      case 'registrations': {
        const exportFormat = url.searchParams.get('export') || url.searchParams.get('format');
        const eventId = url.searchParams.get('eventId');

        if (exportFormat === 'csv') {
          const csv = await exportRegistrationsCSV(eventId || undefined);
          return new NextResponse(csv, {
            status: 200,
            headers: {
              'Content-Type': 'text/csv; charset=utf-8',
              'Content-Disposition': 'attachment; filename="manzar-registrations.csv"',
            },
          });
        }

        const { skip, take, orderBy } = parsePaginationAndSort(url, { createdAt: 'desc' });
        const status = url.searchParams.get('status') as any;

        const where: Prisma.RegistrationWhereInput = {};
        if (eventId) where.eventId = eventId;
        if (status) where.status = status;
        if (search) {
          where.OR = [
            { user: { name: { contains: search, mode: 'insensitive' } } },
            { user: { email: { contains: search, mode: 'insensitive' } } },
            { user: { college: { contains: search, mode: 'insensitive' } } },
            { user: { phone: { contains: search, mode: 'insensitive' } } },
          ];
        }

        const [total, registrations] = await Promise.all([
          prisma.registration.count({ where }),
          prisma.registration.findMany({
            where,
            skip,
            take,
            orderBy,
            include: {
              user: { select: { id: true, name: true, email: true, phone: true, college: true } },
              event: { select: { id: true, title: true, slug: true, registrationFee: true, startDate: true } },
              team: { select: { id: true, name: true, code: true } },
              tickets: true,
              payments: true,
            },
          }),
        ]);

        const formatted = registrations.map((reg) => ({
          ...reg,
          ticket: reg.tickets?.[0]
            ? { code: reg.tickets[0].ticketCode, status: reg.tickets[0].status }
            : null,
        }));

        return NextResponse.json({ data: formatted, total }, {
          headers: { 'x-total-count': total.toString() }
        });
      }

      case 'check-in': {
        const limit = parseInt(url.searchParams.get('limit') || '20', 10);
        const checkIns = await getRecentCheckIns(limit);
        return NextResponse.json({ data: checkIns, total: checkIns.length }, {
          headers: { 'x-total-count': checkIns.length.toString() }
        });
      }

      case 'announcements': {
        const announcements = await getAnnouncementsAdmin();
        return NextResponse.json({ data: announcements, total: announcements.length }, {
          headers: { 'x-total-count': announcements.length.toString() }
        });
      }

      case 'content': {
        const contents = await getSiteContentListAdmin();
        return NextResponse.json({ data: contents, total: contents.length }, {
          headers: { 'x-total-count': contents.length.toString() }
        });
      }

      case 'users': {
        const { skip, take, orderBy } = parsePaginationAndSort(url, { createdAt: 'desc' });
        const role = url.searchParams.get('role') as any;

        const where: Prisma.UserWhereInput = {};
        if (role) where.role = role;
        if (search) {
          where.OR = [
            { name: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } },
            { college: { contains: search, mode: 'insensitive' } },
            { phone: { contains: search, mode: 'insensitive' } },
          ];
        }

        const [total, users] = await Promise.all([
          prisma.user.count({ where }),
          prisma.user.findMany({
            where,
            skip,
            take,
            orderBy,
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
          }),
        ]);

        return NextResponse.json({ data: users, total }, {
          headers: { 'x-total-count': total.toString() }
        });
      }

      case 'categories': {
        const categories = await prisma.eventCategory.findMany({
          orderBy: { sortOrder: 'asc' },
          include: { _count: { select: { events: true } } },
        });
        return NextResponse.json({ data: categories, total: categories.length }, {
          headers: { 'x-total-count': categories.length.toString() }
        });
      }

      case 'payments': {
        const { skip, take, orderBy } = parsePaginationAndSort(url, { createdAt: 'desc' });
        const status = url.searchParams.get('status') as any;

        const where: Prisma.PaymentWhereInput = {};
        if (status) where.status = status;

        const [total, payments] = await Promise.all([
          prisma.payment.count({ where }),
          prisma.payment.findMany({
            where,
            skip,
            take,
            orderBy,
            include: {
              user: { select: { id: true, name: true, email: true } },
              registration: { include: { event: { select: { title: true } } } },
            },
          }),
        ]);

        return NextResponse.json({ data: payments, total }, {
          headers: { 'x-total-count': total.toString() }
        });
      }

      case 'audit-log': {
        const { skip, take, orderBy } = parsePaginationAndSort(url, { createdAt: 'desc' });
        const [total, logs] = await Promise.all([
          prisma.auditLog.count(),
          prisma.auditLog.findMany({
            skip,
            take,
            orderBy,
            include: {
              user: { select: { name: true, email: true } },
            },
          }),
        ]);

        return NextResponse.json({ data: logs, total }, {
          headers: { 'x-total-count': total.toString() }
        });
      }

      case 'stats': {
        const [stats, chart] = await Promise.all([
          getAdminStats(),
          getDashboardChartData(),
        ]);
        return NextResponse.json({ data: { stats, chart } });
      }

      default:
        return NextResponse.json({ error: `Unknown resource: ${resource}` }, { status: 404 });
    }
  } catch (error: any) {
    console.error(`Error in GET /api/admin/${resource}:`, error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest, props: RouteProps) {
  const session = await verifyAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: Admin privileges required' }, { status: 401 });
  }

  const { resource } = await props.params;

  try {
    const body = await req.json();

    switch (resource) {
      case 'events': {
        const event = await createEventAdmin(body);
        revalidatePath('/admin/events');
        revalidatePath('/events');
        revalidatePath('/');
        revalidatePath('/schedule');
        return NextResponse.json({ data: event }, { status: 201 });
      }

      case 'check-in': {
        const code = body.code || body.ticketCode || body.qrToken;
        if (!code) {
          return NextResponse.json({ error: 'Ticket code is required' }, { status: 400 });
        }
        const result = await checkInTicketAction(code);
        return NextResponse.json({ data: result });
      }

      case 'announcements': {
        if (!body.title || !body.content) {
          return NextResponse.json({ error: 'Title and content are required' }, { status: 400 });
        }
        const announcement = await createAnnouncementAdmin({
          title: body.title,
          content: body.content,
          priority: body.priority !== undefined ? Number(body.priority) : 0,
          active: body.active !== undefined ? Boolean(body.active) : true,
          expiresAt: body.expiresAt ? new Date(body.expiresAt) : null,
        });
        revalidatePath('/admin/content');
        revalidatePath('/');
        return NextResponse.json({ data: announcement }, { status: 201 });
      }

      case 'content': {
        if (!body.key) {
          return NextResponse.json({ error: 'Key is required' }, { status: 400 });
        }
        const content = await upsertSiteContentAdmin(body.key, body.value, session.userId);
        revalidatePath('/admin/content');
        revalidatePath('/');
        return NextResponse.json({ data: content }, { status: 201 });
      }

      case 'categories': {
        const category = await prisma.eventCategory.create({
          data: {
            name: body.name,
            slug: body.slug,
            color: body.color || null,
            icon: body.icon || null,
            description: body.description || null,
            sortOrder: body.sortOrder ? Number(body.sortOrder) : 0,
          },
        });
        revalidatePath('/admin/events');
        return NextResponse.json({ data: category }, { status: 201 });
      }

      case 'registrations': {
        if (!body.name || !body.email) {
          return NextResponse.json({ error: 'Name and email are required for registration' }, { status: 400 });
        }
        const created = await createRegistrationAdmin({
          name: body.name,
          email: body.email,
          phone: body.phone,
          college: body.college,
          eventId: body.eventId,
          status: body.status,
        });
        revalidatePath('/admin/registrations');
        revalidatePath('/admin/users');
        return NextResponse.json({ data: created }, { status: 201 });
      }

      default:
        return NextResponse.json({ error: `Create not supported for resource: ${resource}` }, { status: 405 });
    }
  } catch (error: any) {
    console.error(`Error in POST /api/admin/${resource}:`, error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
