import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { EventStatus } from '@prisma/client';

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('q') || '';

  if (!query.trim()) {
    return NextResponse.json({ events: [] });
  }

  try {
    const events = await prisma.event.findMany({
      where: {
        status: EventStatus.PUBLISHED,
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { venue: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        category: { select: { name: true, color: true } },
      },
      take: 8,
      orderBy: { startDate: 'asc' },
    });

    return NextResponse.json({ events });
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json({ events: [] }, { status: 500 });
  }
}
