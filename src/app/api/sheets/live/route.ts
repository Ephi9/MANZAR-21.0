import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

function escapeCsvField(field: any): string {
  if (field === null || field === undefined) return '""';
  const str = String(field);
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return `"${str}"`;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const apiKey = searchParams.get('token') || searchParams.get('apiKey') || req.headers.get('x-api-key');
    const validSecret = process.env.SHEETS_API_KEY || process.env.ADMIN_SEED_PASSWORD;
    const isApiKeyValid = Boolean(validSecret && apiKey && apiKey.trim() === validSecret.trim());

    let isAuthorized = isApiKeyValid;
    if (!isAuthorized) {
      try {
        const { verifyAdminSession } = await import('@/lib/admin-auth');
        const session = await verifyAdminSession(req);
        if (session && session.role === 'ADMIN') {
          isAuthorized = true;
        }
      } catch {}
    }

    if (!isAuthorized) {
      return NextResponse.json(
        { error: 'Unauthorized: Admin authentication or valid token is required to access attendee feed.' },
        { status: 401 }
      );
    }

    const tab = searchParams.get('tab') || 'live'; // 'live' | 'initial' | 'secondary'
    const format = searchParams.get('format') || 'csv'; // 'csv' | 'json'

    // Tab 1: Dynamic Adaptive Live Attendee Feed
    if (tab === 'live') {
      const registrations = await prisma.registration.findMany({
        include: {
          user: true,
          event: true,
          tickets: true,
        },
        orderBy: { updatedAt: 'desc' },
      });

      const liveRows = registrations.map((reg) => {
        const ticket = reg.tickets?.[0];
        const userKey = ticket?.ticketCode || `MNZ21-${reg.id.slice(0, 6).toUpperCase()}`;
        return {
          userKey,
          name: reg.user.name,
          email: reg.user.email,
          phone: reg.user.phone || '',
          category: reg.user.college,
          status: reg.status,
          checkInStatus: ticket?.status || 'VALID',
          checkedInAt: ticket?.checkedInAt ? ticket.checkedInAt.toISOString() : '',
          registeredAt: reg.createdAt.toISOString(),
          lastUpdatedAt: reg.updatedAt.toISOString(),
        };
      });

      if (format === 'json') {
        return NextResponse.json({
          sheet: 'Live_Attendees',
          count: liveRows.length,
          updatedAt: new Date().toISOString(),
          data: liveRows,
        });
      }

      // Format as CSV for Google Sheets =IMPORTDATA() & Excel Web Query
      const headers = [
        'User Key',
        'Name',
        'Email',
        'Phone',
        'Category',
        'Status',
        'Check-In Status',
        'Checked-In Time',
        'Registered Date',
        'Last Updated Date',
      ];

      const csvLines = [
        headers.map(escapeCsvField).join(','),
        ...liveRows.map((r) =>
          [
            r.userKey,
            r.name,
            r.email,
            r.phone,
            r.category,
            r.status,
            r.checkInStatus,
            r.checkedInAt,
            r.registeredAt,
            r.lastUpdatedAt,
          ]
            .map(escapeCsvField)
            .join(',')
        ),
      ];

      return new NextResponse(csvLines.join('\r\n'), {
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'inline; filename="live-attendees.csv"',
          'Cache-Control': 'no-cache, no-store, must-revalidate',
        },
      });
    }

    // Tab 2: Secondary Copy Sheet Feed (Initial Responses Preserved Forever)
    const auditLogs = await prisma.auditLog.findMany({
      where: { entity: 'FirstTimeRegistration', action: 'INITIAL_SUBMISSION' },
      orderBy: { createdAt: 'asc' },
    });

    const registrations = await prisma.registration.findMany({
      include: { user: true, tickets: true },
      orderBy: { createdAt: 'asc' },
    });

    const initialRows = registrations.map((reg) => {
      const ticket = reg.tickets?.[0];
      const userKey = ticket?.ticketCode || `MNZ21-${reg.id.slice(0, 6).toUpperCase()}`;
      const log = auditLogs.find((a) => a.entityId === reg.id);

      if (log && log.newValues && typeof log.newValues === 'object') {
        const val = log.newValues as Record<string, any>;
        return {
          submissionId: val.submissionId || `SUB-${userKey}`,
          userKey,
          submittedAt: log.createdAt.toISOString(),
          name: val.name || reg.user.name,
          email: val.email || reg.user.email,
          phone: val.phone || reg.user.phone || '',
          category: val.category || reg.user.college,
        };
      }

      return {
        submissionId: `SUB-${userKey}`,
        userKey,
        submittedAt: reg.createdAt.toISOString(),
        name: reg.user.name,
        email: reg.user.email,
        phone: reg.user.phone || '',
        category: reg.user.college,
      };
    });

    if (format === 'json') {
      return NextResponse.json({
        sheet: 'First_Time_Responses',
        count: initialRows.length,
        updatedAt: new Date().toISOString(),
        data: initialRows,
      });
    }

    const headers = [
      'Submission ID',
      'User Key',
      'Submitted Timestamp',
      'Initial Name',
      'Initial Email',
      'Initial Phone',
      'Selected Category',
    ];

    const csvLines = [
      headers.map(escapeCsvField).join(','),
      ...initialRows.map((r) =>
        [
          r.submissionId,
          r.userKey,
          r.submittedAt,
          r.name,
          r.email,
          r.phone,
          r.category,
        ]
          .map(escapeCsvField)
          .join(',')
      ),
    ];

    return new NextResponse(csvLines.join('\r\n'), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'inline; filename="first-time-responses.csv"',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    });
  } catch (error: any) {
    console.error('Error generating Google Sheets live feed:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
