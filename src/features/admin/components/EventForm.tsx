'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAction } from 'next-safe-action/hooks';
import { createEventAction, updateEventAction, deleteEventAction } from '@/features/admin/actions';
import {
  ArrowLeft,
  Save,
  PlusCircle,
  Trash2,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Calendar,
  Clock,
  Users,
  IndianRupee,
  FileText,
  ShieldCheck,
  Tag,
  Check,
} from 'lucide-react';
import { EVENT_CATEGORIES_FALLBACK } from '@/features/events/constants';

export interface EventFormProps {
  mode: 'create' | 'edit';
  event?: any;
  categories: any[];
}

// Official ICT Mumbai venues for MANZAR 21.0
const OFFICIAL_VENUES = [
  { name: 'ICT Main Football Arena, Mumbai', short: 'Football Arena', type: 'Concerts & Bandwars' },
  { name: 'K.V. Auditorium', short: 'K.V. Audi', type: 'Pageant & Comedy' },
  { name: 'Godrej Canteen, ICT Mumbai', short: 'Godrej Canteen', type: 'Drives & Student Hub' },
  { name: 'ICT Central Courtyard & Fine Arts Arena', short: 'Courtyard Arena', type: 'Camp & Workshops' },
  { name: 'Chemical Engineering Quadrangle (Chem Quad)', short: 'Chem Quad', type: 'Open Mic & Exhibits' },
  { name: 'Open Amphitheatre', short: 'Amphitheatre', type: 'Acoustic & Bandwars' },
  { name: 'Health Center & Old Quad, ICT Mumbai', short: 'Health Center', type: 'Blood Donation Camp' },
  { name: 'ICT Seminar Hall 1', short: 'Seminar Hall 1', type: 'JAM & Debates' },
];

// Official MANZAR 21.0 date presets
const DATE_PRESETS = [
  {
    label: 'Fest Day 1 (14 Feb 2027)',
    start: '2027-02-14T09:00',
    end: '2027-02-14T22:00',
    deadline: '2027-02-13T23:59',
    badge: 'Main Fest',
  },
  {
    label: 'Fest Day 2 (15 Feb 2027)',
    start: '2027-02-15T09:00',
    end: '2027-02-15T22:30',
    deadline: '2027-02-14T23:59',
    badge: 'Main Fest',
  },
  {
    label: 'Fest Day 3 (16 Feb 2027)',
    start: '2027-02-16T09:00',
    end: '2027-02-16T23:00',
    deadline: '2027-02-15T23:59',
    badge: 'Grand Finale',
  },
  {
    label: 'Full 3-Day Fest (14-16 Feb 2027)',
    start: '2027-02-14T09:00',
    end: '2027-02-16T23:00',
    deadline: '2027-02-13T23:59',
    badge: 'Festival All-Days',
  },
  {
    label: 'AWAAZ Mangrove Drive (25 Oct 2026)',
    start: '2026-10-25T07:00',
    end: '2026-10-25T11:00',
    deadline: '2026-10-24T20:00',
    badge: 'CSR Drive',
  },
  {
    label: 'Coastal Beach Cleanup (08 Nov 2026)',
    start: '2026-11-08T06:30',
    end: '2026-11-08T10:00',
    deadline: '2026-11-07T20:00',
    badge: 'CSR Drive',
  },
  {
    label: 'Blood Donation Camp (15 Nov 2026)',
    start: '2026-11-15T09:30',
    end: '2026-11-15T16:30',
    deadline: '2026-11-15T16:00',
    badge: 'CSR Drive',
  },
];

