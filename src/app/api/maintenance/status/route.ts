/**
 * GET /api/maintenance/status
 * Internal endpoint called by the middleware to check whether the
 * fake Cloudflare error screen is currently enabled.
 * Only accepts requests with the x-internal header to prevent scraping.
 */
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // Guard: only allow internal middleware calls
  if (request.headers.get('x-internal') !== '1') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const record = await prisma.siteContent.findUnique({
      where: { key: 'maintenance_cloudflare' },
    });
    const value = record?.value as { enabled?: boolean } | null;
    return NextResponse.json({ enabled: value?.enabled === true });
  } catch {
    return NextResponse.json({ enabled: false });
  }
}

