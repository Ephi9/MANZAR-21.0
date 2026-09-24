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

  // 2. Create Users (Admin, Coordinator, Students)
  const passwordHash = await bcrypt.hash('Manzar@2026', 10);

  const admin = await prisma.user.create({
    data: {
      name: 'Admin Coordinator',
      username: 'admin',
      email: 'admin@manzar.ictmumbai.edu.in',
      phone: '9876543210',
      college: 'Institute of Chemical Technology, Mumbai',
      role: UserRole.ADMIN,
      passwordHash,
    },
  });

  const coordinator = await prisma.user.create({
    data: {
      name: 'Awaaz Head',
      username: 'awaaz',
      email: 'manzarsecretary.ta@ictmumbai.edu.in',
      phone: '8788375120 / 7666319300',
      college: 'Institute of Chemical Technology, Mumbai',
      role: UserRole.COORDINATOR,
      passwordHash,
    },
  });

  const student = await prisma.user.create({
    data: {
      name: 'Aarav Sharma',
      username: 'aarav',
      email: 'aarav@ictmumbai.edu.in',
      phone: '9876543212',
      college: 'Institute of Chemical Technology, Mumbai',
      role: UserRole.STUDENT,
      passwordHash,
    },
  });

  console.log('✅ Created users');

  // 3. Create Event Categories
  const categories = [
    { name: 'Social Initiatives', slug: 'social', color: '#10b981', icon: 'HeartHandshake', description: 'Community impact drives and social outreach' },
    { name: 'Pronite & Pro Shows', slug: 'pronite', color: '#ec4899', icon: 'Sparkles', description: 'Celebrity concerts, EDM drops, and star spectacles' },
    { name: 'Music & Bandwars', slug: 'music', color: '#6366f1', icon: 'Music', description: 'Battle of the bands, instrumental and vocal clashes' },
    { name: 'Dance Showcase', slug: 'dance', color: '#f43f5e', icon: 'Sparkles', description: 'Solo, duo, and group choreography showdowns' },
    { name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef', icon: 'Shirt', description: 'Runway couture and themed fashion parade' },
    { name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4', icon: 'Mic', description: 'Poetry, stand-up comedy, and acoustic jams' },
    { name: 'Workshops & CAMP', slug: 'camp', color: '#f59e0b', icon: 'Palette', description: 'Creative arts masterclasses, murals, and installations' },
    { name: 'Literary & Debates', slug: 'letters', color: '#8b5cf6', icon: 'BookOpen', description: 'Parliamentary debates and intellectual clashes' },
    { name: 'Ceremonials', slug: 'ceremony', color: '#eab308', icon: 'Flame', description: 'Theme reveals, lamp lighting, and inaugural ceremonies' },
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

  // 4. Create Official MANZAR Events (Joy of Giving + Legacy Lineup)
  const events = [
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
      soldCount: 380,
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
      soldCount: 142,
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
    {
      title: 'Pronite: The Star Night Concert',
      slug: 'pronite',
      description: 'The crowning spectacle of MANZAR. High-voltage celebrity concert, pulsating EDM drops, world-class laser choreography, and an unforgettable arena experience.',
      status: EventStatus.PUBLISHED,
      venue: 'ICT Main Football Arena, Mumbai',
      startDate: new Date('2026-10-18T18:30:00Z'),
      endDate: new Date('2026-10-18T22:30:00Z'),
      registrationDeadline: new Date('2026-10-17T23:59:59Z'),
      capacity: 2500,
      registrationFee: 499.00,
      soldCount: 1420,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'pronite',
      isCurrentTenure: false,
      edition: 'legacy',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: '1. Valid College ID + Generated MANZAR Pass mandatory at turnstiles.\n2. Gates close at 19:30 IST sharp.\n3. Security wristband check required for pit entry.',
      eligibility: 'Open to all university students with authorized ticket pass.',
      accentColor: '#ec4899',
    },
    {
      title: 'Bandwars: Battle of the Rock Bands',
      slug: 'bandwars',
      description: 'Electrifying riffs, pounding double-bass beats, and raw vocal power under stadium lights. Compete for the ultimate collegiate rock trophy and recording studio vouchers.',
      status: EventStatus.PUBLISHED,
      venue: 'ICT Open Amphitheatre',
      startDate: new Date('2026-10-16T17:00:00Z'),
      endDate: new Date('2026-10-16T21:30:00Z'),
      registrationDeadline: new Date('2026-10-12T23:59:59Z'),
      capacity: 24,
      registrationFee: 599.00,
      soldCount: 16,
      isTeamEvent: true,
      minTeamSize: 3,
      maxTeamSize: 8,
      coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'music',
      isCurrentTenure: false,
      edition: 'legacy',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: '1. Max performance time: 15 mins (including soundcheck).\n2. Standard drumkit and bass backline provided.\n3. Original songs carry +20% score weight.',
      eligibility: 'College and semi-pro youth bands across India.',
      accentColor: '#6366f1',
    },
    {
      title: 'Nritya: Inter-College Group & Solo Dance',
      slug: 'dance-21',
      description: 'Synchronized acrobatics, cinematic hip-hop, classical fusion, and high-octane street styles on the grand auditorium stage.',
      status: EventStatus.PUBLISHED,
      venue: 'Auditorium Arena (Hall A)',
      startDate: new Date('2026-10-17T15:00:00Z'),
      endDate: new Date('2026-10-17T19:30:00Z'),
      registrationDeadline: new Date('2026-10-14T23:59:59Z'),
      capacity: 35,
      registrationFee: 399.00,
      soldCount: 22,
      isTeamEvent: true,
      minTeamSize: 4,
      maxTeamSize: 18,
      coverImage: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'dance',
      isCurrentTenure: false,
      edition: 'legacy',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: '1. Time limit: 6 to 10 minutes.\n2. Audio tracks must be uploaded in 320kbps format 48 hours prior.\n3. Stage dimensions: 40ft x 30ft wooden sprung floor.',
      eligibility: 'Undergraduate and postgraduate cultural dance squads.',
      accentColor: '#f43f5e',
    },
    {
      title: 'Vogue: The Grand Fashion Runway',
      slug: 'fashion-show',
      description: 'Haute couture, avant-garde thematic aesthetics, and fearless runway presence. Walk the ramp with custom designer ensembles and cinematic background scores.',
      status: EventStatus.PUBLISHED,
      venue: 'ICT Main Convention Center',
      startDate: new Date('2026-10-17T19:30:00Z'),
      endDate: new Date('2026-10-17T22:30:00Z'),
      registrationDeadline: new Date('2026-10-13T23:59:59Z'),
      capacity: 18,
      registrationFee: 699.00,
      soldCount: 14,
      isTeamEvent: true,
      minTeamSize: 8,
      maxTeamSize: 20,
      coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'fashion',
      isCurrentTenure: false,
      edition: 'legacy',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: '1. Ramp sequence: 10 to 14 mins.\n2. Green room access 3 hours prior.\n3. Judging on choreography, theme adherence, styling & poise.',
      eligibility: 'College fashion societies and design institutes.',
      accentColor: '#d946ef',
    },
    {
      title: 'Open Mic: Poetry, Stand-up & Acoustic Jam',
      slug: 'open-mic',
      description: 'A cozy, dimly-lit amphitheatre stage for soulful shayaris, stand-up comedy punches, spoken word stories, and unplugged acoustic tracks.',
      status: EventStatus.PUBLISHED,
      venue: 'Amphitheatre Courtyard',
      startDate: new Date('2026-10-16T13:00:00Z'),
      endDate: new Date('2026-10-16T16:30:00Z'),
      registrationDeadline: new Date('2026-10-15T12:00:00Z'),
      capacity: 60,
      registrationFee: 99.00,
      soldCount: 45,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'open-mic',
      isCurrentTenure: false,
      edition: 'legacy',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: '1. 4 minutes stage slot per performer.\n2. Original content preferred.\n3. Acoustic guitars / cajon provided upon request.',
      eligibility: 'Individual solo performers.',
      accentColor: '#06b6d4',
    },
    {
      title: 'CAMP: Creative Arts & Masterclass Pavilion',
      slug: 'camp',
      description: 'Workshops, interactive live mural installations, graffiti walls, photography walkthroughs, and portfolio reviews with creative industry artists.',
      status: EventStatus.PUBLISHED,
      venue: 'ICT Innovation Pavilion',
      startDate: new Date('2026-10-16T10:00:00Z'),
      endDate: new Date('2026-10-17T17:00:00Z'),
      registrationDeadline: new Date('2026-10-15T23:59:59Z'),
      capacity: 120,
      registrationFee: 149.00,
      soldCount: 88,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'camp',
      isCurrentTenure: false,
      edition: 'legacy',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: '1. Art supplies & canvas provided.\n2. Certificate of participation awarded to all workshop attendees.',
      eligibility: 'Open to all creative enthusiasts.',
      accentColor: '#f59e0b',
    },
    {
      title: 'Eco-Drive: Dadar & Mahim Beach Cleanup',
      slug: 'beach-cleanup',
      description: 'MANZAR pre-festival community action. Join 200+ student volunteers to restore the coastline, segregate marine plastics, and champion environmental sustainability.',
      status: EventStatus.PUBLISHED,
      venue: 'Dadar Chowpatty Coast (Assembly at ICT Gate 1)',
      startDate: new Date('2026-10-11T06:30:00Z'),
      endDate: new Date('2026-10-11T10:00:00Z'),
      registrationDeadline: new Date('2026-10-10T18:00:00Z'),
      capacity: 300,
      registrationFee: 0.00,
      soldCount: 245,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'social',
      isCurrentTenure: false,
      edition: 'legacy',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: '1. Gloves, collection bags, and refreshments provided.\n2. Bus shuttle available from ICT campus.',
      eligibility: 'Open to all volunteers across Mumbai.',
      accentColor: '#10b981',
    },
    {
      title: 'Letters & Literature: The Debate League',
      slug: 'letters',
      description: 'Parliamentary debates, spontaneous creative writing sprints, and fierce intellectual clashes on contemporary culture and policy.',
      status: EventStatus.PUBLISHED,
      venue: 'ICT Seminar Hall 1 & 2',
      startDate: new Date('2026-10-16T11:00:00Z'),
      endDate: new Date('2026-10-16T15:30:00Z'),
      registrationDeadline: new Date('2026-10-14T23:59:59Z'),
      capacity: 40,
      registrationFee: 199.00,
      soldCount: 28,
      isTeamEvent: true,
      minTeamSize: 2,
      maxTeamSize: 3,
      coverImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'letters',
      isCurrentTenure: false,
      edition: 'legacy',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: '1. Oxford Parliamentary debate format.\n2. 5 minutes prep time after topic disclosure.',
      eligibility: 'College debate teams.',
      accentColor: '#8b5cf6',
    },
    {
      title: 'Theme Release & Teaser Showcase',
      slug: 'theme-release',
      description: 'The ceremonial unveiling of MANZAR theme with live teaser screening, dramatic light reveals, and flashmob performances.',
      status: EventStatus.PUBLISHED,
      venue: 'ICT Central Courtyard',
      startDate: new Date('2026-10-15T16:00:00Z'),
      endDate: new Date('2026-10-15T18:00:00Z'),
      registrationDeadline: new Date('2026-10-15T12:00:00Z'),
      capacity: 1000,
      registrationFee: 0.00,
      soldCount: 890,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
      categorySlug: 'ceremony',
      isCurrentTenure: false,
      edition: 'legacy',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
      rules: '1. Open entry for all ICTians and alumni.',
      eligibility: 'All students and staff.',
      accentColor: '#eab308',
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

  console.log('✅ Created official MANZAR events and event themes');

  // 5. Create Announcements
  await prisma.announcement.createMany({
    data: [
      {
        title: 'MANZAR 21.0 Registrations Are Now Live!',
        content: 'Welcome students of ICT Mumbai and cultural delegates across India. Early registration passes are open with zero convenience fees.',
        priority: 10,
        active: true,
      },
      {
        title: 'Battle of the Bands Slot Allocations',
        content: 'Band slots are filling fast! Make sure to upload your audio portfolio link during registration.',
        priority: 5,
        active: true,
      },
    ],
  });

  console.log('✅ Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