// Guideline & rules presets
const RULES_PRESETS = [
  {
    title: 'Standard Collegiate Competition',
    rules: '1. Valid College Photo ID card is mandatory for all participants.\n2. Reporting time is strictly 30 minutes prior to scheduled slot.\n3. Decision of the judges will be final and binding on all competitors.\n4. Any form of indiscipline or vulgarity will lead to immediate disqualification.',
    eligibility: 'Open to all bona-fide college students with valid College ID.',
  },
  {
    title: 'Pronite & Concert Pass',
    rules: '1. Valid MANZAR 21.0 delegate pass and entry wristband required for arena entry.\n2. Wristband must be worn at all times and is strictly non-transferable.\n3. Security frisking mandatory at all gates. Outside food, drinks, and prohibited items not allowed.\n4. Arena gates close 30 minutes before headliner performance.',
    eligibility: 'Open to registered students and festival delegate pass holders.',
  },
  {
    title: 'AWAAZ Community Social Drive',
    rules: '1. Assemble at designated ICT Mumbai assembly point at reporting time.\n2. Protective gloves, safety gear, trash segregators, and water provided on-site.\n3. Wear comfortable athletic clothing and covered shoes.\n4. Official Certificate of Environmental Action / Community Service awarded upon completion.',
    eligibility: 'Open to all students, faculty, staff, and volunteers.',
  },
  {
    title: 'Creative Workshop & Camp',
    rules: '1. All art supplies, canvases, and mentor guidance provided on-spot.\n2. Work individually or in collaborative groups.\n3. Take home your finished artwork.\n4. Official MANZAR Masterclass Certificate awarded.',
    eligibility: 'Open to registered students. No prior experience required.',
  },
];

