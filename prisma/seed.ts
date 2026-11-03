import { PrismaClient, UserRole, EventStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { MANZAR_SECRETARIES, OFFICIAL_MANZAR_EVENTS, MANZAR_EVENT_CATEGORIES } from '../src/features/events/constants';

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

  // 2. Create Users (Admin, Coordinator) - read credentials from environment
  const adminPassword =
    process.env.ADMIN_SEED_PASSWORD ||
    process.env.INITIAL_ADMIN_PASSWORD ||
    process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    throw new Error(
      'ADMIN_SEED_PASSWORD or INITIAL_ADMIN_PASSWORD environment variable must be set to seed admin users.'
    );
  }

  const passwordHash = await bcrypt.hash(adminPassword, 10);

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

  const masterAdminPassword =
    process.env.MASTER_ADMIN_PASSWORD ||
    process.env.ADMIN_SEED_PASSWORD ||
    adminPassword;
  const masterAdminHash = await bcrypt.hash(masterAdminPassword, 10);
  await prisma.user.create({
    data: {
      name: 'MANZAR Administrator',
      username: 'admin@manzar21',
      email: 'admin@manzar21',
      phone: null,
      college: 'Institute of Chemical Technology, Mumbai',
      role: UserRole.ADMIN,
      passwordHash: masterAdminHash,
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
  const categories = MANZAR_EVENT_CATEGORIES;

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

  // 4. Create Official MANZAR Events from Reference Brochure:
  // Active 21.0 initiatives are PUBLISHED (Fee: 0, soldCount: 0).
  // Historical brochure past edition archives are COMPLETED (Fee: 0, soldCount: 0).
  const events = OFFICIAL_MANZAR_EVENTS;

  for (const evt of events) {
    const catSlug = (evt as any).categorySlug || (evt as any).category?.slug || 'social';
    const categoryId = createdCategories[catSlug];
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

    const themeAccent = (evt as any).accentColor || (evt as any).category?.color || '#10b981';
    await prisma.eventTheme.create({
      data: {
        eventId: createdEvent.id,
        accentColor: themeAccent,
        coverImage: evt.coverImage,
        backgroundStyle: 'gradient',
        typographyStyle: 'cinematic',
      },
    });
  }

  console.log('✅ Created official MANZAR events and event themes from reference brochure');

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

  console.log('✅ Clean seed completed successfully with authentic brochure data & zero dummy accounts!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });