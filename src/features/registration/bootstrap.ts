import { prisma } from '@/lib/db';
import { OFFICIAL_MANZAR_EVENTS, MANZAR_EVENT_CATEGORIES } from '@/features/events/constants';
import {
  DEFAULT_REGISTRATION_POLICY,
  REGISTRATION_POLICY_CONTENT_KEY,
} from './policy';

/**
 * Non-destructively ensures official categories, all 10 official MANZAR 21.0
 * competitions, Manzar Night entry event, and default registration_access_policy exist in DB.
 * Preserves existing users, registrations, tickets, and payments.
 */
export async function syncOfficialRegistrationCatalog(): Promise<void> {
  const categoryIdBySlug = new Map<string, string>();

  for (let i = 0; i < MANZAR_EVENT_CATEGORIES.length; i++) {
    const cat = MANZAR_EVENT_CATEGORIES[i];
    const upserted = await prisma.eventCategory.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        color: cat.color ?? undefined,
        icon: cat.icon ?? undefined,
        description: cat.description ?? undefined,
        sortOrder: i + 1,
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        color: cat.color,
        icon: cat.icon,
        description: cat.description,
        sortOrder: i + 1,
      },
    });
    categoryIdBySlug.set(cat.slug, upserted.id);
  }

  for (const evt of OFFICIAL_MANZAR_EVENTS) {
    const catSlug = (evt as { category?: { slug?: string } }).category?.slug;
    let categoryId = catSlug ? categoryIdBySlug.get(catSlug) ?? null : null;

    if (catSlug && !categoryId && evt.category) {
      const catRow = await prisma.eventCategory.upsert({
        where: { slug: catSlug },
        update: {
          name: evt.category.name,
          color: evt.category.color ?? undefined,
        },
        create: {
          name: evt.category.name,
          slug: catSlug,
          color: evt.category.color ?? undefined,
        },
      });
      categoryId = catRow.id;
      categoryIdBySlug.set(catSlug, catRow.id);
    }

    await prisma.event.upsert({
      where: { slug: evt.slug },
      update: {
        title: evt.title,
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
        coverImage: evt.coverImage,
        rules: evt.rules,
        eligibility: evt.eligibility,
        isCurrentTenure: evt.isCurrentTenure,
        edition: evt.edition,
        tenureBadge: evt.tenureBadge,
        ...(categoryId ? { categoryId } : {}),
      },
      create: {
        id: evt.id,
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
        soldCount: 0,
        coverImage: evt.coverImage,
        rules: evt.rules,
        eligibility: evt.eligibility,
        isCurrentTenure: evt.isCurrentTenure,
        edition: evt.edition,
        tenureBadge: evt.tenureBadge,
        categoryId,
      },
    });
  }

  const existingPolicy = await prisma.siteContent.findUnique({
    where: { key: REGISTRATION_POLICY_CONTENT_KEY },
  });
  if (!existingPolicy) {
    await prisma.siteContent.create({
      data: {
        key: REGISTRATION_POLICY_CONTENT_KEY,
        value: DEFAULT_REGISTRATION_POLICY as unknown as object,
        updatedBy: 'system-bootstrap',
      },
    });
  }
}
