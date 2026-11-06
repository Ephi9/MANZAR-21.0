import { NextRequest, NextResponse } from 'next/server';
import { getPublishedEvents } from '@/features/events/repository';
import { searchRateLimiter, getClientIp } from '@/lib/rate-limit';

export async function GET(req: NextRequest) {
  try {
    await searchRateLimiter.check(40, getClientIp(req));
  } catch {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  const query = (req.nextUrl.searchParams.get('q') || '').trim().slice(0, 80);

  if (!query) {
    return NextResponse.json({ events: [] });
  }

  try {
    const events = await getPublishedEvents({ search: query, limit: 8 });
    return NextResponse.json({ events });
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json({ events: [] }, { status: 500 });
  }
}
