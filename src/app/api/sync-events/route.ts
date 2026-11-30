import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { OFFICIAL_MANZAR_EVENTS } from '@/features/events/repository';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret') || req.headers.get('x-sync-secret');
  const validSecret = process.env.SYNC_SECRET || process.env.ADMIN_SEED_PASSWORD;
  const isSecretValid = Boolean(validSecret && secret && secret.trim() === validSecret.trim());

  let isAuthorized = isSecretValid;
  if (!isAuthorized) {
    try {
      const { verifyAdminSession } = await import('@/lib/admin-auth');
      const session = await verifyAdminSession(req);
      if (session && session.role === 'ADMIN') {
        isAuthorized = true;
      }
    } catch {}
  }

  if (!isAuthorized) {
    return NextResponse.json(
      { error: 'Unauthorized: Admin authentication or valid sync secret is required.' },
      { status: 401 }
    );
  }

  const log: string[] = [];
  try {
    // 1. Force blood-donation-camp to isCurrentTenure = false in DB
    const bdUpdate = await prisma.event.updateMany({
      where: { slug: 'blood-donation-camp' },
      data: { isCurrentTenure: false },
    });
    log.push(`Updated blood-donation-camp isCurrentTenure: false (count: ${bdUpdate.count})`);

    // 2. Clear foreign key references and delete legacy 'camp', 'nritya', and 'vogue' rows if present
    const legacyStaleEvents = await prisma.event.findMany({
      where: {
        OR: [
          { slug: 'camp' },
          { slug: { contains: 'nritya', mode: 'insensitive' } },
          { title: { contains: 'nritya', mode: 'insensitive' } },
          { slug: { contains: 'vogue', mode: 'insensitive' } },
          { title: { contains: 'vogue', mode: 'insensitive' } },
        ],
      },
    });
    for (const stale of legacyStaleEvents) {
      await prisma.eventTheme.deleteMany({ where: { eventId: stale.id } });
      await prisma.ticket.deleteMany({ where: { registration: { eventId: stale.id } } });
      await prisma.registration.deleteMany({ where: { eventId: stale.id } });
      await prisma.event.delete({ where: { id: stale.id } });
      log.push(`Cleaned up and deleted unapproved event record: ${stale.slug} (${stale.title})`);
    }

    // 3. Ensure categories exist
    const defaultCategories = [
      { name: 'Social Initiatives', slug: 'social', color: '#10b981', icon: 'Heart', description: 'CSR and community outreach initiatives' },
      { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899', icon: 'Sparkles', description: 'Celebrity nights and concert stages' },
      { name: 'Music & Bandwars', slug: 'music', color: '#6366f1', icon: 'Music', description: 'Musical battles and vocal competitions' },
      { name: 'Performing Arts & Comedy', slug: 'comedy', color: '#a855f7', icon: 'Drama', description: 'Theater, drama, and stand-up performances' },
      { name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef', icon: 'Crown', description: 'Runway shows and style showcases' },
      { name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4', icon: 'Mic', description: 'Poetry, stand-up comedy, and acoustic jams' },
      { name: 'Workshops & Manzar Camp', slug: 'camp', color: '#f59e0b', icon: 'Palette', description: 'Creative arts masterclasses, murals, and collaborative art' },
      { name: 'Ceremonials & Highlights', slug: 'ceremony', color: '#eab308', icon: 'Compass', description: 'Inauguration, theme reveals, and formal assemblies' },
    ];

    for (let i = 0; i < defaultCategories.length; i++) {
      const cat = defaultCategories[i];
      await prisma.eventCategory.upsert({
        where: { slug: cat.slug },
        update: { name: cat.name, color: cat.color, icon: cat.icon, description: cat.description, sortOrder: i + 1 },
        create: { name: cat.name, slug: cat.slug, color: cat.color, icon: cat.icon, description: cat.description, sortOrder: i + 1 },
      });
    }

    // 4. Upsert all official events
    for (const evt of OFFICIAL_MANZAR_EVENTS) {
      if (!evt.category?.slug) continue;
      const cat = await prisma.eventCategory.findUnique({
        where: { slug: evt.category.slug },
      });

      if (!cat) continue;

      await prisma.event.upsert({
        where: { slug: evt.slug },
        update: {
          title: evt.title,
          description: evt.description,
          status: evt.status,
          venue: evt.venue,
          capacity: evt.capacity,
          coverImage: evt.coverImage,
          isCurrentTenure: evt.isCurrentTenure,
          edition: evt.edition,
          tenureBadge: evt.tenureBadge,
          rules: evt.rules,
          eligibility: evt.eligibility,
          categoryId: cat.id,
        },
        create: {
          title: evt.title,
          slug: evt.slug,
          description: evt.description,
          status: evt.status,
          venue: evt.venue,
          startDate: evt.startDate,
          endDate: evt.endDate,
          registrationDeadline: evt.registrationDeadline,
          capacity: evt.capacity,
          registrationFee: 0,
          coverImage: evt.coverImage,
          isCurrentTenure: evt.isCurrentTenure,
          edition: evt.edition,
          tenureBadge: evt.tenureBadge,
          rules: evt.rules,
          eligibility: evt.eligibility,
          categoryId: cat.id,
        },
      });
      log.push(`Upserted event: ${evt.slug} (${evt.title}) [isCurrentTenure: ${evt.isCurrentTenure}]`);
    }

    return NextResponse.json({
      success: true,
      message: 'All events synchronized successfully with official brochure and active lineup.',
      log,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        log,
      },
      { status: 500 }
    );
  }
}
