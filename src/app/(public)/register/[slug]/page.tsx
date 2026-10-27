'use client';

import React, { use } from 'react';
import { OFFICIAL_MANZAR_EVENTS } from '@/features/events/repository';
import { RegistrationsMaskOff } from '@/components/registration/RegistrationsMaskOff';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function GuestRegisterPage({ params }: PageProps) {
  const { slug } = use(params);

  // Find event details
  const event = OFFICIAL_MANZAR_EVENTS.find((e) => e.slug === slug) || {
    title: slug.replace(/-/g, ' ').toUpperCase(),
    slug,
  };

  return <RegistrationsMaskOff eventTitle={event.title} />;
}
