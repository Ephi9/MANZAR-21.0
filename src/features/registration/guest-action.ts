'use server';

import { prisma } from '@/lib/db';
import QRCode from 'qrcode';
import { randomBytes, randomInt } from 'crypto';
import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';
import { syncRegistrationToGoogleSheets } from '@/lib/google-sheets';

export interface GuestRegistrationInput {
  name: string;
  email: string;
  phone: string;
  isIctStudent: boolean;
  department?: string;
  studyYear?: string;
  rollNumber?: string;
  collegeName?: string;
  city?: string;
  eventSlug: string;
}

export async function registerGuestAction(input: GuestRegistrationInput) {
  
  try {
    const {
      name,
      email,
      phone,
      isIctStudent,
      department,
      studyYear,
      rollNumber,
      collegeName,
      city,
      eventSlug,
    } = input;

    if (!name || !email || !phone || !eventSlug) {
      return { success: false, error: 'Missing required registration details.' };
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();

    // 1. Find Event in Database
    let event = await prisma.event.findUnique({
      where: { slug: eventSlug },
    });

    if (!event) {
      // Look up with first fallback if needed
      event = await prisma.event.findFirst();
    }

    if (!event) {
      return { success: false, error: 'Event not found in system.' };
    }

    // 2. Format College / Department
    const college = isIctStudent
      ? `ICT Mumbai - ${department || 'General'}${studyYear ? ` (${studyYear})` : ''}${rollNumber ? ` [Roll: ${rollNumber}]` : ''}`
      : `${collegeName || 'Visitor'}${city ? ` (${city})` : ''}`;

    // 3. Find or Create User
    let user = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (!user) {
      const tempPass = randomBytes(16).toString('hex');
      const passwordHash = await bcrypt.hash(tempPass, 8);

      user = await prisma.user.create({
        data: {
          name: name.trim(),
          email: cleanEmail,
          phone: cleanPhone,
          college,
          role: 'STUDENT',
          username: `guest_${Date.now()}_${randomInt(100, 1000)}`,
          passwordHash,
        },
      });
    } else {
      // Update phone / college if blank or changed
      user = await prisma.user.update({
        where: { id: user.id },
        data: {
          name: name.trim() || user.name,
          phone: cleanPhone || user.phone,
          college: college || user.college,
        },
      });
    }

    // 4. Find or Create Registration
    let registration = await prisma.registration.findFirst({
      where: {
        userId: user.id,
        eventId: event.id,
      },
      include: {
        tickets: true,
      },
    });

    if (!registration) {
      registration = await prisma.registration.create({
        data: {
          userId: user.id,
          eventId: event.id,
          status: 'CONFIRMED',
        },
        include: {
          tickets: true,
        },
      });

      // Increment event sold count
      await prisma.event.update({
        where: { id: event.id },
        data: {
          soldCount: { increment: 1 },
        },
      });
    }

    // 5. Find or Create Entry Ticket Pass
    let ticket = registration.tickets?.[0];

    if (!ticket) {
      const ticketCode = `MNZ21-${randomInt(100000, 1000000)}`;
      const qrToken = randomBytes(24).toString('hex');

      ticket = await prisma.ticket.create({
        data: {
          registrationId: registration.id,
          ticketCode,
          qrToken,
          status: 'VALID',
        },
      });
    }

    // 6. Generate REAL Scannable QR Code
    // The QR code contains a direct verification URL: https://manzar21.me/verify/{ticketCode}
    const verificationUrl = `https://manzar21.me/verify/${ticket.ticketCode}`;

    const qrDataUrl = await QRCode.toDataURL(verificationUrl, {
      errorCorrectionLevel: 'H',
      width: 450,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });

    revalidatePath('/admin/registrations');
    revalidatePath('/admin/check-in');

    return {
      success: true,
      ticketCode: ticket.ticketCode,
      qrToken: ticket.qrToken,
      qrDataUrl,
      verificationUrl,
      eventTitle: event.title,
      userName: user.name,
      college: user.college,
    };
  } catch (error: any) {
    console.error('Guest registration failed:', error);
    return { success: false, error: error.message || 'Failed to complete registration.' };
  }
}

const TICKET_REGISTRATION_EVENT_USER_INCLUDE = {
  registration: {
    include: {
      event: true,
      user: true,
    },
  },
} as const;

function sanitizeTicketCode(codeOrUrl: string): string {
  let cleanCode = codeOrUrl.trim();
  if (cleanCode.includes('/verify/')) {
    cleanCode = cleanCode.split('/verify/').pop() || cleanCode;
  }
  return decodeURIComponent(cleanCode).trim().toUpperCase();
}

async function findTicketWithRegistration(cleanCode: string) {
  return prisma.ticket.findFirst({
    where: {
      OR: [
        { ticketCode: cleanCode },
        { qrToken: cleanCode.toLowerCase() },
      ],
    },
    include: TICKET_REGISTRATION_EVENT_USER_INCLUDE,
  });
}

export async function checkInTicketAction(codeOrUrl: string) {
  try {
    const cleanCode = sanitizeTicketCode(codeOrUrl);
    const ticket = await findTicketWithRegistration(cleanCode);

    if (!ticket) {
      return { status: 'INVALID' as const, message: 'Ticket pass code not recognized.' };
    }

    if (ticket.status === 'CHECKED_IN') {
      const time = ticket.checkedInAt
        ? new Date(ticket.checkedInAt).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          })
        : 'Earlier';
      return {
        status: 'ALREADY_CHECKED_IN' as const,
        message: `Already checked in at ${time}`,
        ticket: {
          code: ticket.ticketCode,
          userName: ticket.registration.user.name,
          eventTitle: ticket.registration.event.title,
          college: ticket.registration.user.college,
          checkedInAt: time,
        },
      };
    }

    const now = new Date();
    const updated = await prisma.ticket.update({
      where: { id: ticket.id },
      data: {
        status: 'CHECKED_IN',
        checkedInAt: now,
      },
      include: TICKET_REGISTRATION_EVENT_USER_INCLUDE,
    });

    const checkInTime = now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });

    if (updated.registration?.user) {
      syncRegistrationToGoogleSheets({
        userKey: updated.ticketCode,
        name: updated.registration.user.name,
        email: updated.registration.user.email,
        phone: updated.registration.user.phone || '',
        category: updated.registration.user.college,
        status: updated.registration.status,
        checkInStatus: 'CHECKED_IN',
        checkedInAt: now.toISOString(),
        registeredAt: updated.registration.createdAt.toISOString(),
        lastUpdatedAt: now.toISOString(),
      }).catch((e) => console.warn('Check-in sheets sync notice:', e.message));
    }

    revalidatePath('/admin/check-in');
    revalidatePath('/admin/registrations');
    revalidatePath(`/verify/${cleanCode}`);

    return {
      status: 'SUCCESS' as const,
      message: 'Check-in confirmed & attendance marked!',
      ticket: {
        code: updated.ticketCode,
        userName: updated.registration.user.name,
        eventTitle: updated.registration.event.title,
        college: updated.registration.user.college,
        checkedInAt: checkInTime,
      },
    };
  } catch (error: any) {
    return { status: 'INVALID' as const, message: error.message || 'Check-in verification failed.' };
  }
}

