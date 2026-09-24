import { prisma } from '@/lib/db';
import { EventStatus } from '@prisma/client';

export const OFFICIAL_MANZAR_EVENTS = [
  // ==========================================
  // AWAAZ SOCIAL & ENVIRONMENTAL DRIVES
  // ==========================================
  {
    id: 'evt-joy-of-giving-21',
    title: 'Joy of Giving (MANZAR 21.0 × RCKCM)',
    slug: 'joy-of-giving',
    description: "🪩 MANZAR 21.0 PRESENTS, ✨ JOY OF GIVING ✨\n\nHey everyone! 👋🏻 The Joy of Giving drive is here! Let's come together and spread kindness by donating things that can be useful to someone in need. 🤝🏻\n\n📅 Date: 28th September – 1st October\n⏰ Time: 10:30 AM – 5:30 PM\n📍 Venue: Godrej Canteen\n\nSo, before coming to college, bring something you'd like to donate and be a part of this meaningful initiative. 💛\n✨ A small contribution can make a big difference! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'Godrej Canteen, ICT Mumbai',
    startDate: new Date('2026-09-28T10:30:00+05:30'),
    endDate: new Date('2026-10-01T17:30:00+05:30'),
    registrationDeadline: new Date('2026-10-01T17:30:00+05:30'),
    capacity: 1000,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/gallery/awaaz/joy-of-giving.jpg',
    category: { name: 'Awaaz (CSR & Social Drives)', slug: 'awaaz', color: '#10b981' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'AWAAZ 21.0',
    rules: "You can donate:\n• Clothes (Clean, gently used or new)\n• Shoes & Footwear\n• Blankets & Woolens\n• Books & Novels\n• Stationery Items\n\nCollection desk is open daily from 10:30 AM to 5:30 PM at Godrej Canteen.",
    eligibility: 'Open to everyone — students, faculty, staff, and visitors.',
    coordinator: {
      name: 'Awaaz Head',
      email: 'manzarsecretary.ta@ictmumbai.edu.in',
      phone: '8788375120 / 7666319300',
    },
  },
  {
    id: 'evt-mangrove-cleanup-21',
    title: 'Mangrove Cleanup Drive',
    slug: 'mangrove-cleanup',
    description: "🌱 AWAAZ × MANZAR 21.0: MANGROVE CLEANUP DRIVE 🌱\n\nMumbai's mangroves are our frontline defense against coastal erosion and climate catastrophe. Join the AWAAZ volunteer squad as we clear plastic hazards and marine debris from critical mangrove roots to revitalize local coastal biodiversity.\n\n📅 Date: Sunday, 4th October 2026\n⏰ Time: 07:00 AM – 11:00 AM\n📍 Assembly: ICT Mumbai Main Gate (Organized travel to coastal site)\n\n✨ Protective gloves, bio-degradable collection bags, hydration & volunteer certificates provided! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'Mumbai Coastal Mangrove Belt (Assembly: ICT Main Gate)',
    startDate: new Date('2026-10-04T07:00:00+05:30'),
    endDate: new Date('2026-10-04T11:00:00+05:30'),
    registrationDeadline: new Date('2026-10-03T23:59:59+05:30'),
    capacity: 500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/gallery/awaaz/mangrove-cleanup.jpg',
    category: { name: 'Awaaz (CSR & Social Drives)', slug: 'awaaz', color: '#10b981' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'AWAAZ 21.0',
    rules: "Guidelines:\n1. Wear sturdy closed footwear / gumboots.\n2. Protective gloves and cleanup tools provided on site.\n3. Stay hydrated; water stations available throughout.\n4. Volunteer certificates issued to all active participants.",
    eligibility: 'Open to all environment enthusiasts, students, and citizens.',
    coordinator: {
      name: 'Awaaz Head',
      email: 'manzarsecretary.ta@ictmumbai.edu.in',
      phone: '8788375120 / 7666319300',
    },
  },
  {
    id: 'evt-blood-donation-21',
    title: 'Blood Donation & Stem Cell Registry Drive',
    slug: 'blood-donation-stem-cell',
    description: "🩸 AWAAZ × MANZAR 21.0: BLOOD DONATION & STEM CELL DONOR REGISTRY 🩸\n\nEvery unit of blood can save up to three lives, and a simple cheek swab for stem cell registration can be a cure for patients battling leukemia and blood disorders. Partnering with certified government blood banks and leading donor registries.\n\n📅 Date: Thursday, 15th October 2026\n⏰ Time: 09:30 AM – 04:30 PM\n📍 Venue: Health Center & Old Quad, ICT Mumbai\n\n✨ Free comprehensive health screening, instant blood donor card, certificate & refreshments! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'Health Center & Old Quad, ICT Mumbai',
    startDate: new Date('2026-10-15T09:30:00+05:30'),
    endDate: new Date('2026-10-15T16:30:00+05:30'),
    registrationDeadline: new Date('2026-10-15T16:00:00+05:30'),
    capacity: 600,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/gallery/awaaz/blood-stem-cell-donation.jpg',
    category: { name: 'Awaaz (CSR & Social Drives)', slug: 'awaaz', color: '#10b981' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'AWAAZ 21.0',
    rules: "Eligibility Criteria:\n1. Age: 18 - 60 years | Weight: 45+ kg.\n2. Hemoglobin level checked on site (min 12.5 g/dl).\n3. Stem cell registration is a painless 2-minute oral cheek swab.\n4. Instant donor card and medical certificate issued.",
    eligibility: 'Healthy individuals aged 18+ (Students, Faculty, Staff & Visitors).',
    coordinator: {
      name: 'Awaaz Head',
      email: 'manzarsecretary.ta@ictmumbai.edu.in',
      phone: '8788375120 / 7666319300',
    },
  },
  {
    id: 'evt-beach-cleanup-21',
    title: 'Coastal Beach Cleanup Drive',
    slug: 'beach-cleanup',
    description: "🌊 AWAAZ × MANZAR 21.0: MARINE BEACH CLEANUP 🌊\n\nLet's restore Mumbai's beaches to their pristine natural beauty! Join hundreds of student volunteers as we clear non-biodegradable plastics, micro-waste, and discarded nets to safeguard marine life and inspire sustainable urban living.\n\n📅 Date: Sunday, 18th October 2026\n⏰ Time: 06:30 AM – 10:30 AM\n📍 Location: Dadar / Mahim Coastal Stretch\n\n✨ All cleanup gear, waste segregation bags, light breakfast & official volunteer certificate included! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'Dadar / Mahim Shoreline (Assembly: ICT Campus Gate)',
    startDate: new Date('2026-10-18T06:30:00+05:30'),
    endDate: new Date('2026-10-18T10:30:00+05:30'),
    registrationDeadline: new Date('2026-10-17T23:59:59+05:30'),
    capacity: 500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/gallery/awaaz/beach-cleanup.jpg',
    category: { name: 'Awaaz (CSR & Social Drives)', slug: 'awaaz', color: '#10b981' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'AWAAZ 21.0',
    rules: "Guidelines:\n1. Arrive at 06:30 AM sharp for safety briefing and gear distribution.\n2. Work in teams of 4–5 volunteers per beach sector.\n3. Recyclable and non-recyclable waste to be segregated into labeled bins.\n4. Participation certificate awarded post-cleanup.",
    eligibility: 'Open to all college students, faculty, and city volunteers.',
    coordinator: {
      name: 'Awaaz Head',
      email: 'manzarsecretary.ta@ictmumbai.edu.in',
      phone: '8788375120 / 7666319300',
    },
  },

  // ==========================================
  // MANZAR CULTURAL & MAIN EVENTS
  // ==========================================
  {
    id: 'evt-orientation-21',
    title: 'MANZAR 21.0: Official Orientation',
    slug: 'orientation',
    description: "⚡ THE JOURNEY BEGINS: MANZAR 21.0 OFFICIAL ORIENTATION ⚡\n\nWelcome to the grand unveiling of MANZAR 21.0! Get an exclusive first look at this year's cinematic theme, festival dates, department head reveals, star night teasers, volunteer opportunities, and how to represent your college in performing arts.\n\n📅 Date: Tuesday, 10th November 2026\n⏰ Time: 03:00 PM – 06:00 PM\n📍 Venue: K.V. Auditorium, ICT Mumbai\n\n✨ Live band overture, interactive Q&A, delegate kits & surprise giveaways for all attendees! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'K.V. Auditorium, ICT Mumbai',
    startDate: new Date('2026-11-10T15:00:00+05:30'),
    endDate: new Date('2026-11-10T18:00:00+05:30'),
    registrationDeadline: new Date('2026-11-10T14:30:00+05:30'),
    capacity: 800,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/gallery/events/orientation-intro.jpg',
    category: { name: 'Manzar Cultural & Main Events', slug: 'manzar', color: '#6366f1' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    rules: 'Entry open to all registered delegates and college students with valid student ID.',
    eligibility: 'Students from ICT and all accredited universities/colleges across India.',
    coordinator: {
      name: 'Cultural Committee',
      email: 'manzarsecretary.ta@ictmumbai.edu.in',
      phone: '8788375120 / 7666319300',
    },
  },
  {
    id: 'evt-main-event-21',
    title: 'MANZAR 21.0: The Flagship Cultural Extravaganza',
    slug: 'manzar-main-event',
    description: "🎭 THE CROWNING MOMENT: MANZAR 21.0 MAIN FESTIVAL (3-DAY EXTRAVAGANZA) 🎭\n\nWhere moments become memories. 3 explosive days of celebrity concerts, EHSAAS flagship stage dramas, battle of the rock bands, runway fashion couture, dance clashes, food carnivals, and neon arena spectacles.\n\n📅 Dates: 12th – 14th February 2027\n📍 Venue: ICT Mumbai Campus & Main Football Arena\n\n✨ 100+ colleges competing, world-class laser choreography, high-voltage sound engineering, and memories that last a lifetime! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'ICT Main Football Arena & Amphitheatre, Mumbai',
    startDate: new Date('2027-02-12T10:00:00+05:30'),
    endDate: new Date('2027-02-14T23:00:00+05:30'),
    registrationDeadline: new Date('2027-02-11T23:59:59+05:30'),
    capacity: 3500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/gallery/events/manzar-main-event.jpg',
    category: { name: 'Manzar Cultural & Main Events', slug: 'manzar', color: '#6366f1' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    rules: 'Delegate pass required for festival access. Passes include entry to all daytime competitions and evening arena concerts.',
    eligibility: 'Open to all college students, alumni, and registered delegates.',
    coordinator: {
      name: 'Cultural Committee',
      email: 'manzarsecretary.ta@ictmumbai.edu.in',
      phone: '8788375120 / 7666319300',
    },
  },
  {
    id: 'evt-camp-21',
    title: 'CAMP: Creative Arts, Workshops & Cultural Bootcamp',
    slug: 'camp',
    description: "⛺ MANZAR 21.0 PRESENTS: CAMP ⛺\n\nAn immersive 3-day creative retreat and pre-festival bootcamp. Featuring masterclasses by industry professionals, live graffiti wall installations, pottery & visual arts workshops, music acoustics training, and stagecraft rehearsals.\n\n📅 Dates: 19th – 21st December 2026\n⏰ Time: 10:00 AM – 07:00 PM\n📍 Venue: ICT Innovation Courtyard & Quad\n\n✨ Hands-on mentorship, masterclass certificates, materials provided, and direct access to creative mentors! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'ICT Innovation Courtyard & Quad, Mumbai',
    startDate: new Date('2026-12-19T10:00:00+05:30'),
    endDate: new Date('2026-12-21T19:00:00+05:30'),
    registrationDeadline: new Date('2026-12-18T23:59:59+05:30'),
    capacity: 300,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/gallery/camp/camp-masterclass.jpg',
    category: { name: 'CAMP (Workshops & Masterclasses)', slug: 'camp', color: '#f59e0b' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'CAMP 21.0',
    rules: "1. Workshop materials and safety equipment provided on site.\n2. Masterclass certificates awarded upon completion of session modules.\n3. All skill levels welcome — from beginners to advanced creators.",
    eligibility: 'All creative minds, artists, and delegates.',
    coordinator: {
      name: 'Creative Heads',
      email: 'manzarsecretary.ta@ictmumbai.edu.in',
      phone: '8788375120 / 7666319300',
    },
  },

  // ==========================================
  // HISTORICAL PAST ARCHIVE (Concluded MANZAR 20.0)
  // ==========================================
  {
    id: 'evt-ehsaas-20',
    title: 'EHSAAS: Flagship Stage Drama Showcase (20.0)',
    slug: 'ehsaas-20',
    description: 'The monumental inter-collegiate proscenium theatre and street play competition of MANZAR 20.0.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Main Proscenium Auditorium',
    startDate: new Date('2025-02-15T14:00:00Z'),
    endDate: new Date('2025-02-15T20:30:00Z'),
    registrationDeadline: new Date('2025-02-14T23:59:59Z'),
    capacity: 500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: true,
    minTeamSize: 4,
    maxTeamSize: 20,
    coverImage: '/images/gallery/events/ehsaas-ensemble-clash.jpg',
    category: { name: 'Previous Years Archive (20.0)', slug: 'archive', color: '#8b5cf6' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Concluded historical archive.',
    eligibility: 'Archived past edition highlight.',
    coordinator: { name: 'Drama Society ICT', email: 'manzarsecretary.ta@ictmumbai.edu.in' },
  },
  {
    id: 'evt-pronite-20',
    title: 'Pronite: Star Night Concert (20.0)',
    slug: 'pronite-20',
    description: 'High-voltage celebrity concert, pulsating EDM drops, world-class laser choreography from MANZAR 20.0.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Main Football Arena, Mumbai',
    startDate: new Date('2025-02-16T18:30:00Z'),
    endDate: new Date('2025-02-16T22:30:00Z'),
    registrationDeadline: new Date('2025-02-15T23:59:59Z'),
    capacity: 3000,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/gallery/events/headline-act.jpg',
    category: { name: 'Previous Years Archive (20.0)', slug: 'archive', color: '#8b5cf6' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Concluded historical archive.',
    eligibility: 'Archived past edition highlight.',
    coordinator: { name: 'Technological Association', email: 'manzarsecretary.ta@ictmumbai.edu.in' },
  },
];

export async function getPublishedEvents(options?: {
  categorySlug?: string;
  categoryId?: string;
  search?: string;
  limit?: number;
}) {
  try {
    const where: any = {
      status: { in: [EventStatus.PUBLISHED, EventStatus.COMPLETED] },
    };
    if (options?.categorySlug) {
      where.category = { slug: options.categorySlug };
    } else if (options?.categoryId) {
      where.categoryId = options.categoryId;
    }
    if (options?.search) {
      where.OR = [
        { title: { contains: options.search, mode: 'insensitive' } },
        { description: { contains: options.search, mode: 'insensitive' } },
      ];
    }

    const events = await prisma.event.findMany({
      where,
      include: {
        category: true,
        theme: true,
        coordinator: { select: { name: true, email: true, phone: true } },
      },
      take: options?.limit,
      orderBy: [{ isCurrentTenure: 'desc' }, { startDate: 'asc' }],
    });

    if (!events || events.length === 0) {
      let filtered = OFFICIAL_MANZAR_EVENTS;
      if (options?.categorySlug) {
        filtered = filtered.filter((e) => e.category.slug === options.categorySlug);
      }
      if (options?.search) {
        const q = options.search.toLowerCase();
        filtered = filtered.filter(
          (e) => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)
        );
      }
      return filtered.slice(0, options?.limit || filtered.length) as any;
    }

    return events;
  } catch {
    let filtered = OFFICIAL_MANZAR_EVENTS;
    if (options?.categorySlug) {
      filtered = filtered.filter((e) => e.category.slug === options.categorySlug);
    }
    if (options?.search) {
      const q = options.search.toLowerCase();
      filtered = filtered.filter(
        (e) => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)
      );
    }
    return filtered.slice(0, options?.limit || filtered.length) as any;
  }
}

export async function getEventBySlug(slug: string) {
  try {
    const event = await prisma.event.findUnique({
      where: { slug },
      include: {
        category: true,
        theme: true,
        coordinator: { select: { name: true, email: true, phone: true } },
      },
    });
    if (event) return event;
    return (OFFICIAL_MANZAR_EVENTS.find((e) => e.slug === slug) as any) || null;
  } catch {
    return (OFFICIAL_MANZAR_EVENTS.find((e) => e.slug === slug) as any) || null;
  }
}

export async function getEventCategories() {
  try {
    const cats = await prisma.eventCategory.findMany({
      orderBy: { sortOrder: 'asc' },
    });
    if (cats && cats.length > 0) return cats;
    return [
      { id: 'c-1', name: 'Awaaz (CSR & Social Drives)', slug: 'awaaz', color: '#10b981' },
      { id: 'c-2', name: 'Manzar Cultural & Main Events', slug: 'manzar', color: '#6366f1' },
      { id: 'c-3', name: 'CAMP (Workshops & Masterclasses)', slug: 'camp', color: '#f59e0b' },
      { id: 'c-4', name: 'Previous Years Archive (20.0)', slug: 'archive', color: '#8b5cf6' },
    ] as any;
  } catch {
    return [
      { id: 'c-1', name: 'Awaaz (CSR & Social Drives)', slug: 'awaaz', color: '#10b981' },
      { id: 'c-2', name: 'Manzar Cultural & Main Events', slug: 'manzar', color: '#6366f1' },
      { id: 'c-3', name: 'CAMP (Workshops & Masterclasses)', slug: 'camp', color: '#f59e0b' },
      { id: 'c-4', name: 'Previous Years Archive (20.0)', slug: 'archive', color: '#8b5cf6' },
    ] as any;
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
      totalEvents: totalEvents || 7,
      totalRegistrations: totalRegistrations || 0,
      totalParticipants: totalUsers || 0,
    };
  } catch {
    return { totalEvents: 7, totalRegistrations: 0, totalParticipants: 0 };
  }
}
