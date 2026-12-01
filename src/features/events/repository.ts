import 'server-only';
import { prisma } from '@/lib/db';
import { EventStatus } from '@prisma/client';

import {
  MANZAR_SECRETARIES,
  DEFAULT_EVENT_COORDINATOR,
  OFFICIAL_MANZAR_EVENTS,
  EVENT_CATEGORIES_FALLBACK,
  MANZAR_EVENT_CATEGORIES,
} from './constants';

export {
  MANZAR_SECRETARIES,
  DEFAULT_EVENT_COORDINATOR,
  OFFICIAL_MANZAR_EVENTS,
  EVENT_CATEGORIES_FALLBACK,
  MANZAR_EVENT_CATEGORIES,
};

export const ACTIVE_LINEUP_SLUG_ORDER = [
  'orientation-21',
  'manzar-main-event',
  'bandwars',
  'open-mic',
  'fashion-show',
  'street-dance-battle',
  'belladonna-pageant',
  'dance-competition',
  'mingle-matrix',
  'instrumentals',
  'cine-maa',
  'e-clash',
  'mangrove-cleanup',
  'beach-cleanup-21',
  'joy-of-giving',
];

const SLUG_ALIASES: Record<string, string> = {
  camp: 'camp-21',
  belladonna: 'belladonna-pageant',
  'band-wars': 'bandwars',
  cinemaa: 'cine-maa',
  eclash: 'e-clash',
  'street-dance': 'street-dance-battle',
};

function mergeWithOfficialEvent(dbEvent: any, official: any) {
  return {
    ...dbEvent,
    id: dbEvent.id || official.id,
    title: official.title,
    slug: official.slug,
    coverImage: official.coverImage,
    description: official.description,
    venue: official.venue,
    startDate: official.startDate,
    endDate: official.endDate,
    registrationDeadline: official.registrationDeadline,
    isCurrentTenure: official.isCurrentTenure,
    tenureBadge: official.tenureBadge,
    edition: official.edition,
    registrationFee: Number(official.registrationFee ?? dbEvent.registrationFee) || 0,
    isTeamEvent: official.isTeamEvent,
    minTeamSize: official.minTeamSize,
    maxTeamSize: official.maxTeamSize,
    category: official.category,
    rules: official.rules || dbEvent.rules,
    eligibility: official.eligibility || dbEvent.eligibility,
    status: official.status || dbEvent.status,
    dateLabel: official.dateLabel,
    scheduleDetail: official.scheduleDetail,
    feeLabel: official.feeLabel,
    prizeLabel: official.prizeLabel,
    participationLabel: official.participationLabel,
    isFeeTba: official.isFeeTba,
    isPrizeTba: official.isPrizeTba,
    isScheduleTba: official.isScheduleTba,
    coordinators: official.coordinators !== undefined ? official.coordinators : MANZAR_SECRETARIES,
    coordinator: official.coordinator || DEFAULT_EVENT_COORDINATOR,
    rulebook: official.rulebook,
  };
}

export function sanitizeEvents(rawEvents: any[]): any[] {
  const officialMap = new Map<string, any>(OFFICIAL_MANZAR_EVENTS.map((e: any) => [e.slug, e]));
  const processed: any[] = [];
  const seenSlugs = new Set<string>();

  for (const item of rawEvents) {
    let slug = item.slug;

    // Filter out unapproved legacy prototype cards (Nritya, Vogue, etc.)
    const titleLower = item.title?.toLowerCase() || '';
    const slugLower = slug?.toLowerCase() || '';
    if (
      slugLower.includes('nritya') ||
      titleLower.includes('nritya') ||
      slugLower.includes('vogue') ||
      titleLower.includes('vogue') ||
      slugLower === 'camp-21' ||
      slugLower === 'camp' ||
      item.id === 'evt-camp-21' ||
      (titleLower.includes('camp') && item.category?.slug === 'camp')
    ) {
      continue;
    }

    // Map old 'camp' slug or legacy title to official 'camp-21'
    if (slug === 'camp' || item.title?.toLowerCase().includes('creative arts & masterclass')) {
      slug = 'camp-21';
    }

    if (seenSlugs.has(slug)) continue;

    const official = officialMap.get(slug);

    if (official) {
      processed.push(mergeWithOfficialEvent(item, official));
      seenSlugs.add(slug);
    } else {
      const isBloodDonation =
        slug === 'blood-donation-camp' ||
        item.title?.toLowerCase().includes('blood donation');
      processed.push({
        ...item,
        registrationFee: Number(item.registrationFee) || 0,
        isCurrentTenure: isBloodDonation ? false : Boolean(item.isCurrentTenure),
        tenureBadge: isBloodDonation ? 'AWAAZ INITIATIVE' : item.tenureBadge,
        coordinators: MANZAR_SECRETARIES,
      });
      seenSlugs.add(slug);
    }
  }

  // Ensure all core OFFICIAL_MANZAR_EVENTS are present
  for (const official of OFFICIAL_MANZAR_EVENTS) {
    if (!seenSlugs.has(official.slug)) {
      processed.push({
        ...official,
        registrationFee: Number(official.registrationFee) || 0,
        coordinators: official.coordinators !== undefined ? official.coordinators : MANZAR_SECRETARIES,
      });
      seenSlugs.add(official.slug);
    }
  }

  // Current tenure events sorted by ACTIVE_LINEUP_SLUG_ORDER
  const currentTenure = processed
    .filter((e) => e.isCurrentTenure)
    .sort((a, b) => {
      const idxA = ACTIVE_LINEUP_SLUG_ORDER.indexOf(a.slug);
      const idxB = ACTIVE_LINEUP_SLUG_ORDER.indexOf(b.slug);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return 0;
    });

  // Archive events:
  // Strictly filter out any old 'camp', paintbrush, nritya, or vogue records
  const legacyEvents = processed
    .filter((e) => !e.isCurrentTenure)
    .filter((e) => e.slug !== 'camp')
    .filter((e) => !e.title?.toLowerCase().includes('creative arts & masterclass'))
    .filter((e) => !e.slug?.toLowerCase().includes('nritya') && !e.title?.toLowerCase().includes('nritya'))
    .filter((e) => !e.slug?.toLowerCase().includes('vogue') && !e.title?.toLowerCase().includes('vogue'));

  return [...currentTenure, ...legacyEvents];
}

