'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAction } from 'next-safe-action/hooks';
import { createEventAction } from '@/features/admin/actions';
import { ArrowLeft, PlusCircle, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

interface NewEventFormProps {
  categories: any[];
}

export function NewEventForm({ categories }: NewEventFormProps) {
  const router = useRouter();

  // Form State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('PUBLISHED');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [venue, setVenue] = useState('ICT Mumbai Campus');

  // Dates
  const now = new Date();
  const nextMonth = new Date();
  nextMonth.setDate(now.getDate() + 30);

  const [startDate, setStartDate] = useState(now.toISOString().slice(0, 16));
  const [endDate, setEndDate] = useState(nextMonth.toISOString().slice(0, 16));
  const [registrationDeadline, setRegistrationDeadline] = useState(nextMonth.toISOString().slice(0, 16));

  const [capacity, setCapacity] = useState(100);
  const [registrationFee, setRegistrationFee] = useState(0);

  const [isTeamEvent, setIsTeamEvent] = useState(false);
  const [minTeamSize, setMinTeamSize] = useState(1);
  const [maxTeamSize, setMaxTeamSize] = useState(1);

  const [coverImage, setCoverImage] = useState('');
  const [safeCoverImage, setSafeCoverImage] = useState<string | null>(null);

  const handleCoverImageChange = (val: string) => {
    setCoverImage(val);
    const trimmed = val.trim();
    if (trimmed.startsWith('https://') || trimmed.startsWith('http://') || (trimmed.startsWith('/') && !trimmed.startsWith('//'))) {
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
  const [rules, setRules] = useState('');
  const [eligibility, setEligibility] = useState('Open to all college students with valid College ID');
  const [accentColor, setAccentColor] = useState('#6366f1');

  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slug || slug === title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')) {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage(null);

    const payload = {
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description,
      status,
      categoryId: categoryId || null,
      venue,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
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

    executeCreate(payload);
  };

  const selectedCategory = categories.find((c) => c.id === categoryId);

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
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Create New Event</h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Configure event schedule, pricing, capacity, and theme.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={isCreating}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{isCreating ? 'Creating...' : 'Create Event'}</span>
        </button>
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
              <label htmlFor="new-event-title" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Event Title *
              </label>
              <input
                id="new-event-title"
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Battle of the Bands"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="new-event-slug" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Slug (URL Path) *
                </label>
                <input
                  id="new-event-slug"
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. battle-of-the-bands"
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="new-event-category" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Category *
                </label>
                <select
                  id="new-event-category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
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
              <label htmlFor="new-event-description" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Description
              </label>
              <textarea
                id="new-event-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Detailed event summary..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="new-event-status" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Status
                </label>
                <select
                  id="new-event-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="DRAFT">DRAFT</option>
                  <option value="PUBLISHED">PUBLISHED</option>
                </select>
              </div>

              <div>
                <label htmlFor="new-event-venue" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Venue / Location
                </label>
                <input
                  id="new-event-venue"
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g. ICT Amphitheatre, Godrej Canteen"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Date & Time */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-bold text-white">Schedule & Deadlines</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="new-event-start-date" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Start Date & Time *
                </label>
                <input
                  id="new-event-start-date"
                  type="datetime-local"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="new-event-end-date" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  End Date & Time *
                </label>
                <input
                  id="new-event-end-date"
                  type="datetime-local"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="new-event-reg-deadline" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Registration Deadline
                </label>
                <input
                  id="new-event-reg-deadline"
                  type="datetime-local"
                  value={registrationDeadline}
                  onChange={(e) => setRegistrationDeadline(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Capacity, Pricing & Team Rules */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-bold text-white">Registration, Pricing & Teams</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="new-event-capacity" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Max Capacity (Seats / Slots) *
                </label>
                <input
                  id="new-event-capacity"
                  type="number"
                  value={capacity}
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  min={1}
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="new-event-fee" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Registration Fee (₹)
                </label>
                <input
                  id="new-event-fee"
                  type="number"
                  value={registrationFee}
                  onChange={(e) => setRegistrationFee(Number(e.target.value))}
                  min={0}
                  step="0.01"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/80">
              <label className="flex items-center gap-3 cursor-pointer py-2">
                <input
                  type="checkbox"
                  checked={isTeamEvent}
                  onChange={(e) => setIsTeamEvent(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 bg-slate-950"
                />
                <span className="text-sm font-semibold text-white">
                  This is a Team Event (Group Registration)
                </span>
              </label>

              {isTeamEvent && (
                <div className="grid grid-cols-2 gap-4 mt-3 pl-7">
                  <div>
                    <label htmlFor="new-event-min-team" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Min Team Size
                    </label>
                    <input
                      id="new-event-min-team"
                      type="number"
                      value={minTeamSize}
                      onChange={(e) => setMinTeamSize(Number(e.target.value))}
                      min={1}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="new-event-max-team" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Max Team Size
                    </label>
                    <input
                      id="new-event-max-team"
                      type="number"
                      value={maxTeamSize}
                      onChange={(e) => setMaxTeamSize(Number(e.target.value))}
                      min={1}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Section 4: Rules & Eligibility */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-bold text-white">Guidelines & Eligibility</h3>

            <div>
              <label htmlFor="new-event-eligibility" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Eligibility Criteria
              </label>
              <input
                id="new-event-eligibility"
                type="text"
                value={eligibility}
                onChange={(e) => setEligibility(e.target.value)}
                placeholder="e.g. Open to all college students with valid College ID"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="new-event-rules" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Event Rules (Multi-line)
              </label>
              <textarea
                id="new-event-rules"
                value={rules}
                onChange={(e) => setRules(e.target.value)}
                rows={5}
                placeholder="1. Max performance time: 15 mins.&#10;2. College ID mandatory.&#10;3. Bring your own equipment."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 leading-relaxed font-mono"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Media, Theme & Live Preview */}
        <div className="lg:col-span-4 space-y-6">
          {/* Visual Theme Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-bold text-white">Cover Media & Theme</h3>

            <div>
              <label htmlFor="new-event-cover-image" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Cover Image URL / Poster
              </label>
              <input
                id="new-event-cover-image"
                type="text"
                value={coverImage}
                onChange={(e) => handleCoverImageChange(e.target.value)}
                placeholder="/images/joy-of-giving.jpg or https://..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="new-event-accent-color" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Theme Accent Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  id="new-event-accent-color"
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-12 h-10 rounded-lg bg-slate-950 border border-slate-700 cursor-pointer p-0.5"
                />
                <input
                  aria-label="Theme Accent Color Hex"
                  type="text"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-white font-mono text-sm uppercase"
                />
              </div>
            </div>
          </div>

          {/* Live Preview Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Live Card Preview
            </h3>

            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xl">
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                {safeCoverImage ? (
                  <Image
                    src={safeCoverImage}
                    alt={title || 'Event cover preview'}
                    fill
                    unoptimized
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center font-bold text-slate-600 text-lg uppercase"
                    style={{ background: `linear-gradient(135deg, ${accentColor}20, transparent)` }}
                  >
                    No Cover Image
                  </div>
                )}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-md"
                    style={{ backgroundColor: accentColor }}
                  >
                    {selectedCategory?.name || 'Category'}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/60 text-slate-300 backdrop-blur-sm border border-white/10">
                    {status}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-2">
                <h4 className="font-bold text-white text-base line-clamp-1">{title || 'Untitled Event'}</h4>
                <p className="text-xs text-slate-400 line-clamp-2">{description || 'No description provided.'}</p>
                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                  <span className="text-slate-400">
                    {venue || 'ICT Mumbai'}
                  </span>
                  <span className="font-bold text-amber-400">
                    {registrationFee > 0 ? `₹${registrationFee}` : 'FREE'}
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
