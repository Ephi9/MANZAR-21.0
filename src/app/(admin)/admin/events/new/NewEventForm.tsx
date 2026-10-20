'use client';

import React from 'react';
import { EventForm } from '@/features/admin/components/EventForm';

export interface NewEventFormProps {
  categories: any[];
}

export function NewEventForm({ categories }: NewEventFormProps) {
  return <EventForm mode="create" categories={categories} />;
}

export default NewEventForm;