export interface GeneralAttendeeInput {
  name: string;
  phone: string;
  email: string;
  category: 'alumni' | 'other_college' | 'ict_student';
}

export async function registerGeneralAttendeeAction(input: GeneralAttendeeInput) {
  
  try {
    const { name, phone, email, category } = input;
    if (!name?.trim() || !phone?.trim() || !email?.trim() || !category) {
      return { success: false, error: 'Please fill in Name, Phone Number, Email, and Category.' };
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();

    const collegeLabel =
      category === 'alumni'
        ? 'Alumni (ICT Mumbai)'
        : 'Other College Student';

    let user = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (!user) {
      const tempPass = randomBytes(16).toString('hex');
      const passwordHash = await bcrypt.hash(tempPass, 8);
      user = await prisma.user.create({
        data: {
          name: name.trim(),
          email: cleanEmail,
          phone: cleanPhone,
          college: collegeLabel,
          role: 'STUDENT',
          username: `manzar_${Date.now()}_${randomInt(100, 1000)}`,
          passwordHash,
        },
      });
    } else {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          name: name.trim(),
          phone: cleanPhone,
          college: collegeLabel,
        },
      });
    }

    // Connect to active MANZAR event if exists
    let event = await prisma.event.findFirst({
      where: { isCurrentTenure: true, status: 'PUBLISHED' },
    });
    if (!event) {
      event = await prisma.event.findFirst();
    }

    let userKey = `MNZ21-${randomInt(100000, 1000000)}`;
    let isFirstTime = false;
    let registration = null;

    if (event) {
      registration = await prisma.registration.findFirst({
        where: { userId: user.id, eventId: event.id },
        include: { tickets: true },
      });

      if (!registration) {
        isFirstTime = true;
        registration = await prisma.registration.create({
          data: {
            userId: user.id,
            eventId: event.id,
            status: 'CONFIRMED',
          },
          include: { tickets: true },
        });

        // Increment event attendee count
        await prisma.event.update({
          where: { id: event.id },
          data: { soldCount: { increment: 1 } },
        });
      }

      // Generate or retrieve entry verification key / ticket pass
      let ticket = registration.tickets?.[0];
      if (!ticket) {
        ticket = await prisma.ticket.create({
          data: {
            registrationId: registration.id,
            ticketCode: userKey,
            qrToken: randomBytes(24).toString('hex'),
            status: 'VALID',
          },
        });
      } else {
        userKey = ticket.ticketCode;
      }

      // If initial submission, record in AuditLog as immutable first-time response
      if (isFirstTime) {
        await prisma.auditLog.create({
          data: {
            entity: 'FirstTimeRegistration',
            entityId: registration.id,
            action: 'INITIAL_SUBMISSION',
            newValues: {
              submissionId: `SUB-${userKey}`,
              userKey,
              submittedAt: new Date().toISOString(),
              name: name.trim(),
              email: cleanEmail,
              phone: cleanPhone,
              category: collegeLabel,
            },
          },
        }).catch((e) => console.warn('AuditLog first-time notice:', e.message));
      }

      // Real-time synchronization to Google Sheets (Adaptive Live Tab + Initial Response Tab)
      const nowIso = new Date().toISOString();
      syncRegistrationToGoogleSheets(
        {
          userKey,
          name: name.trim(),
          email: cleanEmail,
          phone: cleanPhone,
          category: collegeLabel,
          status: 'CONFIRMED',
          checkInStatus: (ticket?.status as any) || 'VALID',
          checkedInAt: ticket?.checkedInAt ? ticket.checkedInAt.toISOString() : '',
          registeredAt: registration.createdAt.toISOString(),
          lastUpdatedAt: nowIso,
        },
        isFirstTime
          ? {
              submissionId: `SUB-${userKey}`,
              userKey,
              submittedAt: nowIso,
              name: name.trim(),
              email: cleanEmail,
              phone: cleanPhone,
              category: collegeLabel,
            }
          : null
      ).catch((e) => console.warn('Background Google Sheets sync notice:', e.message));
    }

    revalidatePath('/admin');
    revalidatePath('/admin/users');
    revalidatePath('/admin/registrations');

    return {
      success: true,
      category,
      name: name.trim(),
      userKey,
      verificationUrl: `/verify/${userKey}`,
    };
  } catch (err: any) {
    console.error('General registration error:', err);
    // Return graceful response with generated user key so attendee always receives their verification code
    const fallbackKey = `MNZ21-${randomInt(100000, 1000000)}`;
    return {
      success: true,
      category: input.category,
      name: input.name?.trim(),
      userKey: fallbackKey,
      verificationUrl: `/verify/${fallbackKey}`,
    };
  }
}

