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
  Trash2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Calendar,
  Clock,
  Users,
  IndianRupee,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { EVENT_CATEGORIES_FALLBACK } from '@/features/events/constants';

export interface EventFormProps {
  mode: 'create' | 'edit';
  event?: any;
  categories: any[];
}

const OFFICIAL_VENUES = [
  'ICT Main Football Arena, Mumbai',
  'K.V. Auditorium',
  'Godrej Canteen, ICT Mumbai',
  'ICT Central Courtyard & Fine Arts Arena',
  'Chemical Engineering Quadrangle (Chem Quad)',
  'Open Amphitheatre',
  'Health Center & Old Quad, ICT Mumbai',
  'ICT Seminar Hall 1',
];

const DATE_PRESETS = [
  {
    label: 'Day 1 (14 Feb)',
    start: '2027-02-14T09:00',
    end: '2027-02-14T22:00',
    deadline: '2027-02-13T23:59',
  },
  {
    label: 'Day 2 (15 Feb)',
    start: '2027-02-15T09:00',
    end: '2027-02-15T22:30',
    deadline: '2027-02-14T23:59',
  },
  {
    label: 'Day 3 (16 Feb)',
    start: '2027-02-16T09:00',
    end: '2027-02-16T23:00',
    deadline: '2027-02-15T23:59',
  },
  {
    label: 'Mangrove Drive (25 Oct)',
    start: '2026-10-25T07:00',
    end: '2026-10-25T11:00',
    deadline: '2026-10-24T20:00',
  },
  {
    label: 'Beach Cleanup (08 Nov)',
    start: '2026-11-08T06:30',
    end: '2026-11-08T10:00',
    deadline: '2026-11-07T20:00',
  },
  {
    label: 'Blood Donation (15 Nov)',
    start: '2026-11-15T09:30',
    end: '2026-11-15T16:30',
    deadline: '2026-11-15T16:00',
  },
];

const GUIDELINES_PRESETS = [
  {
    title: 'Standard Competition',
    rules: '1. Valid College Photo ID card is mandatory.\n2. Reporting time is strictly 30 minutes prior to slot.\n3. Decision of the judges is final and binding.',
    eligibility: 'Open to all college students with valid College ID.',
  },
  {
    title: 'Pronite Entry Pass',
    rules: '1. Valid MANZAR 21.0 delegate pass and wristband required.\n2. Wristband is strictly non-transferable.\n3. Security verification mandatory at all gates.',
    eligibility: 'Open to registered students and delegate pass holders.',
  },
  {
    title: 'AWAAZ Social Drive',
    rules: '1. Assemble at designated ICT Mumbai point on time.\n2. Safety gear and kits provided on-site.\n3. Certificate of Community Service awarded upon completion.',
    eligibility: 'Open to all students, faculty, and volunteers.',
  },
];