export function EventForm({ mode, event = {}, categories }: EventFormProps) {
  const router = useRouter();
  const isEdit = mode === 'edit';

  // Merge available categories with official fallback
  const availableCategories = useMemo(() => {
    if (categories && categories.length > 0) return categories;
    return EVENT_CATEGORIES_FALLBACK;
  }, [categories]);

  // Form State
  const [title, setTitle] = useState(event.title || '');
  const [slug, setSlug] = useState(event.slug || '');
  const [description, setDescription] = useState(event.description || '');
  const [status, setStatus] = useState(event.status || 'PUBLISHED');
  const [categoryId, setCategoryId] = useState(
    event.categoryId || (availableCategories[0]?.id || 'c-1')
  );
  const [venue, setVenue] = useState(
    event.venue || (isEdit ? '' : 'ICT Main Football Arena, Mumbai')
  );

  // Format dates for datetime-local inputs
  const formatDateForInput = (d: any, defaultPreset = '2027-02-14T09:00') => {
    if (d) {
      try {
        const date = new Date(d);
        if (!isNaN(date.getTime())) {
          return date.toISOString().slice(0, 16);
        }
      } catch {
        // ignore
      }
    }
    return defaultPreset;
  };

  const [startDate, setStartDate] = useState(
    isEdit ? formatDateForInput(event.startDate, '2027-02-14T09:00') : '2027-02-14T09:00'
  );
  const [endDate, setEndDate] = useState(
    isEdit ? formatDateForInput(event.endDate, '2027-02-14T22:00') : '2027-02-14T22:00'
  );
  const [registrationDeadline, setRegistrationDeadline] = useState(
    isEdit ? formatDateForInput(event.registrationDeadline, '2027-02-13T23:59') : '2027-02-13T23:59'
  );

  const [capacity, setCapacity] = useState(event.capacity ?? 100);
  const [registrationFee, setRegistrationFee] = useState(Number(event.registrationFee) || 0);

  const [isTeamEvent, setIsTeamEvent] = useState(event.isTeamEvent || false);
  const [minTeamSize, setMinTeamSize] = useState(event.minTeamSize || 1);
  const [maxTeamSize, setMaxTeamSize] = useState(event.maxTeamSize || 1);

  const [coverImage, setCoverImage] = useState(event.coverImage || '');
  const [safeCoverImage, setSafeCoverImage] = useState<string | null>(() => {
    const initial = (event.coverImage || '').trim();
    if (
      initial.startsWith('https://') ||
      initial.startsWith('http://') ||
      (initial.startsWith('/') && !initial.startsWith('//'))
    ) {
      return encodeURI(initial);
    }
    return null;
  });

  const handleCoverImageChange = (val: string) => {
    setCoverImage(val);
    const trimmed = val.trim();
    if (
      trimmed.startsWith('https://') ||
      trimmed.startsWith('http://') ||
      (trimmed.startsWith('/') && !trimmed.startsWith('//'))
    ) {
      try {
        if (trimmed.startsWith('/')) {
          setSafeCoverImage(encodeURI(trimmed));
        } else {
          const parsed = new URL(trimmed);
          if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            setSafeCoverImage(encodeURI(parsed.href));
          } else {
            setSafeCoverImage(null);
          }
        }
      } catch {
        setSafeCoverImage(null);
      }
    } else {
      setSafeCoverImage(null);
    }
  };

  const [rules, setRules] = useState(
    event.rules ||
      '1. Valid College Photo ID card is mandatory.\n2. Reporting time is 30 minutes prior to slot.\n3. Decision of the judges will be final.'
  );
  const [eligibility, setEligibility] = useState(
    event.eligibility || 'Open to all college students with valid College ID'
  );

  // Derive accent color from selected category or custom
  const selectedCategory = useMemo(() => {
    return availableCategories.find((c) => c.id === categoryId) || availableCategories[0];
  }, [availableCategories, categoryId]);

  const [accentColor, setAccentColor] = useState(
    event.theme?.accentColor || selectedCategory?.color || '#6366f1'
  );

  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEdit && (!slug || slug === title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''))) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
  };

  const handleCategorySelect = (cat: any) => {
    setCategoryId(cat.id);
    if (cat.color) {
      setAccentColor(cat.color);
    }
  };

  const applyDatePreset = (preset: typeof DATE_PRESETS[0]) => {
    setStartDate(preset.start);
    setEndDate(preset.end);
    setRegistrationDeadline(preset.deadline);
    setToastMessage({ type: 'success', text: `Applied date preset: ${preset.label}` });
  };

  const applyRulesPreset = (preset: typeof RULES_PRESETS[0]) => {
    setRules(preset.rules);
    setEligibility(preset.eligibility);
    setToastMessage({ type: 'success', text: `Applied guidelines: ${preset.title}` });
  };

  const { execute: executeCreate, isExecuting: isCreating } = useAction(createEventAction, {
    onSuccess: (res) => {
      if (res.data?.success) {
        setToastMessage({ type: 'success', text: 'Event created successfully!' });
        setTimeout(() => {
          router.push('/admin/events');
        }, 1000);
      } else {
        setToastMessage({ type: 'error', text: 'Failed to create event.' });
      }
    },
    onError: (err) => {
      setToastMessage({ type: 'error', text: err.error?.serverError || 'Failed to create event' });
    },
  });

  const { execute: executeUpdate, isExecuting: isSaving } = useAction(updateEventAction, {
    onSuccess: (res) => {
      if (res.data?.success) {
        setToastMessage({ type: 'success', text: 'Event updated successfully!' });
        setTimeout(() => {
          router.push('/admin/events');
        }, 1000);
      } else {
        setToastMessage({ type: 'error', text: 'Failed to update event.' });
      }
    },
    onError: (err) => {
      setToastMessage({ type: 'error', text: err.error?.serverError || 'Failed to update event' });
    },
  });

  const { execute: executeDelete, isExecuting: isDeleting } = useAction(deleteEventAction, {
    onSuccess: (res) => {
      if (res.data?.success) {
        router.push('/admin/events');
      } else {
        setToastMessage({ type: 'error', text: 'Failed to delete event.' });
      }
    },
    onError: (err) => {
      setToastMessage({ type: 'error', text: err.error?.serverError || 'Failed to delete event' });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setToastMessage({ type: 'error', text: 'Please enter an event title.' });
      return;
    }

    const payload = {
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      description,
      status,
      categoryId,
      venue: venue || 'ICT Main Football Arena, Mumbai',
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      registrationDeadline: new Date(registrationDeadline),
      capacity: Number(capacity) || 100,
      registrationFee: Number(registrationFee) || 0,
      isTeamEvent,
      minTeamSize: isTeamEvent ? Number(minTeamSize) : 1,
      maxTeamSize: isTeamEvent ? Number(maxTeamSize) : 1,
      coverImage: coverImage.trim() || '/images/ict-mumbai-concert.jpg',
      rules,
      eligibility,
      theme: {
        accentColor,
        coverImage: coverImage.trim() || undefined,
      },
    };

    if (isEdit) {
      executeUpdate({ id: event.id, ...payload });
    } else {
      executeCreate(payload);
    }
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      executeDelete({ id: event.id });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 pb-12">
      {/* Top Banner & Action Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/events"
            className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700/60 shadow-xs"
            title="Back to Events Directory"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white tracking-tight">
                {isEdit ? `Edit: ${event.title || 'Event'}` : 'Create New Festival Event'}
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                MANZAR 21.0
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {isEdit
                ? 'Update event schedule, venue coordinates, and attendee eligibility.'
                : 'Publish a new official competition, pronite headline, or AWAAZ outreach initiative.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          {isEdit && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Delete</span>
            </button>
          )}

          <Link
            href="/admin/events"
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-colors"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isCreating || isSaving}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-600 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 flex items-center gap-2 transition-all duration-200 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isCreating || isSaving ? 'Saving Changes...' : isEdit ? 'Save Event' : 'Publish Event'}</span>
          </button>
        </div>
      </div>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 text-sm animate-in fade-in duration-200 border ${
            toastMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          {toastMessage.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
          )}
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Main Grid: Form Sections vs Live Card Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Columns: Form Controls */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section 1: Core Details */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">Event Identity & Category</h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">Section 1 of 4</span>
            </div>

            <div>
              <label htmlFor="event-form-title" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Event Title *
              </label>
              <input
                id="event-form-title"
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Band Wars: Battle of the Rock Bands"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label htmlFor="event-form-slug" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                URL Slug
              </label>
              <div className="flex items-center rounded-xl bg-slate-950 border border-slate-800 px-3 py-1.5 focus-within:border-indigo-500">
                <span className="text-xs font-mono text-slate-500 mr-1">/events/</span>
                <input
                  id="event-form-slug"
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}
                  placeholder="band-wars"
                  className="w-full bg-transparent text-white text-sm focus:outline-none font-mono"
                />
              </div>
            </div>

            {/* Category Selector with Brand Colors */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Official MANZAR Category *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {availableCategories.map((cat: any) => {
                  const isSelected = cat.id === categoryId;
                  const catColor = cat.color || '#6366f1';
                  return (
                    <button
                      key={cat.id || cat.slug}
                      type="button"
                      onClick={() => handleCategorySelect(cat)}
                      className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all duration-150 ${
                        isSelected
                          ? 'bg-slate-800 text-white border-2 shadow-md'
                          : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                      }`}
                      style={{
                        borderColor: isSelected ? catColor : undefined,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: catColor }}
                        />
                        {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                      </div>
                      <span className="text-xs font-semibold leading-tight">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="event-form-desc" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Detailed Description & Overview
              </label>
              <textarea
                id="event-form-desc"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide an inspiring summary of the competition, judging rubrics, stages, and attendee excitement..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors resize-y leading-relaxed"
              />
            </div>
          </div>

          {/* Section 2: Dates, Schedule & Timeline Presets */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">Festival Dates & Schedule</h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">Section 2 of 4</span>
            </div>

            {/* Quick 1-Click Milestone Date Presets */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  1-Click Festival Milestone Presets
                </span>
                <span className="text-[11px] text-slate-500">Click to apply exact festival slots</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {DATE_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => applyDatePreset(p)}
                    className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-indigo-500/50 hover:bg-indigo-500/10 text-xs font-medium text-slate-300 hover:text-white transition-all flex items-center gap-1.5"
                  >
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Date Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label htmlFor="event-form-start" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Start Date & Time *
                </label>
                <input
                  id="event-form-start"
                  type="datetime-local"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="event-form-end" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  End Date & Time *
                </label>
                <input
                  id="event-form-end"
                  type="datetime-local"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="event-form-deadline" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Registration Closes *
                </label>
                <input
                  id="event-form-deadline"
                  type="datetime-local"
                  required
                  value={registrationDeadline}
                  onChange={(e) => setRegistrationDeadline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Visual Date Duration Summary */}
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5 text-slate-300">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  <strong>Schedule:</strong> {startDate.replace('T', ' ')} to {endDate.replace('T', ' ')}
                </span>
              </div>
              <span className="text-slate-500 font-mono text-[11px] hidden sm:inline">
                Deadline: {registrationDeadline.replace('T', ' ')}
              </span>
            </div>
          </div>

          {/* Section 3: Venue at ICT Mumbai */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">Venue Coordinates (ICT Mumbai)</h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">Section 3 of 4</span>
            </div>

            {/* Venue 1-Click Chip Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Select Official ICT Mumbai Venue
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {OFFICIAL_VENUES.map((v) => (
                  <button
                    key={v.name}
                    type="button"
                    onClick={() => setVenue(v.name)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      venue === v.name
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-xs'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="font-bold text-xs leading-tight mb-0.5 truncate">{v.short}</div>
                    <div className="text-[10px] text-slate-500 truncate">{v.type}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="event-form-venue" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Custom or Selected Venue String *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                <input
                  id="event-form-venue"
                  type="text"
                  required
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g. ICT Main Football Arena, Mumbai"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Capacity, Fee & Participation Mode */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">Attendance, Pricing & Team Rules</h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">Section 4 of 4</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Capacity */}
              <div>
                <label htmlFor="event-form-capacity" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Max Attendee Capacity *
                </label>
                <input
                  id="event-form-capacity"
                  type="number"
                  min={1}
                  required
                  value={capacity}
                  onChange={(e) => setCapacity(Number.parseInt(e.target.value, 10) || 1)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors mb-2"
                />
                <div className="flex flex-wrap gap-1.5">
                  {[50, 100, 250, 500, 1500, 3500].map((cap) => (
                    <button
                      key={cap}
                      type="button"
                      onClick={() => setCapacity(cap)}
                      className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 hover:border-slate-700 text-[11px] font-mono text-slate-400 hover:text-white"
                    >
                      {cap >= 1000 ? `${cap / 1000}k` : cap}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fee */}
              <div>
                <label htmlFor="event-form-fee" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Registration Fee (INR ₹)
                </label>
                <div className="relative mb-2">
                  <span className="absolute left-3.5 top-2.5 text-sm font-bold text-slate-400">₹</span>
                  <input
                    id="event-form-fee"
                    type="number"
                    min={0}
                    step={10}
                    value={registrationFee}
                    onChange={(e) => setRegistrationFee(Number.parseFloat(e.target.value) || 0)}
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[0, 50, 100, 200, 500].map((fee) => (
                    <button
                      key={fee}
                      type="button"
                      onClick={() => setRegistrationFee(fee)}
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-mono ${
                        registrationFee === fee
                          ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {fee === 0 ? 'FREE' : `₹${fee}`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Team vs Solo Mode */}
            <div className="pt-2 border-t border-slate-800/80">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-sm font-bold text-white">Team Competition Mode</h4>
                  <p className="text-xs text-slate-400">
                    Toggle if this event requires team registrations (e.g. Band Wars, Relay Art, Fashion Troupe).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTeamEvent(!isTeamEvent)}
                  className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-0.5 ${
                    isTeamEvent ? 'bg-indigo-600' : 'bg-slate-800'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                      isTeamEvent ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {isTeamEvent && (
                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800 animate-in fade-in duration-200">
                  <div>
                    <label htmlFor="event-form-min-team" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Min Team Size
                    </label>
                    <input
                      id="event-form-min-team"
                      type="number"
                      min={1}
                      max={maxTeamSize}
                      value={minTeamSize}
                      onChange={(e) => setMinTeamSize(Number.parseInt(e.target.value, 10) || 1)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="event-form-max-team" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Max Team Size
                    </label>
                    <input
                      id="event-form-max-team"
                      type="number"
                      min={minTeamSize}
                      value={maxTeamSize}
                      onChange={(e) => setMaxTeamSize(Number.parseInt(e.target.value, 10) || minTeamSize)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Guidelines & Rules Presets */}
            <div className="pt-2 border-t border-slate-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Guidelines & Eligibility Presets
                </label>
                <span className="text-[11px] text-slate-500">Click to populate standard rules</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {RULES_PRESETS.map((rp) => (
                  <button
                    key={rp.title}
                    type="button"
                    onClick={() => applyRulesPreset(rp)}
                    className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-xs text-slate-300 hover:text-white flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{rp.title}</span>
                  </button>
                ))}
              </div>

              <div>
                <label htmlFor="event-form-rules" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Official Rules & Code of Conduct
                </label>
                <textarea
                  id="event-form-rules"
                  rows={3}
                  value={rules}
                  onChange={(e) => setRules(e.target.value)}
                  placeholder="Specify criteria, scoring rubrics, equipment restrictions..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors resize-y leading-relaxed"
                />
              </div>

              <div>
                <label htmlFor="event-form-eligibility" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Eligibility Requirements
                </label>
                <input
                  id="event-form-eligibility"
                  type="text"
                  value={eligibility}
                  onChange={(e) => setEligibility(e.target.value)}
                  placeholder="e.g. Open to all registered college students with valid College ID"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Status, Media Branding & Live Preview Card */}
        <div className="lg:col-span-4 space-y-6">
          {/* Publication Status Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Tag className="w-4 h-4 text-indigo-400" />
              Publishing State
            </h3>

            <div>
              <label htmlFor="event-form-status" className="sr-only">
                Publishing Status
              </label>
              <select
                id="event-form-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-semibold focus:border-indigo-500 focus:outline-none transition-colors"
              >
                <option value="PUBLISHED">Published (Live on Public Site)</option>
                <option value="DRAFT">Draft (Admin Internal Only)</option>
                <option value="COMPLETED">Completed / Concluded</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Published events immediately appear on the public <code className="text-indigo-400">/events</code> directory and allow delegate registrations.
            </p>
          </div>

          {/* Media & Aesthetic Theme */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Cover Media & Accent Color
            </h3>

            <div>
              <label htmlFor="event-form-cover-image" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Cover Image URL
              </label>
              <input
                id="event-form-cover-image"
                type="text"
                value={coverImage}
                onChange={(e) => handleCoverImageChange(e.target.value)}
                placeholder="/images/ict-mumbai-concert.jpg or Unsplash URL"
                className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">Direct local path or Unsplash photo link.</span>
            </div>

            <div>
              <label htmlFor="event-form-accent-color" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Theme Accent Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  id="event-form-accent-color"
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-10 h-10 rounded-lg bg-transparent cursor-pointer border-0"
                />
                <span className="font-mono text-sm text-slate-300 uppercase">{accentColor}</span>
              </div>
            </div>
          </div>

          {/* Live Festival Listing Card Preview */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Live Card Preview
              </h3>
              <span className="text-[10px] font-mono uppercase bg-slate-800 px-2 py-0.5 rounded text-slate-400">
                Public Site
              </span>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#0B0F19] border border-slate-800 shadow-2xl relative transition-all">
              <div
                className="h-40 w-full relative bg-slate-950 flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: safeCoverImage ? undefined : accentColor + '20' }}
              >
                {safeCoverImage ? (
                  <Image
                    src={safeCoverImage}
                    alt={title || 'Event Cover'}
                    fill
                    sizes="(max-width: 768px) 100vw, 384px"
                    className="object-cover"
                  />
                ) : (
                  <Sparkles className="w-8 h-8 text-slate-600" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-80" />

                {selectedCategory && (
                  <span
                    className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-white shadow-md"
                    style={{ backgroundColor: selectedCategory.color || '#6366f1' }}
                  >
                    {selectedCategory.name}
                  </span>
                )}

                <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-black/70 text-white backdrop-blur-md border border-white/10">
                  {registrationFee === 0 ? 'FREE' : `₹${registrationFee}`}
                </span>
              </div>

              <div className="p-4 space-y-2.5">
                <h4 className="font-bold text-white text-base truncate leading-snug">
                  {title || 'Untitled Festival Event'}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {description || 'Provide a description to showcase event guidelines, highlights, and rules to attendees.'}
                </p>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5 truncate max-w-[180px]">
                    <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span className="truncate">{venue || 'ICT Mumbai'}</span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[11px] text-slate-400 shrink-0">
                    <Users className="w-3.5 h-3.5 text-slate-500" />
                    <span>Cap: {capacity}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

export default EventForm;
