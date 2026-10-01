'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Calendar, MapPin } from 'lucide-react';
import { OFFICIAL_MANZAR_EVENTS } from '@/features/events/repository';
import { GeneralRegistrationForm } from '@/components/registration/GeneralRegistrationForm';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function GuestRegisterPage({ params }: PageProps) {
  const { slug } = use(params);

  // Find event details
  const event = OFFICIAL_MANZAR_EVENTS.find((e) => e.slug === slug) || {
    title: slug.replace(/-/g, ' ').toUpperCase(),
    slug,
    venue: 'Institute of Chemical Technology, Mumbai',
    startDate: new Date('2026-10-16T10:00:00Z'),
    category: { name: 'MANZAR Event', color: '#10b981' },
  };

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-4 sm:px-6 md:px-12 selection:bg-amber-400 selection:text-black">
      {/* Background radial glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10 space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <Link href="/events" className="hover:text-amber-400 transition-colors flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Events</span>
          </Link>
          <span>/</span>
          <span className="text-white truncate">{event.title}</span>
        </div>

        {/* Notice Card for Event Registration */}
        <div className="p-6 rounded-2xl bg-zinc-950/80 border border-amber-400/30 text-center space-y-3 backdrop-blur-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-amber-400/15 text-amber-300 border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Event Registration Status</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">
            {event.title}
          </h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Registrations for individual competitions and stage events will be starting soon. Complete your general pre-registration below to receive priority access and festival updates.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
              <span>MANZAR 21.0</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-pink-400" />
              <span>{event.venue || 'ICT Campus, Mumbai'}</span>
            </span>
          </div>
        </div>

        {/* General Pre-Registration Form */}
        <GeneralRegistrationForm />
      </div>
    </div>
  );
}
