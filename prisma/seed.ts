import { PrismaClient, UserRole, EventStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database for MANZAR 21.0 (ICT Mumbai)...');

  // 1. Clean existing test data safely
  await prisma.auditLog.deleteMany();
  await prisma.processedWebhook.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.registration.deleteMany();
  await prisma.teamMember.deleteMany();
  await prisma.team.deleteMany();
  await prisma.eventTheme.deleteMany();
  await prisma.event.deleteMany();
  await prisma.eventCategory.deleteMany();
  await prisma.announcement.deleteMany();
  await prisma.theme.deleteMany();
  await prisma.user.deleteMany();

  // 2. Create Users (Admin, Coordinator) - NO dummy students or fake numbers
  const passwordHash = await bcrypt.hash('Manzar@2026', 10);

  const admin = await prisma.user.create({
    data: {
      name: 'Admin Coordinator',
      username: 'admin',
      email: 'admin@manzar.ictmumbai.edu.in',
      phone: null,
      college: 'Institute of Chemical Technology, Mumbai',
      role: UserRole.ADMIN,
      passwordHash,
    },
  });

  const coordinator = await prisma.user.create({
    data: {
      name: 'Awaaz & Cultural Head',
      username: 'awaaz',
      email: 'manzarsecretary.ta@ictmumbai.edu.in',
      phone: '8788375120 / 7666319300',
      college: 'Institute of Chemical Technology, Mumbai',
      role: UserRole.COORDINATOR,
      passwordHash,
    },
  });

  console.log('✅ Created administrative users (Admin & Awaaz Head)');

  // 3. Create Event Categories
  const categories = [
    { name: 'Awaaz (CSR & Social Drives)', slug: 'awaaz', color: '#10b981', icon: 'HeartHandshake', description: 'Community impact, coastal cleanups, and social outreach drives' },
    { name: 'Manzar Cultural & Main Events', slug: 'manzar', color: '#6366f1', icon: 'Sparkles', description: 'Orientation, EHSAAS drama, concerts, and flagship cultural spectacles' },
    { name: 'CAMP (Workshops & Masterclasses)', slug: 'camp', color: '#f59e0b', icon: 'Palette', description: 'Creative retreats, art installations, and performing arts bootcamps' },
    { name: 'Previous Years Archive (20.0)', slug: 'archive', color: '#8b5cf6', icon: 'History', description: 'Archived highlights and historical memories of Manzar 20.0' },
  ];

  const createdCategories: Record<string, string> = {};

  for (let i = 0; i < categories.length; i++) {
    const cat = categories[i];
    const created = await prisma.eventCategory.create({
      data: {
        name: cat.name,
        slug: cat.slug,
        color: cat.color,
        icon: cat.icon,
        description: cat.description,
        sortOrder: i + 1,
      },
    });
    createdCategories[cat.slug] = created.id;
  }

  console.log('✅ Created official categories');

  // 4. Create Official MANZAR 21.0 & AWAAZ Events
  const events = [
    // ==========================================
    // AWAAZ SOCIAL & ENVIRONMENTAL DRIVES
    // ==========================================
    {
      title: 'Joy of Giving (MANZAR 21.0 × RCKCM)',
      slug: 'joy-of-giving',
      description: "🪩 MANZAR 21.0 PRESENTS, ✨ JOY OF GIVING ✨\n\nHey everyone! 👋🏻 The Joy of Giving drive is here! Let's come together and spread kindness by donating things that can be useful to someone in need. 🤝🏻\n\n📅 Date: 28th September – 1st October\n⏰ Time: 10:30 AM – 5:30 PM\n📍 Venue: Godrej Canteen\n\nSo, before coming to college, bring something you'd like to donate and be a part of this meaningful initiative. 💛\n✨ A small contribution can make a big difference! ✨",
      status: EventStatus.PUBLISHED,
      venue: 'Godrej Canteen, ICT Mumbai',
      startDate: new Date('2026-09-28T10:30:00+05:30'),
      endDate: new Date('2026-10-01T17:30:00+05:30'),
      registrationDeadline: new Date('2026-10-01T17:30:00+05:30'),
      capacity: 1000,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: '/images/gallery/awaaz/joy-of-giving.jpg',
      categorySlug: 'awaaz',
      isCurrentTenure: true,
      edition: '21.0',
      tenureBadge: 'AWAAZ 21.0',
      rules: "You can donate:\n• Clothes (Clean, gently used or new)\n• Shoes & Footwear\n• Blankets & Woolens\n• Books & Novels\n• Stationery Items\n\nCollection desk is open daily from 10:30 AM to 5:30 PM at Godrej Canteen.",
      eligibility: 'Open to everyone — students, faculty, staff, and visitors.',
      accentColor: '#10b981',
    },
    {
      title: 'Mangrove Cleanup Drive',
      slug: 'mangrove-cleanup',
      description: "🌱 AWAAZ × MANZAR 21.0: MANGROVE CLEANUP DRIVE 🌱\n\nMumbai's mangroves are our frontline defense against coastal erosion and climate catastrophe. Join the AWAAZ volunteer squad as we clear plastic hazards and marine debris from critical mangrove roots to revitalize local coastal biodiversity.\n\n📅 Date: Sunday, 4th October 2026\n⏰ Time: 07:00 AM – 11:00 AM\n📍 Assembly: ICT Mumbai Main Gate (Organized travel to coastal site)\n\n✨ Protective gloves, bio-degradable collection bags, hydration & volunteer certificates provided! ✨",
      status: EventStatus.PUBLISHED,
      venue: 'Mumbai Coastal Mangrove Belt (Assembly: ICT Main Gate)',
      startDate: new Date('2026-10-04T07:00:00+05:30'),
      endDate: new Date('2026-10-04T11:00:00+05:30'),
      registrationDeadline: new Date('2026-10-03T23:59:59+05:30'),
      capacity: 500,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: '/images/gallery/awaaz/mangrove-cleanup.jpg',
      categorySlug: 'awaaz',
      isCurrentTenure: true,
      edition: '21.0',
      tenureBadge: 'AWAAZ 21.0',
      rules: "Guidelines:\n1. Wear sturdy closed footwear / gumboots.\n2. Protective gloves and cleanup tools provided on site.\n3. Stay hydrated; water stations available throughout.\n4. Volunteer certificates issued to all active participants.",
      eligibility: 'Open to all environment enthusiasts, students, and citizens.',
      accentColor: '#059669',
    },
    {
      title: 'Blood Donation & Stem Cell Registry Drive',
      slug: 'blood-donation-stem-cell',
      description: "🩸 AWAAZ × MANZAR 21.0: BLOOD DONATION & STEM CELL DONOR REGISTRY 🩸\n\nEvery unit of blood can save up to three lives, and a simple cheek swab for stem cell registration can be a cure for patients battling leukemia and blood disorders. Partnering with certified government blood banks and leading donor registries.\n\n📅 Date: Thursday, 15th October 2026\n⏰ Time: 09:30 AM – 04:30 PM\n📍 Venue: Health Center & Old Quad, ICT Mumbai\n\n✨ Free comprehensive health screening, instant blood donor card, certificate & refreshments! ✨",
      status: EventStatus.PUBLISHED,
      venue: 'Health Center & Old Quad, ICT Mumbai',
      startDate: new Date('2026-10-15T09:30:00+05:30'),
      endDate: new Date('2026-10-15T16:30:00+05:30'),
      registrationDeadline: new Date('2026-10-15T16:00:00+05:30'),
      capacity: 600,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: '/images/gallery/awaaz/blood-stem-cell-donation.jpg',
      categorySlug: 'awaaz',
      isCurrentTenure: true,
      edition: '21.0',
      tenureBadge: 'AWAAZ 21.0',
      rules: "Eligibility Criteria:\n1. Age: 18 - 60 years | Weight: 45+ kg.\n2. Hemoglobin level checked on site (min 12.5 g/dl).\n3. Stem cell registration is a painless 2-minute oral cheek swab.\n4. Instant donor card and medical certificate issued.",
      eligibility: 'Healthy individuals aged 18+ (Students, Faculty, Staff & Visitors).',
      accentColor: '#dc2626',
    },
    {
      title: 'Coastal Beach Cleanup Drive',
      slug: 'beach-cleanup',
      description: "🌊 AWAAZ × MANZAR 21.0: MARINE BEACH CLEANUP 🌊\n\nLet's restore Mumbai's beaches to their pristine natural beauty! Join hundreds of student volunteers as we clear non-biodegradable plastics, micro-waste, and discarded nets to safeguard marine life and inspire sustainable urban living.\n\n📅 Date: Sunday, 18th October 2026\n⏰ Time: 06:30 AM – 10:30 AM\n📍 Location: Dadar / Mahim Coastal Stretch\n\n✨ All cleanup gear, waste segregation bags, light breakfast & official volunteer certificate included! ✨",
      status: EventStatus.PUBLISHED,
      venue: 'Dadar / Mahim Shoreline (Assembly: ICT Campus Gate)',
      startDate: new Date('2026-10-18T06:30:00+05:30'),
      endDate: new Date('2026-10-18T10:30:00+05:30'),
      registrationDeadline: new Date('2026-10-17T23:59:59+05:30'),
      capacity: 500,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: '/images/gallery/awaaz/beach-cleanup.jpg',
      categorySlug: 'awaaz',
      isCurrentTenure: true,
      edition: '21.0',
      tenureBadge: 'AWAAZ 21.0',
      rules: "Guidelines:\n1. Arrive at 06:30 AM sharp for safety briefing and gear distribution.\n2. Work in teams of 4–5 volunteers per beach sector.\n3. Recyclable and non-recyclable waste to be segregated into labeled bins.\n4. Participation certificate awarded post-cleanup.",
      eligibility: 'Open to all college students, faculty, and city volunteers.',
      accentColor: '#0284c7',
    },

    // ==========================================
    // MANZAR CULTURAL & MAIN EVENTS
    // ==========================================
    {
      title: 'MANZAR 21.0: Official Orientation',
      slug: 'orientation',
      description: "⚡ THE JOURNEY BEGINS: MANZAR 21.0 OFFICIAL ORIENTATION ⚡\n\nWelcome to the grand unveiling of MANZAR 21.0! Get an exclusive first look at this year's cinematic theme, festival dates, department head reveals, star night teasers, volunteer opportunities, and how to represent your college in performing arts.\n\n📅 Date: Tuesday, 10th November 2026\n⏰ Time: 03:00 PM – 06:00 PM\n📍 Venue: K.V. Auditorium, ICT Mumbai\n\n✨ Live band overture, interactive Q&A, delegate kits & surprise giveaways for all attendees! ✨",
      status: EventStatus.PUBLISHED,
      venue: 'K.V. Auditorium, ICT Mumbai',
      startDate: new Date('2026-11-10T15:00:00+05:30'),
      endDate: new Date('2026-11-10T18:00:00+05:30'),
      registrationDeadline: new Date('2026-11-10T14:30:00+05:30'),
      capacity: 800,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: '/images/gallery/events/orientation-intro.jpg',
      categorySlug: 'manzar',
      isCurrentTenure: true,
      edition: '21.0',
      tenureBadge: 'MANZAR 21.0',
      rules: 'Entry open to all registered delegates and college students with valid student ID.',
      eligibility: 'Students from ICT and all accredited universities/colleges across India.',
      accentColor: '#6366f1',
    },
    {
      title: 'MANZAR 21.0: The Flagship Cultural Extravaganza',
      slug: 'manzar-main-event',
      description: "🎭 THE CROWNING MOMENT: MANZAR 21.0 MAIN FESTIVAL (3-DAY EXTRAVAGANZA) 🎭\n\nWhere moments become memories. 3 explosive days of celebrity concerts, EHSAAS flagship stage dramas, battle of the rock bands, runway fashion couture, dance clashes, food carnivals, and neon arena spectacles.\n\n📅 Dates: 12th – 14th February 2027\n📍 Venue: ICT Mumbai Campus & Main Football Arena\n\n✨ 100+ colleges competing, world-class laser choreography, high-voltage sound engineering, and memories that last a lifetime! ✨",
      status: EventStatus.PUBLISHED,
      venue: 'ICT Main Football Arena & Amphitheatre, Mumbai',
      startDate: new Date('2027-02-12T10:00:00+05:30'),
      endDate: new Date('2027-02-14T23:00:00+05:30'),
      registrationDeadline: new Date('2027-02-11T23:59:59+05:30'),
      capacity: 3500,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: '/images/gallery/events/manzar-main-event.jpg',
      categorySlug: 'manzar',
      isCurrentTenure: true,
      edition: '21.0',
      tenureBadge: 'MANZAR 21.0',
      rules: 'Delegate pass required for festival access. Passes include entry to all daytime competitions and evening arena concerts.',
      eligibility: 'Open to all college students, alumni, and registered delegates.',
      accentColor: '#ec4899',
    },
    {
      title: 'CAMP: Creative Arts, Workshops & Cultural Bootcamp',
      slug: 'camp',
      description: "⛺ MANZAR 21.0 PRESENTS: CAMP ⛺\n\nAn immersive 3-day creative retreat and pre-festival bootcamp. Featuring masterclasses by industry professionals, live graffiti wall installations, pottery & visual arts workshops, music acoustics training, and stagecraft rehearsals.\n\n📅 Dates: 19th – 21st December 2026\n⏰ Time: 10:00 AM – 07:00 PM\n📍 Venue: ICT Innovation Courtyard & Quad\n\n✨ Hands-on mentorship, masterclass certificates, materials provided, and direct access to creative mentors! ✨",
      status: EventStatus.PUBLISHED,
      venue: 'ICT Innovation Courtyard & Quad, Mumbai',
      startDate: new Date('2026-12-19T10:00:00+05:30'),
      endDate: new Date('2026-12-21T19:00:00+05:30'),
      registrationDeadline: new Date('2026-12-18T23:59:59+05:30'),
      capacity: 300,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: '/images/gallery/camp/camp-masterclass.jpg',
      categorySlug: 'camp',
      isCurrentTenure: true,
      edition: '21.0',
      tenureBadge: 'CAMP 21.0',
      rules: "1. Workshop materials and safety equipment provided on site.\n2. Masterclass certificates awarded upon completion of session modules.\n3. All skill levels welcome — from beginners to advanced creators.",
      eligibility: 'All creative minds, artists, and delegates.',
      accentColor: '#f59e0b',
    },

    // ==========================================
    // HISTORICAL PAST ARCHIVE (Concluded MANZAR 20.0)
    // ==========================================
    {
      title: 'EHSAAS: Flagship Stage Drama Showcase (20.0)',
      slug: 'ehsaas-20',
      description: 'The monumental inter-collegiate proscenium theatre and street play competition of MANZAR 20.0.',
      status: EventStatus.COMPLETED,
      venue: 'ICT Main Proscenium Auditorium',
      startDate: new Date('2025-02-15T14:00:00Z'),
      endDate: new Date('2025-02-15T20:30:00Z'),
      registrationDeadline: new Date('2025-02-14T23:59:59Z'),
      capacity: 500,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: true,
      minTeamSize: 4,
      maxTeamSize: 20,
      coverImage: '/images/gallery/events/ehsaas-ensemble-clash.jpg',
      categorySlug: 'archive',
      isCurrentTenure: false,
      edition: '20.0',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: 'Concluded historical archive.',
      eligibility: 'Archived past edition highlight.',
      accentColor: '#f43f5e',
    },
    {
      title: 'Pronite: Star Night Concert (20.0)',
      slug: 'pronite-20',
      description: 'High-voltage celebrity concert, pulsating EDM drops, world-class laser choreography from MANZAR 20.0.',
      status: EventStatus.COMPLETED,
      venue: 'ICT Main Football Arena, Mumbai',
      startDate: new Date('2025-02-16T18:30:00Z'),
      endDate: new Date('2025-02-16T22:30:00Z'),
      registrationDeadline: new Date('2025-02-15T23:59:59Z'),
      capacity: 3000,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: '/images/gallery/events/headline-act.jpg',
      categorySlug: 'archive',
      isCurrentTenure: false,
      edition: '20.0',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: 'Concluded historical archive.',
      eligibility: 'Archived past edition highlight.',
      accentColor: '#ec4899',
    },
  ];

  for (const evt of events) {
    const categoryId = createdCategories[evt.categorySlug];
    const createdEvent = await prisma.event.create({
      data: {
        title: evt.title,
        slug: evt.slug,
        description: evt.description,
        status: evt.status,
        venue: evt.venue,
        startDate: evt.startDate,
        endDate: evt.endDate,
        registrationDeadline: evt.registrationDeadline,
        capacity: evt.capacity,
        registrationFee: evt.registrationFee,
        isTeamEvent: evt.isTeamEvent,
        minTeamSize: evt.minTeamSize,
        maxTeamSize: evt.maxTeamSize,
        soldCount: evt.soldCount,
        coverImage: evt.coverImage,
        rules: evt.rules,
        eligibility: evt.eligibility,
        isCurrentTenure: evt.isCurrentTenure,
        edition: evt.edition,
        tenureBadge: evt.tenureBadge,
        categoryId,
        coordinatorId: coordinator.id,
      },
    });

    await prisma.eventTheme.create({
      data: {
        eventId: createdEvent.id,
        accentColor: evt.accentColor,
        coverImage: evt.coverImage,
        backgroundStyle: 'gradient',
        typographyStyle: 'cinematic',
      },
    });
  }

  console.log('✅ Created official MANZAR 21.0 events and themes');

  // 5. Create Announcements
  await prisma.announcement.createMany({
    data: [
      {
        title: 'MANZAR 21.0 & AWAAZ Registrations Are Live!',
        content: 'Registrations for AWAAZ initiatives (Joy of Giving, Mangrove & Beach Cleanups, Blood & Stem Cell Drive) and MANZAR 21.0 events are officially live with zero registration fee.',
        priority: 10,
        active: true,
      },
    ],
  });

  console.log('✅ Clean seed completed successfully with authentic lineup and photos!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
