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

  const shreeya = await prisma.user.create({
    data: {
      name: 'Shreeya Giripunje',
      username: 'shreeya',
      email: 'manzarsecretary.ta@ictmumbai.edu.in',
      phone: '9699270554',
      college: 'Institute of Chemical Technology, Mumbai',
      role: UserRole.COORDINATOR,
      passwordHash,
    },
  });

  const arnav = await prisma.user.create({
    data: {
      name: 'Arnav Gupta',
      username: 'arnav',
      email: 'arnav.manzar@ictmumbai.edu.in',
      phone: '6006014704',
      college: 'Institute of Chemical Technology, Mumbai',
      role: UserRole.COORDINATOR,
      passwordHash,
    },
  });

  console.log('✅ Created administrative users (Admin & MANZAR Secretaries: Shreeya Giripunje, Arnav Gupta)');

  // 3. Create Event Categories
  const categories = [
    { name: 'Social Initiatives', slug: 'social', color: '#10b981', icon: 'HeartHandshake', description: 'Community impact drives and social outreach' },
    { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899', icon: 'Sparkles', description: 'Celebrity concerts, EDM drops, and star spectacles' },
    { name: 'Music & Bandwars', slug: 'music', color: '#6366f1', icon: 'Music', description: 'Battle of the bands, instrumental and vocal clashes' },
    { name: 'Dance Showcase', slug: 'dance', color: '#f43f5e', icon: 'Sparkles', description: 'Solo, duo, and group choreography showdowns' },
    { name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef', icon: 'Shirt', description: 'Runway couture and themed fashion parade' },
    { name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4', icon: 'Mic', description: 'Poetry, stand-up comedy, and acoustic jams' },
    { name: 'Workshops & CAMP', slug: 'camp', color: '#f59e0b', icon: 'Palette', description: 'Creative arts masterclasses, murals, and installations' },
    { name: 'Literary & Debates', slug: 'letters', color: '#8b5cf6', icon: 'BookOpen', description: 'Parliamentary debates and intellectual clashes' },
    { name: 'Ceremonials & Highlights', slug: 'ceremony', color: '#eab308', icon: 'Flame', description: 'Theme reveals, lamp lighting, and inaugural ceremonies' },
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

  console.log('✅ Created categories');

  // 4. Create Official MANZAR Events:
  // Active 21.0 initiatives are PUBLISHED (Fee: 0, soldCount: 0).
  // Historical past edition archives are COMPLETED (Fee: 0, soldCount: 0).
  const events = [
    // MANZAR 21.0 Active Drives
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
      coverImage: '/images/joy-of-giving.jpg',
      categorySlug: 'social',
      isCurrentTenure: true,
      edition: '21.0',
      tenureBadge: 'MANZAR 21.0',
      rules: "You can donate:\n• Clothes\n• Shoes\n• Blankets\n• Books\n• Stationery\n\nGuidelines:\n1. Collection desk is open daily from 10:30 AM to 5:30 PM at Godrej Canteen.\n2. All clothes, shoes, and blankets should be clean and gently used or new.\n3. Books and stationery must be in usable condition.\n4. Every small act of giving can light up someone's world! 💛",
      eligibility: 'Open to everyone — students, faculty, staff, and visitors.',
      accentColor: '#10b981',
    },
    {
      title: 'Blood Donation Camp (AWAAZ Initiative)',
      slug: 'blood-donation-camp',
      description: "🩸 AWAAZ × MANZAR 21.0 PRESENTS: ANNUAL BLOOD DONATION DRIVE 🩸\n\nEvery drop counts, every donation saves a life. Join hands with AWAAZ, the CSR initiative of MANZAR 21.0, and authorized medical blood banks to support critical healthcare emergencies across Mumbai.\n\n📅 Date: Upcoming / October 2026\n⏰ Time: 09:30 AM – 04:30 PM\n📍 Venue: Health Center & Old Quad, ICT Mumbai\n\n✨ Certified medical practitioners & doctors on site. Donor certificate, refreshments & blood donor card provided to all generous contributors! ✨",
      status: EventStatus.PUBLISHED,
      venue: 'Health Center & Old Quad, ICT Mumbai',
      startDate: new Date('2026-10-15T09:30:00+05:30'),
      endDate: new Date('2026-10-15T16:30:00+05:30'),
      registrationDeadline: new Date('2026-10-15T16:00:00+05:30'),
      capacity: 500,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'social',
      isCurrentTenure: true,
      edition: '21.0',
      tenureBadge: 'MANZAR 21.0',
      rules: "Donor Guidelines:\n1. Age must be between 18 and 60 years.\n2. Weight should be at least 45 kg.\n3. Hemoglobin levels checked on-spot (min 12.5 g/dl).\n4. Donors should have eaten a light meal and stayed well hydrated.\n5. Government blood bank donor card and certificate issued on the spot.",
      eligibility: 'Healthy individuals aged 18+ (Students, Faculty, Staff & Visitors).',
      accentColor: '#10b981',
    },

    // Historical Past Editions Archive (Concluded, No registration, No fake fee)
    {
      title: 'Pronite: The Star Night Concert',
      slug: 'pronite',
      description: 'The crowning musical spectacle of MANZAR. High-voltage celebrity concert, pulsating EDM drops, world-class laser choreography, and an unforgettable arena experience.',
      status: EventStatus.COMPLETED,
      venue: 'ICT Main Football Arena, Mumbai',
      startDate: new Date('2025-02-18T18:30:00Z'),
      endDate: new Date('2025-02-18T22:30:00Z'),
      registrationDeadline: new Date('2025-02-17T23:59:59Z'),
      capacity: 2500,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'pronite',
      isCurrentTenure: false,
      edition: '20.0',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: 'Entry was permitted with valid student ID card and festival delegate pass.',
      eligibility: 'Archived past edition highlight.',
      accentColor: '#ec4899',
    },
    {
      title: 'Bandwars: Battle of the Rock Bands',
      slug: 'bandwars',
      description: 'Electrifying riffs, pounding double-bass beats, and raw vocal power under stadium lights. Compete for the ultimate collegiate rock trophy.',
      status: EventStatus.COMPLETED,
      venue: 'ICT Open Amphitheatre',
      startDate: new Date('2025-02-16T17:00:00Z'),
      endDate: new Date('2025-02-16T21:30:00Z'),
      registrationDeadline: new Date('2025-02-15T23:59:59Z'),
      capacity: 30,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: true,
      minTeamSize: 3,
      maxTeamSize: 8,
      coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'music',
      isCurrentTenure: false,
      edition: '20.0',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: 'Live soundcheck and performance judging on originality and stage energy.',
      eligibility: 'Archived past edition highlight.',
      accentColor: '#6366f1',
    },
    {
      title: 'Nritya: Inter-College Group & Solo Dance',
      slug: 'dance-21',
      description: 'Synchronized acrobatics, cinematic hip-hop, classical fusion, and high-octane street choreography on the grand auditorium stage.',
      status: EventStatus.COMPLETED,
      venue: 'Auditorium Arena (Hall A)',
      startDate: new Date('2025-02-17T15:00:00Z'),
      endDate: new Date('2025-02-17T19:30:00Z'),
      registrationDeadline: new Date('2025-02-16T23:59:59Z'),
      capacity: 40,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: true,
      minTeamSize: 4,
      maxTeamSize: 18,
      coverImage: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'dance',
      isCurrentTenure: false,
      edition: '20.0',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: 'Time limit: 6 to 10 minutes per crew with theatrical audio.',
      eligibility: 'Archived past edition highlight.',
      accentColor: '#f43f5e',
    },
    {
      title: 'Vogue: The Grand Fashion Runway',
      slug: 'fashion-show',
      description: 'Haute couture, avant-garde thematic aesthetics, and fearless runway presence. Walk the ramp with custom designer ensembles.',
      status: EventStatus.COMPLETED,
      venue: 'ICT Main Convention Center',
      startDate: new Date('2025-02-17T19:30:00Z'),
      endDate: new Date('2025-02-17T22:30:00Z'),
      registrationDeadline: new Date('2025-02-16T23:59:59Z'),
      capacity: 20,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: true,
      minTeamSize: 8,
      maxTeamSize: 20,
      coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'fashion',
      isCurrentTenure: false,
      edition: '20.0',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: 'Judging on choreography, theme adherence, styling, and poise.',
      eligibility: 'Archived past edition highlight.',
      accentColor: '#d946ef',
    },
    {
      title: 'Open Mic: Poetry, Stand-up & Acoustic Jam',
      slug: 'open-mic',
      description: 'A cozy, dimly-lit amphitheatre stage for soulful shayaris, stand-up comedy punches, spoken word stories, and unplugged acoustic tracks.',
      status: EventStatus.COMPLETED,
      venue: 'Amphitheatre Courtyard',
      startDate: new Date('2025-02-16T13:00:00Z'),
      endDate: new Date('2025-02-16T16:30:00Z'),
      registrationDeadline: new Date('2025-02-15T12:00:00Z'),
      capacity: 60,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'open-mic',
      isCurrentTenure: false,
      edition: '20.0',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: 'Original poetry, acoustic tracks, and clean comedy.',
      eligibility: 'Archived past edition highlight.',
      accentColor: '#06b6d4',
    },
    {
      title: 'CAMP: Creative Arts & Masterclass Pavilion',
      slug: 'camp',
      description: 'Workshops, interactive live mural installations, graffiti walls, photography walkthroughs, and portfolio reviews with creative artists.',
      status: EventStatus.COMPLETED,
      venue: 'ICT Innovation Pavilion',
      startDate: new Date('2025-02-16T10:00:00Z'),
      endDate: new Date('2025-02-17T17:00:00Z'),
      registrationDeadline: new Date('2025-02-15T23:59:59Z'),
      capacity: 120,
      registrationFee: 0.00,
      soldCount: 0,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'camp',
      isCurrentTenure: false,
      edition: '20.0',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: 'Open art pavilion and masterclass sessions.',
      eligibility: 'Archived past edition highlight.',
      accentColor: '#f59e0b',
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
        coordinatorId: shreeya.id,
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

  console.log('✅ Created official MANZAR events and event themes');

  // 5. Create Announcements
  await prisma.announcement.createMany({
    data: [
      {
        title: 'MANZAR 21.0 Registrations Are Now Live!',
        content: 'Welcome students of ICT Mumbai and cultural delegates across India. Registrations for AWAAZ initiatives are now open with zero convenience fees.',
        priority: 10,
        active: true,
      },
    ],
  });

  console.log('✅ Clean seed completed successfully with zero dummy accounts!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
