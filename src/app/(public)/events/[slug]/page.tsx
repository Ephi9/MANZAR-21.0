import { Footer } from '@/components/layout/Footer';
import { notFound } from 'next/navigation';
import { getEventBySlug } from '@/features/events/repository';
import { EventDetailPage } from '@/features/events/components/EventDetailPage';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: 'Event Not Found | MANZAR 21.0' };
  
  return {
    title: `${event.title} | MANZAR 21.0`,
    description: event.description,
  };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  
  if (!event) {
    notFound();
  }

  const serializedEvent = {
    ...event,
    registrationFee: Number(event.registrationFee),
  };

  return <><EventDetailPage event={serializedEvent} /><Footer eventContacts={event.coordinators ?? []} /></>;
}
