import { NextRequest, NextResponse } from 'next/server';
import { verifyStaffSession } from '@/lib/admin-auth';
import {
  inspectTicketForScanner,
  performAtomicCheckIn,
} from '@/features/tickets/check-in-service';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const session = await verifyStaffSession(request);
  if (!session) {
    return NextResponse.json(
      { error: 'Unauthorized: Coordinator or Admin privileges required.' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const code = String(body?.code || '').trim();
    const mode = body?.mode === 'inspect' ? 'inspect' : 'commit';

    if (!code) {
      return NextResponse.json(
        { error: 'Ticket pass code or QR payload is required.' },
        { status: 400 }
      );
    }

    const staff = { userId: session.userId, role: session.role };
    const result =
      mode === 'inspect'
        ? await inspectTicketForScanner(code, staff)
        : await performAtomicCheckIn(code, staff);

    const statusCode =
      result.status === 'UNAUTHORIZED'
        ? 401
        : result.status === 'UNAUTHORIZED_EVENT'
        ? 403
        : 200;

    return NextResponse.json(result, { status: statusCode });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Check-in request failed.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