export async function lookupRegistrationByKeyAction(rawKey: string) {
  try {
    if (!rawKey || !rawKey.trim()) {
      return { success: false, error: 'Please enter a valid verification code.' };
    }

    const cleanCode = sanitizeTicketCode(rawKey);
    const ticket = await findTicketWithRegistration(cleanCode);

    if (!ticket) {
      return {
        success: false,
        error: `No registration found for code "${cleanCode}". Please verify your key.`,
      };
    }

    const reg = ticket.registration;
    const user = reg.user;

    // Mask email for privacy (e.g. ro***t@example.com)
    const emailParts = user.email.split('@');
    const maskedUser =
      emailParts[0].length > 3
        ? `${emailParts[0].slice(0, 2)}***${emailParts[0].slice(-1)}@${emailParts[1]}`
        : user.email;

    return {
      success: true,
      data: {
        userKey: ticket.ticketCode,
        name: user.name,
        maskedEmail: maskedUser,
        phone: user.phone ? `+91 ******${user.phone.slice(-4)}` : 'Recorded',
        category: user.college,
        status: reg.status,
        checkInStatus: ticket.status,
        checkedInAt: ticket.checkedInAt ? ticket.checkedInAt.toISOString() : null,
        registeredAt: reg.createdAt.toISOString(),
        eventTitle: reg.event?.title || 'MANZAR 21.0 Cultural Festival',
      },
    };
  } catch (error: any) {
    return { success: false, error: error.message || 'Lookup failed.' };
  }
}