export function EventForm({ mode, event = {}, categories }: EventFormProps) {
  const router = useRouter();
  const isEdit = mode === 'edit';

  const availableCategories = useMemo(() => {
    if (categories && categories.length > 0) return categories;
    return EVENT_CATEGORIES_FALLBACK;
  }, [categories]);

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
      '1. Valid College Photo ID card is mandatory.\n2. Reporting time is 30 minutes prior to slot.\n3. Decision of the judges is final.'
  );
  const [eligibility, setEligibility] = useState(
    event.eligibility || 'Open to all college students with valid College ID'
  );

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

  const applyDatePreset = (preset: typeof DATE_PRESETS[0]) => {
    setStartDate(preset.start);
    setEndDate(preset.end);
    setRegistrationDeadline(preset.deadline);
  };

  const applyGuidelinesPreset = (preset: typeof GUIDELINES_PRESETS[0]) => {
    setRules(preset.rules);
    setEligibility(preset.eligibility);
  };

  const { execute: executeCreate, isExecuting: isCreating } = useAction(createEventAction, {
    onSuccess: (res) => {
      if (res.data?.success) {
        setToastMessage({ type: 'success', text: 'Event created successfully' });
        setTimeout(() => router.push('/admin/events'), 800);
      } else {
        setToastMessage({ type: 'error', text: 'Failed to create event' });
      }
    },
    onError: (err) => {
      setToastMessage({ type: 'error', text: err.error?.serverError || 'Failed to create event' });
    },
  });

  const { execute: executeUpdate, isExecuting: isSaving } = useAction(updateEventAction, {
    onSuccess: (res) => {
      if (res.data?.success) {
        setToastMessage({ type: 'success', text: 'Event updated successfully' });
        setTimeout(() => router.push('/admin/events'), 800);
      } else {
        setToastMessage({ type: 'error', text: 'Failed to update event' });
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
        setToastMessage({ type: 'error', text: 'Failed to cancel event' });
      }
    },
    onError: (err) => {
      setToastMessage({ type: 'error', text: err.error?.serverError || 'Failed to cancel event' });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setToastMessage({ type: 'error', text: 'Please enter an event title' });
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
    if (confirm('Cancel this event? Existing registrations and history will be retained.')) {
      executeDelete({ id: event.id });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/events"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
            title="Back to Events"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              {isEdit ? 'Edit Event' : 'New Event'}
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              {isEdit ? event.title : 'Configure festival schedule, category, venue, and rules.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isEdit && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-colors disabled:opacity-50"
            >
              Cancel event
            </button>
          )}

          <Link
            href="/admin/events"
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-colors"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isCreating || isSaving}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-xs disabled:opacity-50"
          >
            <Save size={13} />
            <span>{isCreating || isSaving ? 'Saving...' : isEdit ? 'Save Changes' : 'Publish Event'}</span>
          </button>
        </div>
      </div>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          className={`p-3 rounded-lg flex items-center gap-2.5 text-xs border ${
            toastMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
          }`}
        >
          {toastMessage.type === 'success' ? (
            <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle size={15} className="text-rose-400 shrink-0" />
          )}
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Grid: Form Sections vs Meta Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Details (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Card 1: General Info */}
          <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl p-5 space-y-4">
            <h2 className="text-sm font-semibold text-white">General Information</h2>

            <div>
              <label htmlFor="event-title" className="block text-xs font-medium text-slate-400 mb-1">
                Event Title *
              </label>
              <input
                id="event-title"
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Band Wars: Battle of the Rock Bands"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-slate-600 transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="event-slug" className="block text-xs font-medium text-slate-400 mb-1">
                  URL Slug
                </label>
                <div className="flex items-center rounded-lg bg-slate-950 border border-slate-800 px-3 py-1.5 focus-within:border-slate-600">
                  <span className="text-xs font-mono text-slate-500 mr-1">/events/</span>
                  <input
                    id="event-slug"
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}
                    className="w-full bg-transparent text-white text-xs font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="event-category" className="block text-xs font-medium text-slate-400 mb-1">
                  Category *
                </label>
                <select
                  id="event-category"
                  value={categoryId}
                  onChange={(e) => {
                    const cat = availableCategories.find((c) => c.id === e.target.value);
                    setCategoryId(e.target.value);
                    if (cat?.color) setAccentColor(cat.color);
                  }}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-slate-600"
                >
                  {availableCategories.map((cat: any) => (
                    <option key={cat.id || cat.slug} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="event-desc" className="block text-xs font-medium text-slate-400 mb-1">
                Description
              </label>
              <textarea
                id="event-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Summary of the event, eligibility, and performance highlights..."
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-slate-600 transition-colors resize-y leading-relaxed"
              />
            </div>
          </div>

          {/* Card 2: Schedule & Dates */}
          <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">Date &amp; Schedule</h2>
              <div className="flex items-center gap-1.5 flex-wrap">
                {DATE_PRESETS.slice(0, 3).map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => applyDatePreset(p)}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label htmlFor="event-start" className="block text-xs font-medium text-slate-400 mb-1">
                  Start Time *
                </label>
                <input
                  id="event-start"
                  type="datetime-local"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-slate-600 [color-scheme:dark]"
                />
              </div>

              <div>
                <label htmlFor="event-end" className="block text-xs font-medium text-slate-400 mb-1">
                  End Time *
                </label>
                <input
                  id="event-end"
                  type="datetime-local"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-slate-600 [color-scheme:dark]"
                />
              </div>

              <div>
                <label htmlFor="event-deadline" className="block text-xs font-medium text-slate-400 mb-1">
                  Registration Closes *
                </label>
                <input
                  id="event-deadline"
                  type="datetime-local"
                  required
                  value={registrationDeadline}
                  onChange={(e) => setRegistrationDeadline(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-slate-600 [color-scheme:dark]"
                />
              </div>
            </div>
          </div>

          {/* Card 3: Venue */}
          <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl p-5 space-y-4">
            <h2 className="text-sm font-semibold text-white">Venue Coordinates</h2>

            <div className="space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {OFFICIAL_VENUES.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVenue(v)}
                    className={`text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                      venue === v
                        ? 'bg-slate-800 text-white font-medium border-slate-700'
                        : 'bg-slate-950 text-slate-400 hover:text-white border-slate-800/80'
                    }`}
                  >
                    {v.split(',')[0]}
                  </button>
                ))}
              </div>

              <div>
                <label htmlFor="event-venue-input" className="sr-only">
                  Venue Location String
                </label>
                <div className="relative">
                  <MapPin size={13} className="absolute left-3 top-2.5 text-slate-500" />
                  <input
                    id="event-venue-input"
                    type="text"
                    required
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="ICT Main Football Arena, Mumbai"
                    className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-slate-600"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Attendance & Fee */}
          <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl p-5 space-y-4">
            <h2 className="text-sm font-semibold text-white">Attendance &amp; Pricing</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="event-capacity" className="block text-xs font-medium text-slate-400 mb-1">
                  Capacity *
                </label>
                <input
                  id="event-capacity"
                  type="number"
                  min={1}
                  required
                  value={capacity}
                  onChange={(e) => setCapacity(Number.parseInt(e.target.value, 10) || 1)}
                  className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-slate-600"
                />
              </div>

              <div>
                <label htmlFor="event-fee" className="block text-xs font-medium text-slate-400 mb-1">
                  Registration Fee (INR ₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1.5 text-xs text-slate-500 font-mono">₹</span>
                  <input
                    id="event-fee"
                    type="number"
                    min={0}
                    step={10}
                    value={registrationFee}
                    onChange={(e) => setRegistrationFee(Number.parseFloat(e.target.value) || 0)}
                    className="w-full pl-7 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-slate-600"
                  />
                </div>
              </div>
            </div>

            {/* Team Mode */}
            <div className="pt-2 border-t border-slate-800/60">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-xs font-medium text-white">Team Competition</p>
                  <p className="text-[11px] text-slate-500">Require delegates to register in squads.</p>
                </div>
                <input
                  type="checkbox"
                  checked={isTeamEvent}
                  onChange={(e) => setIsTeamEvent(e.target.checked)}
                  aria-label="Enable team registration mode"
                  className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-indigo-600 cursor-pointer"
                />
              </div>

              {isTeamEvent && (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label htmlFor="event-min-team" className="block text-[11px] text-slate-400 mb-1">
                      Min Team Size
                    </label>
                    <input
                      id="event-min-team"
                      type="number"
                      min={1}
                      max={maxTeamSize}
                      value={minTeamSize}
                      onChange={(e) => setMinTeamSize(Number.parseInt(e.target.value, 10) || 1)}
                      className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-slate-600"
                    />
                  </div>
                  <div>
                    <label htmlFor="event-max-team" className="block text-[11px] text-slate-400 mb-1">
                      Max Team Size
                    </label>
                    <input
                      id="event-max-team"
                      type="number"
                      min={minTeamSize}
                      value={maxTeamSize}
                      onChange={(e) => setMaxTeamSize(Number.parseInt(e.target.value, 10) || minTeamSize)}
                      className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-slate-600"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Card 5: Rules & Eligibility */}
          <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">Rules &amp; Guidelines</h2>
              <div className="flex items-center gap-1.5">
                {GUIDELINES_PRESETS.map((p) => (
                  <button
                    key={p.title}
                    type="button"
                    onClick={() => applyGuidelinesPreset(p)}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors"
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="event-rules" className="block text-xs font-medium text-slate-400 mb-1">
                Official Rules
              </label>
              <textarea
                id="event-rules"
                rows={3}
                value={rules}
                onChange={(e) => setRules(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-slate-600 resize-y leading-relaxed"
              />
            </div>

            <div>
              <label htmlFor="event-eligibility" className="block text-xs font-medium text-slate-400 mb-1">
                Eligibility
              </label>
              <input
                id="event-eligibility"
                type="text"
                value={eligibility}
                onChange={(e) => setEligibility(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-slate-600"
              />
            </div>
          </div>
        </div>

        {/* Sidebar Settings (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Status */}
          <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl p-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Status
            </h3>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              aria-label="Select event publishing status"
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white font-medium focus:outline-none focus:border-slate-600"
            >
              <option value="PUBLISHED">Published (Live)</option>
              <option value="DRAFT">Draft (Hidden)</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
            <p className="text-[11px] text-slate-500">
              Published events accept live delegate registrations immediately.
            </p>
          </div>

          {/* Media & Color */}
          <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl p-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Media &amp; Theme
            </h3>

            <div>
              <label htmlFor="event-cover-image" className="block text-xs text-slate-400 mb-1">
                Cover Image URL
              </label>
              <input
                id="event-cover-image"
                type="text"
                value={coverImage}
                onChange={(e) => handleCoverImageChange(e.target.value)}
                placeholder="/images/... or Unsplash URL"
                className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-slate-600"
              />
            </div>

            <div>
              <label htmlFor="event-theme-color" className="block text-xs text-slate-400 mb-1">
                Accent Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="event-theme-color"
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-8 h-8 rounded-md bg-transparent cursor-pointer border-0"
                />
                <span className="font-mono text-xs text-slate-400 uppercase">{accentColor}</span>
              </div>
            </div>
          </div>

          {/* Card Preview */}
          <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span>Preview</span>
              <span className="font-mono text-[10px]">Public Listing</span>
            </div>

            <div className="rounded-lg overflow-hidden bg-slate-950 border border-slate-800 relative">
              <div className="h-32 w-full relative bg-slate-900 flex items-center justify-center overflow-hidden">
                {safeCoverImage ? (
                  <Image
                    src={safeCoverImage}
                    alt={title || 'Event Cover'}
                    fill
                    sizes="300px"
                    className="object-cover"
                  />
                ) : (
                  <div className="text-slate-600 font-mono text-xs">No Cover Image</div>
                )}
                {selectedCategory && (
                  <span
                    className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-semibold text-white shadow-xs"
                    style={{ backgroundColor: selectedCategory.color || '#6366f1' }}
                  >
                    {selectedCategory.name}
                  </span>
                )}
              </div>

              <div className="p-3 space-y-1.5">
                <p className="font-semibold text-white text-xs truncate">
                  {title || 'Untitled Event'}
                </p>
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
                  <span className="truncate max-w-[130px]">{venue.split(',')[0]}</span>
                  <span className="font-mono text-emerald-400 font-medium">
                    {registrationFee === 0 ? 'FREE' : `₹${registrationFee}`}
                  </span>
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