export async function getPublishedEvents(options?: {
  categorySlug?: string;
  categoryId?: string;
  search?: string;
  limit?: number;
}) {
  let allCleanEvents: any[] = [];

  try {
    const where: any = {
      status: { in: [EventStatus.PUBLISHED, EventStatus.COMPLETED] },
    };
    if (options?.categorySlug) {
      where.category = { slug: options.categorySlug };
    } else if (options?.categoryId) {
      where.categoryId = options.categoryId;
    }

    const events = await prisma.event.findMany({
      where,
      include: {
        category: true,
        theme: true,
        coordinator: { select: { name: true, email: true, phone: true } },
      },
      orderBy: [{ isCurrentTenure: 'desc' }, { startDate: 'asc' }],
    });

    if (events && events.length > 0) {
      allCleanEvents = sanitizeEvents(events);
    } else {
      allCleanEvents = sanitizeEvents(OFFICIAL_MANZAR_EVENTS);
    }
  } catch {
    allCleanEvents = sanitizeEvents(OFFICIAL_MANZAR_EVENTS);
  }

  let filtered = allCleanEvents;
  if (options?.categorySlug) {
    filtered = filtered.filter((e) => e.category?.slug === options.categorySlug);
  }
  if (options?.search) {
    const q = options.search.toLowerCase();
    filtered = filtered.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.description?.toLowerCase().includes(q) ||
        e.category?.name?.toLowerCase().includes(q) ||
        e.venue?.toLowerCase().includes(q) ||
        e.rulebook?.subtitle?.toLowerCase().includes(q)
    );
  }

  return filtered.slice(0, options?.limit || filtered.length);
}

export async function getEventBySlug(slug: string) {
  const normalizedSlug = slug.toLowerCase();
  const targetSlug = SLUG_ALIASES[normalizedSlug] || slug;
  const official = OFFICIAL_MANZAR_EVENTS.find((e) => e.slug === targetSlug);

  try {
    const event = await prisma.event.findFirst({
      where: {
        OR: [
          { slug: targetSlug },
          ...(targetSlug === 'camp-21' ? [{ slug: 'camp' }] : []),
        ],
      },
      include: {
        category: true,
        theme: true,
        coordinator: { select: { name: true, email: true, phone: true } },
      },
    });

    if (event) {
      const merged = official
        ? mergeWithOfficialEvent(event, official)
        : {
            ...event,
            slug: targetSlug,
            coordinators: MANZAR_SECRETARIES,
          };
      if (merged.slug === 'blood-donation-camp') merged.isCurrentTenure = false;
      return merged as any;
    }

    if (official) {
      return {
        ...official,
        coordinators: official.coordinators !== undefined ? official.coordinators : MANZAR_SECRETARIES,
      } as any;
    }
    return null;
  } catch {
    if (official) {
      return {
        ...official,
        coordinators: official.coordinators !== undefined ? official.coordinators : MANZAR_SECRETARIES,
      } as any;
    }
    return null;
  }
}

export async function getEventCategories() {
  try {
    const cats = await prisma.eventCategory.findMany({
      orderBy: { sortOrder: 'asc' },
    });
    if (cats && cats.length > 0) return cats;
    return EVENT_CATEGORIES_FALLBACK as any;
  } catch {
    return EVENT_CATEGORIES_FALLBACK as any;
  }
}

export async function getEventStats() {
  try {
    const [totalEvents, totalRegistrations, totalUsers] = await Promise.all([
      prisma.event.count({ where: { status: EventStatus.PUBLISHED } }),
      prisma.registration.count(),
      prisma.user.count(),
    ]);

    return {
      totalEvents: totalEvents || OFFICIAL_MANZAR_EVENTS.length,
      totalRegistrations: totalRegistrations || 0,
      totalParticipants: totalUsers || 0,
    };
  } catch {
    return { totalEvents: OFFICIAL_MANZAR_EVENTS.length, totalRegistrations: 0, totalParticipants: 0 };
  }
}
