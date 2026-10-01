import { NextRequest, NextResponse } from 'next/server';
import { getPublishedEvents } from '@/features/events/repository';

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('q') || '';

  if (!query.trim()) {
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
