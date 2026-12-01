import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyAdminSession } from '@/lib/admin-auth';
import { revalidatePath } from 'next/cache';
import {
  getEventByIdAdmin,
  updateEventAdmin,
  deleteEventAdmin,
  updateEventStatusAdmin,
  updateEventScheduleAdmin,
  updateAnnouncementAdmin,
  deleteAnnouncementAdmin,
  updateUserRole,
  deleteSiteContentAdmin,
} from '@/features/admin/service';
import { cancelRegistrationAdmin } from '@/features/registration/service';
import { updateMerchOrderStatus } from '@/features/merch/service';
import { EventStatus, RegistrationStatus, TicketStatus, UserRole } from '@prisma/client';

export const dynamic = 'force-dynamic';

type RouteProps = {
  params: Promise<{ resource: string; id: string }>;
};

export async function GET(req: NextRequest, props: RouteProps) {
  const session = await verifyAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: Admin privileges required' }, { status: 401 });
  }

  const { resource, id } = await props.params;

  try {
    switch (resource) {
      case 'events': {
        const event = await prisma.event.findFirst({
          where: { OR: [{ id }, { slug: id }] },
          include: {
            category: true,
            theme: true,
            coordinator: { select: { id: true, name: true, email: true } },
            _count: { select: { registrations: true } },
          },
        });

        if (!event) {
          return NextResponse.json({ error: 'Event not found' }, { status: 404 });
        }
        return NextResponse.json({ data: event });
      }

      case 'schedule': {
        const event = await getEventByIdAdmin(id);
        if (!event) {
          return NextResponse.json({ error: 'Event not found' }, { status: 404 });
        }
        return NextResponse.json({ data: event });
      }

      case 'merch':
      case 'merch-orders': {
        const order = await prisma.merchOrder.findUnique({
          where: { id },
          include: {
            user: { select: { id: true, name: true, email: true } },
          },
        });
        if (!order) {
          return NextResponse.json({ error: 'Merchandise order not found' }, { status: 404 });
        }
        return NextResponse.json({ data: order });
      }

      case 'registrations': {
        const registration = await prisma.registration.findUnique({
          where: { id },
          include: {
            user: { select: { id: true, name: true, email: true, phone: true, college: true } },
            event: { select: { id: true, title: true, slug: true, registrationFee: true, startDate: true } },
            team: { select: { id: true, name: true, code: true } },
            tickets: true,
            payments: true,
          },
        });

        if (!registration) {
          return NextResponse.json({ error: 'Registration not found' }, { status: 404 });
        }
        return NextResponse.json({ data: registration });
      }

      case 'announcements': {
        const announcement = await prisma.announcement.findUnique({
          where: { id },
        });

        if (!announcement) {
          return NextResponse.json({ error: 'Announcement not found' }, { status: 404 });
        }
        return NextResponse.json({ data: announcement });
      }

      case 'content': {
        const content = await prisma.siteContent.findFirst({
          where: { OR: [{ id }, { key: id }] },
        });

        if (!content) {
          return NextResponse.json({ error: 'Site content not found' }, { status: 404 });
        }
        return NextResponse.json({ data: content });
      }

      case 'users': {
        const user = await prisma.user.findUnique({
          where: { id },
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
        });

        if (!user) {
          return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }
        return NextResponse.json({ data: user });
      }

      case 'categories': {
        const category = await prisma.eventCategory.findUnique({
          where: { id },
          include: { _count: { select: { events: true } } },
        });

        if (!category) {
          return NextResponse.json({ error: 'Category not found' }, { status: 404 });
        }
        return NextResponse.json({ data: category });
      }

      default:
        return NextResponse.json({ error: `Unknown resource: ${resource}` }, { status: 404 });
    }
  } catch (error: any) {
    console.error(`Error in GET /api/admin/${resource}/${id}:`, error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, props: RouteProps) {
  const session = await verifyAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: Admin privileges required' }, { status: 401 });
  }

  const { resource, id } = await props.params;

  try {
    const body = await req.json();

    switch (resource) {
      case 'events': {
        // Support quick status toggle: { status: 'PUBLISHED' | 'DRAFT' | ... }
        if (Object.keys(body).length === 1 && body.status && Object.values(EventStatus).includes(body.status)) {
          const updated = await updateEventStatusAdmin(id, body.status);
          revalidatePath('/admin/events');
          revalidatePath('/events');
          revalidatePath('/');
          revalidatePath('/schedule');
          return NextResponse.json({ data: updated });
        }

        const updated = await updateEventAdmin(id, body);
        revalidatePath('/admin/events');
        revalidatePath(`/admin/events/${id}/edit`);
        revalidatePath('/events');
        revalidatePath(`/events/${updated.slug}`);
        revalidatePath('/');
        revalidatePath('/schedule');
        return NextResponse.json({ data: updated });
      }

      case 'schedule': {
        const updated = await updateEventScheduleAdmin(id, {
          startDate: body.startDate ? new Date(body.startDate) : undefined,
          endDate: body.endDate ? new Date(body.endDate) : undefined,
          venue: body.venue,
        });
        revalidatePath('/admin/schedule');
        revalidatePath('/admin/events');
        revalidatePath('/schedule');
        revalidatePath('/events');
        return NextResponse.json({ data: updated });
      }

      case 'registrations': {
        const updateData: { status?: RegistrationStatus } = {};
        if (body.status && Object.values(RegistrationStatus).includes(body.status)) {
          updateData.status = body.status;
        }

        if (body.status === RegistrationStatus.CONFIRMED) {
          const current = await prisma.registration.findUniqueOrThrow({ where: { id }, include: { checkoutOrder: true, payments: true } });
          if (current.checkoutOrder && Number(current.checkoutOrder.totalAmount) > 0 && current.checkoutOrder.status !== 'PAID') {
            return NextResponse.json({ error: 'Verify the order payment in the payment review queue before confirming registrations.' }, { status: 409 });
          }
        }

        const updated = await prisma.registration.update({
          where: { id },
          data: updateData,
          include: {
            user: { select: { id: true, name: true, email: true, phone: true, college: true } },
            event: { select: { id: true, title: true } },
          },
        });

        // If cancelled, revoke issued tickets; if confirmed, reinstate tickets
        if (body.status === RegistrationStatus.CANCELLED) {
          await prisma.ticket.updateMany({
            where: { registrationId: id, status: TicketStatus.VALID },
            data: { status: TicketStatus.REVOKED },
          });
        } else if (body.status === RegistrationStatus.CONFIRMED) {
          await prisma.ticket.updateMany({
            where: { registrationId: id, status: TicketStatus.REVOKED },
            data: { status: TicketStatus.VALID },
          });
        }

        revalidatePath('/admin/registrations');
        return NextResponse.json({ data: updated });
      }

      case 'announcements': {
        const updateData: Partial<{
          title: string;
          content: string;
          priority: number;
          active: boolean;
          expiresAt: Date | null;
        }> = {};

        if (body.title !== undefined) updateData.title = body.title;
        if (body.content !== undefined) updateData.content = body.content;
        if (body.priority !== undefined) updateData.priority = Number(body.priority);
        if (body.active !== undefined) updateData.active = Boolean(body.active);
        if (body.expiresAt !== undefined) {
          updateData.expiresAt = body.expiresAt ? new Date(body.expiresAt) : null;
        }

        const updated = await updateAnnouncementAdmin(id, updateData);
        revalidatePath('/admin/content');
        revalidatePath('/');
        return NextResponse.json({ data: updated });
      }

      case 'content': {
        const value = body.value !== undefined ? body.value : body;
        const updated = await prisma.siteContent.upsert({
          where: { key: id },
          create: {
            key: id,
            value,
            updatedBy: session.userId,
          },
          update: {
            value,
            updatedBy: session.userId,
          },
        });
        revalidatePath('/admin/content');
        revalidatePath('/');
        return NextResponse.json({ data: updated });
      }

      case 'users': {
        if (body.role && Object.values(UserRole).includes(body.role)) {
          const updated = await updateUserRole(id, body.role);
          revalidatePath('/admin/users');
          return NextResponse.json({ data: updated });
        }
        return NextResponse.json({ error: 'Invalid user update payload' }, { status: 400 });
      }

      case 'categories': {
        const updated = await prisma.eventCategory.update({
          where: { id },
          data: {
            ...(body.name && { name: body.name }),
            ...(body.slug && { slug: body.slug }),
            ...(body.color !== undefined && { color: body.color }),
            ...(body.icon !== undefined && { icon: body.icon }),
            ...(body.description !== undefined && { description: body.description }),
            ...(body.sortOrder !== undefined && { sortOrder: Number(body.sortOrder) }),
          },
        });
        revalidatePath('/admin/events');
        return NextResponse.json({ data: updated });
      }

      default:
        return NextResponse.json({ error: `Update not supported for resource: ${resource}` }, { status: 405 });
    }
  } catch (error: any) {
    console.error(`Error in PATCH /api/admin/${resource}/${id}:`, error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, props: RouteProps) {
  return PATCH(req, props);
}

export async function DELETE(req: NextRequest, props: RouteProps) {
  const session = await verifyAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: Admin privileges required' }, { status: 401 });
  }

  const { resource, id } = await props.params;

  // PIN confirmation requirement for privileged delete
  const pin = req.headers.get('x-admin-pin') || req.nextUrl.searchParams.get('pin');
  if (resource === 'registrations' || resource === 'merch' || resource === 'merch-orders') {
    if (pin !== '2126') {
      return NextResponse.json({ error: 'Invalid or missing Admin PIN. PIN confirmation required.' }, { status: 403 });
    }
  }

  try {
    switch (resource) {
      case 'events': {
        await deleteEventAdmin(id);
        revalidatePath('/admin/events');
        revalidatePath('/events');
        revalidatePath('/');
        revalidatePath('/schedule');
        return NextResponse.json({ data: { id } });
      }

      case 'announcements': {
        await deleteAnnouncementAdmin(id);
        revalidatePath('/admin/content');
        revalidatePath('/');
        return NextResponse.json({ data: { id } });
      }

      case 'content': {
        await deleteSiteContentAdmin(id);
        revalidatePath('/admin/content');
        revalidatePath('/');
        return NextResponse.json({ data: { id } });
      }

      case 'categories': {
        await prisma.eventCategory.delete({ where: { id } });
        revalidatePath('/admin/events');
        return NextResponse.json({ data: { id } });
      }

      case 'merch':
      case 'merch-orders': {
        const order = await updateMerchOrderStatus(id, 'CANCELLED', session.userId);
        revalidatePath('/admin/merch');
        revalidatePath('/admin/payments');
        return NextResponse.json({ data: order });
      }

      case 'registrations': {
        const cancelled = await cancelRegistrationAdmin(id);
        revalidatePath('/admin/registrations');
        return NextResponse.json({ data: cancelled });
      }

      default:
        return NextResponse.json({ error: `Delete not supported for resource: ${resource}` }, { status: 405 });
    }
  } catch (error: any) {
    console.error(`Error in DELETE /api/admin/${resource}/${id}:`, error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
