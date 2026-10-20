'use client';

import React, { useState } from 'react';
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
} from 'lucide-react';

export interface EventFormProps {
  mode: 'create' | 'edit';
  event?: any;
  categories: any[];
}

export function EventForm({ mode, event = {}, categories }: EventFormProps) {
  const router = useRouter();
  const isEdit = mode === 'edit';

  // Form State
  const [title, setTitle] = useState(event.title || '');
  const [slug, setSlug] = useState(event.slug || '');
  const [description, setDescription] = useState(event.description || '');
  const [status, setStatus] = useState(event.status || 'PUBLISHED');
  const [categoryId, setCategoryId] = useState(event.categoryId || (categories[0]?.id || ''));
  const [venue, setVenue] = useState(event.venue || (isEdit ? '' : 'ICT Mumbai Campus'));

  // Format dates for datetime-local inputs
  const formatDateForInput = (d: any, defaultOffsetDays = 0) => {
    if (d) {
      try {
        const date = new Date(d);
        return date.toISOString().slice(0, 16);
      } catch {
        return '';
      }
    }
    const target = new Date();
    if (defaultOffsetDays > 0) {
      target.setDate(target.getDate() + defaultOffsetDays);
    }
    return target.toISOString().slice(0, 16);
  };

  const [startDate, setStartDate] = useState(
    isEdit ? formatDateForInput(event.startDate) : formatDateForInput(null, 0)
  );
  const [endDate, setEndDate] = useState(
    isEdit ? formatDateForInput(event.endDate) : formatDateForInput(null, 30)
  );
  const [registrationDeadline, setRegistrationDeadline] = useState(
    isEdit ? formatDateForInput(event.registrationDeadline) : formatDateForInput(null, 30)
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

  const [rules, setRules] = useState(event.rules || '');
  const [eligibility, setEligibility] = useState(
    event.eligibility || 'Open to all college students with valid College ID'
  );
  const [accentColor, setAccentColor] = useState(event.theme?.accentColor || '#6366f1');

  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEdit && (!slug || slug === title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''))) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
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
        setTimeout(() => setToastMessage(null), 4000);
      } else {
        setToastMessage({ type: 'error', text: 'Failed to update event.' });
      }
    },
    onError: (err) => {
      setToastMessage({ type: 'error', text: err.error?.serverError || 'Failed to update event' });
    },
  });

  const { execute: executeDelete, isExecuting: isDeleting } = useAction(deleteEventAction, {
    onSuccess: () => {
      router.push('/admin/events');
    },
    onError: () => {
      setToastMessage({ type: 'error', text: 'Failed to delete event.' });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage(null);

    const eventData = {
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description,
      status,
      categoryId: categoryId || null,
      venue,
      startDate: startDate ? new Date(startDate) : new Date(),
      endDate: endDate ? new Date(endDate) : new Date(),
      registrationDeadline: registrationDeadline ? new Date(registrationDeadline) : null,
      capacity: Number(capacity),
      registrationFee: Number(registrationFee),
      isTeamEvent: Boolean(isTeamEvent),
      minTeamSize: Number(minTeamSize),
      maxTeamSize: Number(maxTeamSize),
      coverImage: coverImage.trim() || null,
      rules: rules.trim() || null,
      eligibility: eligibility.trim() || null,
      theme: {
        accentColor,
        coverImage: coverImage.trim() || null,
      },
    };

    if (isEdit) {
      executeUpdate({
        id: event.id,
        data: eventData,
      });
    } else {
      executeCreate(eventData);
    }
  };

  const handleDelete = () => {
    if (confirm(`Are you sure you want to permanently delete "${title}"?`)) {
      executeDelete({ id: event.id });
    }
  };

  const selectedCategory = categories.find((c) => c.id === categoryId);
  const isSubmitting = isCreating || isSaving;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Toast banner */}
      {toastMessage && (
        <div
          className={`flex items-center gap-3 p-4 rounded-xl border text-sm font-medium ${
            toastMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-red-500/10 border-red-500/30 text-red-300'
          }`}
        >
          {toastMessage.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          )}
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Top Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/events"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              {isEdit ? `Edit: ${title || 'Event'}` : 'Create New Event'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              {isEdit ? (
                <>
                  ID: <span className="font-mono text-slate-500">{event.id}</span>
                </>
              ) : (
                'Configure event schedule, pricing, capacity, and theme.'
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {isEdit && (
            <>
              <Link
                href={`/events/${slug}`}
                target="_blank"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 text-sm font-medium transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>View Live</span>
              </Link>

              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="p-2.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 text-sm font-medium transition-colors"
                title="Delete Event"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
          >
            {isEdit ? <Save className="w-4 h-4" /> : <PlusCircle className="w-4 h-4" />}
            <span>
              {isSubmitting
                ? isEdit
                  ? 'Saving...'
                  : 'Creating...'
                : isEdit
                ? 'Save Changes'
                : 'Create Event'}
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Core Event Information */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section 1: Basic Information */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              General Details
            </h3>

            <div>
              <label htmlFor="event-form-title" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Event Title *
              </label>
              <input
                id="event-form-title"
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Pronite: Star Night Extravaganza"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="event-form-slug" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  URL Slug *
                </label>
                <div className="flex rounded-xl bg-slate-950 border border-slate-800 focus-within:border-indigo-500 transition-colors overflow-hidden">
                  <span className="px-3 py-2.5 text-xs text-slate-500 bg-slate-900 border-r border-slate-800 select-none">
                    /events/
                  </span>
                  <input
                    id="event-form-slug"
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}
                    placeholder="pronite-star-night"
                    className="w-full px-3 py-2.5 bg-transparent text-white text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="event-form-category" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Category *
                </label>
                <select
                  id="event-form-category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="event-form-description" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Description
              </label>
              <textarea
                id="event-form-description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Give a rich description of the event, itinerary, and highlights..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors resize-y"
              />
            </div>
          </div>

          {/* Section 2: Venue and Schedule */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-bold text-white">Date & Venue</h3>

            <div>
              <label htmlFor="event-form-venue" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Venue Location *
              </label>
              <input
                id="event-form-venue"
                type="text"
                required
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g. KV Auditorium / Main Football Ground"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="event-form-start-date" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Start Date & Time *
                </label>
                <input
                  id="event-form-start-date"
                  type="datetime-local"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors [color-scheme:dark]"
                />
              </div>

              <div>
                <label htmlFor="event-form-end-date" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  End Date & Time *
                </label>
                <input
                  id="event-form-end-date"
                  type="datetime-local"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors [color-scheme:dark]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="event-form-reg-deadline" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Registration Deadline (Optional)
              </label>
              <input
                id="event-form-reg-deadline"
                type="datetime-local"
                value={registrationDeadline}
                onChange={(e) => setRegistrationDeadline(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors [color-scheme:dark]"
              />
            </div>
          </div>

          {/* Section 3: Registration Rules & Team Configurations */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-bold text-white">Capacity & Participation Structure</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="event-form-capacity" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Total Capacity (Seats / Tickets) *
                </label>
                <input
                  id="event-form-capacity"
                  type="number"
                  min="1"
                  required
                  value={capacity}
                  onChange={(e) => setCapacity(Number.parseInt(e.target.value, 10) || 0)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="event-form-fee" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Registration Fee (INR ₹)
                </label>
                <input
                  id="event-form-fee"
                  type="number"
                  min="0"
                  step="0.01"
                  value={registrationFee}
                  onChange={(e) => setRegistrationFee(Number.parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
                />
                <span className="text-[11px] text-slate-500 mt-1 block">Set to 0 for free admission.</span>
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isTeamEvent}
                  onChange={(e) => setIsTeamEvent(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-900"
                />
                <span className="text-sm font-semibold text-white">This is a Team Event / Group Competition</span>
              </label>
            </div>

            {isTeamEvent && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800/80 animate-in fade-in">
                <div>
                  <label htmlFor="event-form-min-team" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Min Team Size
                  </label>
                  <input
                    id="event-form-min-team"
                    type="number"
                    min="1"
                    value={minTeamSize}
                    onChange={(e) => setMinTeamSize(Number.parseInt(e.target.value, 10) || 1)}
                    className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="event-form-max-team" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Max Team Size
                  </label>
                  <input
                    id="event-form-max-team"
                    type="number"
                    min={minTeamSize}
                    value={maxTeamSize}
                    onChange={(e) => setMaxTeamSize(Number.parseInt(e.target.value, 10) || minTeamSize)}
                    className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Section 4: Rules & Eligibility */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-bold text-white">Guidelines & Rules</h3>

            <div>
              <label htmlFor="event-form-rules" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Official Rules & Code of Conduct
              </label>
              <textarea
                id="event-form-rules"
                rows={3}
                value={rules}
                onChange={(e) => setRules(e.target.value)}
                placeholder="Specify criteria, scoring rubrics, equipment restrictions..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors resize-y"
              />
            </div>

            <div>
              <label htmlFor="event-form-eligibility" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Eligibility Requirements
              </label>
              <input
                id="event-form-eligibility"
                type="text"
                value={eligibility}
                onChange={(e) => setEligibility(e.target.value)}
                placeholder="e.g. Open to registered college undergraduates"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Status, Visuals & Live Preview Card */}
        <div className="lg:col-span-4 space-y-6">
          {/* Publication Status Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Publishing Status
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
                <option value="DRAFT">Draft (Hidden from Public)</option>
                <option value="PUBLISHED">Published (Accepting Registrations)</option>
                <option value="COMPLETED">Completed / Concluded</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Media & Aesthetic Theme */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Branding & Media
            </h3>

            <div>
              <label htmlFor="event-form-cover-image" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Cover Image URL
              </label>
              <input
                id="event-form-cover-image"
                type="url"
                value={coverImage}
                onChange={(e) => handleCoverImageChange(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">Direct Unsplash or public web URL.</span>
            </div>

            <div>
              <label htmlFor="event-form-accent-color" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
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

          {/* Visual Live Card Preview */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Live Listing Card Preview
            </h3>

            <div className="rounded-xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl relative">
              <div
                className="h-36 w-full relative bg-slate-800 flex items-center justify-center overflow-hidden"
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
                {selectedCategory && (
                  <span
                    className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-white shadow-md"
                    style={{ backgroundColor: selectedCategory.color || '#6366f1' }}
                  >
                    {selectedCategory.name}
                  </span>
                )}
              </div>

              <div className="p-4 space-y-2">
                <h4 className="font-bold text-white text-base truncate">
                  {title || 'Untitled Event'}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {description || 'No description provided yet...'}
                </p>
                <div className="pt-2 border-t border-slate-800/80 flex justify-between items-center text-xs">
                  <span className="text-slate-400">{venue || 'ICT Campus'}</span>
                  <span className="font-semibold text-emerald-400">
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
