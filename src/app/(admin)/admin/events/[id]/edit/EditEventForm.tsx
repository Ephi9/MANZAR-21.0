'use client';

import React from 'react';
import { EventForm } from '@/features/admin/components/EventForm';

export interface EditEventFormProps {
  event: any;
  categories: any[];
}

export function EditEventForm({ event, categories }: EditEventFormProps) {
  return <EventForm mode="edit" event={event} categories={categories} />;
}

export default EditEventForm;
