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
      name: 'Cultural Secretary',
      username: 'coord',
      email: 'coord@manzar.ictmumbai.edu.in',
      phone: '9876543211',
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
    { name: 'Music', slug: 'music', color: '#6366f1', icon: 'Music', description: 'Vocal, instrumental, and band battles' },
    { name: 'Dance', slug: 'dance', color: '#ec4899', icon: 'Sparkles', description: 'Solo, duo, and group choreography' },
    { name: 'Drama', slug: 'drama', color: '#f59e0b', icon: 'Theater', description: 'Street plays, one-act theatre, and monoacting' },
    { name: 'Gaming', slug: 'gaming', color: '#10b981', icon: 'Gamepad2', description: 'Esports, FIFA, BGMI, and Valorant showdowns' },
    { name: 'Art & Design', slug: 'art', color: '#8b5cf6', icon: 'Palette', description: 'Digital illustration, sketching, and installations' },
    { name: 'Literature', slug: 'literature', color: '#06b6d4', icon: 'BookOpen', description: 'Debates, poetry slam, and creative writing' },
    { name: 'Fashion', slug: 'fashion', color: '#f43f5e', icon: 'Shirt', description: 'Runway couture and themed fashion parade' },
    { name: 'Technical & Quizzing', slug: 'tech-quiz', color: '#3b82f6', icon: 'BrainCircuit', description: 'Trivia, tech mashups, and trivia leagues' },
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

  // 4. Create Flagship Events
  const events = [
    {
      title: 'Symphony of Strings & Beats',
      slug: 'symphony-battle-of-bands',
      description: 'The ultimate college rock and fusion band battle under the stadium lights. Bring your original compositions and crowd-electrifying solos.',
      categorySlug: 'music',
      venue: 'ICT Main Amphitheatre',
      startDate: new Date('2026-10-15T18:00:00Z'),
      endDate: new Date('2026-10-15T22:00:00Z'),
      registrationDeadline: new Date('2026-10-10T23:59:59Z'),
      capacity: 30,
      registrationFee: 499.00,
      isTeamEvent: true,
      minTeamSize: 3,
      maxTeamSize: 8,
      rules: '1. Max performance time: 15 mins (including sound check).\n2. Standard drum kit provided.\n3. Original compositions earn bonus points.',
      eligibility: 'All college students with valid College ID.',
      coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Nritya: The Grand Group Dance',
      slug: 'nritya-group-dance',
      description: 'Synchronized energy, cinematic storytelling, and explosive choreography on the grand stage.',
      categorySlug: 'dance',
      venue: 'Auditorium Hall A',
      startDate: new Date('2026-10-16T16:00:00Z'),
      endDate: new Date('2026-10-16T20:30:00Z'),
      registrationDeadline: new Date('2026-10-12T23:59:59Z'),
      capacity: 25,
      registrationFee: 399.00,
      isTeamEvent: true,
      minTeamSize: 4,
      maxTeamSize: 15,
      rules: '1. Track duration: 6-10 mins.\n2. Props must be registered beforehand.\n3. Vulgarity leads to immediate disqualification.',
      eligibility: 'Open to all undergraduate and postgraduate students.',
      coverImage: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Nukkad Natak: Street Play Arena',
      slug: 'nukkad-natak',
      description: 'Loud voices, thumping dhols, and hard-hitting social commentary echoing across the quad.',
      categorySlug: 'drama',
      venue: 'Central Quadrangle, ICT',
      startDate: new Date('2026-10-15T11:00:00Z'),
      endDate: new Date('2026-10-15T14:30:00Z'),
      registrationDeadline: new Date('2026-10-11T23:59:59Z'),
      capacity: 20,
      registrationFee: 299.00,
      isTeamEvent: true,
      minTeamSize: 8,
      maxTeamSize: 20,
      rules: '1. Max duration: 15 minutes.\n2. No electronic amplification allowed.\n3. Acapella and live percussions only.',
      eligibility: 'Open to all college cultural clubs.',
      coverImage: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Valorant Champions Tour: MANZAR LAN',
      slug: 'valorant-championship',
      description: '5v5 tactical FPS LAN battle tournament on high-refresh-rate setups with live casting and audience big-screens.',
      categorySlug: 'gaming',
      venue: 'ICT Gaming & Computing Complex',
      startDate: new Date('2026-10-16T10:00:00Z'),
      endDate: new Date('2026-10-16T18:00:00Z'),
      registrationDeadline: new Date('2026-10-14T18:00:00Z'),
      capacity: 32,
      registrationFee: 250.00,
      isTeamEvent: true,
      minTeamSize: 5,
      maxTeamSize: 6,
      rules: '1. Single elimination BO1, Finals BO3.\n2. Bring your own peripherals allowed.\n3. Tournament client rules apply.',
      eligibility: 'All verified students.',
      coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Vogue: The Runway Elegance',
      slug: 'vogue-fashion-show',
      description: 'Haute couture meets avant-garde themes. Walk the ramp with grace, attitude, and custom attire.',
      categorySlug: 'fashion',
      venue: 'Main Auditorium Arena',
      startDate: new Date('2026-10-17T19:00:00Z'),
      endDate: new Date('2026-10-17T22:00:00Z'),
      registrationDeadline: new Date('2026-10-13T23:59:59Z'),
      capacity: 15,
      registrationFee: 599.00,
      isTeamEvent: true,
      minTeamSize: 6,
      maxTeamSize: 16,
      rules: '1. Stage time: 10-12 mins.\n2. Theme originality and synchronization prioritized.\n3. Green room access 2 hours prior.',
      eligibility: 'College fashion societies.',
      coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Kavya: Hindi & Urdu Poetry Slam',
      slug: 'kavya-poetry-slam',
      description: 'Shayari, spoken word, and soul-stirring verses in Hindi, Urdu, and English.',
      categorySlug: 'literature',
      venue: 'Seminar Hall 2',
      startDate: new Date('2026-10-16T14:00:00Z'),
      endDate: new Date('2026-10-16T17:00:00Z'),
      registrationDeadline: new Date('2026-10-14T23:59:59Z'),
      capacity: 50,
      registrationFee: 99.00,
      isTeamEvent: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      rules: '1. Max 4 minutes per participant.\n2. Self-written content mandatory.\n3. No offensive political defamation.',
      eligibility: 'Individual solo entry.',
      coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  for (const evt of events) {
    const categoryId = createdCategories[evt.categorySlug];
    const createdEvent = await prisma.event.create({
      data: {
        title: evt.title,
        slug: evt.slug,
        description: evt.description,
        status: EventStatus.PUBLISHED,
        venue: evt.venue,
        startDate: evt.startDate,
        endDate: evt.endDate,
        registrationDeadline: evt.registrationDeadline,
        capacity: evt.capacity,
        registrationFee: evt.registrationFee,
        isTeamEvent: evt.isTeamEvent,
        minTeamSize: evt.minTeamSize,
        maxTeamSize: evt.maxTeamSize,
        soldCount: 0,
        coverImage: evt.coverImage,
        rules: evt.rules,
        eligibility: evt.eligibility,
        categoryId,
        coordinatorId: coordinator.id,
      },
    });

    await prisma.eventTheme.create({
      data: {
        eventId: createdEvent.id,
        accentColor: '#6366f1',
        coverImage: evt.coverImage,
        backgroundStyle: 'gradient',
        typographyStyle: 'cinematic',
      },
    });
  }

  console.log('✅ Created flagship events and event themes');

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
