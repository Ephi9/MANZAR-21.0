"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import {
  Calendar,
  Clock,
  MapPin,
  Search,
  Filter,
  Edit2,
  Check,
  X,
  ExternalLink,
  Plus,
  AlertCircle,
  Save,
} from 'lucide-react';

interface ScheduleEvent {
  id: string;
  slug: string;
  title: string;
  venue: string;
  startDate: string;
  endDate: string;
  status: string;
  categoryName: string;
  categoryColor: string;
  capacity: number;
  soldCount: number;
}

const ICT_VENUES = [
  'ICT Main Football Arena, Mumbai',
  'K.V. Auditorium',
  'Godrej Canteen, ICT Mumbai',
  'ICT Central Courtyard & Fine Arts Arena',
  'Chemical Engineering Quadrangle (Chem Quad)',
  'Open Amphitheatre',
  'Health Center & Old Quad, ICT Mumbai',
  'ICT Seminar Hall 1',
];

const TIME_SLOT_PRESETS = [
  { label: 'Morning (10:00 – 13:00)', start: '10:00', end: '13:00' },
  { label: 'Afternoon (14:00 – 17:00)', start: '14:00', end: '17:00' },
  { label: 'Evening (17:30 – 20:30)', start: '17:30', end: '20:30' },
  { label: 'Pronite (19:30 – 22:30)', start: '19:30', end: '22:30' },
];

export default function ScheduleClient({ initialEvents }: { initialEvents: ScheduleEvent[] }) {
  const [events, setEvents] = useState<ScheduleEvent[]>(initialEvents);
  const [search, setSearch] = useState('');
  const [selectedDay, setSelectedDay] = useState<string>('ALL');
  const [selectedVenue, setSelectedVenue] = useState<string>('ALL');
  const [editingEvent, setEditingEvent] = useState<ScheduleEvent | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [editVenue, setEditVenue] = useState('');
  const [editStartDate, setEditStartDate] = useState('');
  const [editEndDate, setEditEndDate] = useState('');
  const [editStatus, setEditStatus] = useState('PUBLISHED');

  const days = useMemo(() => {
    const set = new Set<string>();
    for (const event of events) {
      if (event.startDate) {
        set.add(event.startDate.split('T')[0]);
      }
    }
    return Array.from(set).sort((a: string, b: string) => a.localeCompare(b));
  }, [events]);

  const venues = useMemo(() => {
    const set = new Set<string>();
    for (const event of events) {
      if (event.venue) set.add(event.venue);
    }
    return Array.from(set).sort((a: string, b: string) => a.localeCompare(b));
  }, [events]);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.venue.toLowerCase().includes(search.toLowerCase()) ||
        event.categoryName.toLowerCase().includes(search.toLowerCase());

      const eventDate = event.startDate ? event.startDate.split('T')[0] : '';
      const matchesDay = selectedDay === 'ALL' || eventDate === selectedDay;
      const matchesVenue = selectedVenue === 'ALL' || event.venue === selectedVenue;

      return matchesSearch && matchesDay && matchesVenue;
    });
  }, [events, search, selectedDay, selectedVenue]);

  const handleStartEdit = (event: ScheduleEvent) => {
    setEditingEvent(event);
    setEditVenue(event.venue === 'TBA' ? '' : event.venue);
    const startStr = new Date(event.startDate).toISOString().slice(0, 16);
    const endStr = new Date(event.endDate).toISOString().slice(0, 16);
    setEditStartDate(startStr);
    setEditEndDate(endStr);
    setEditStatus(event.status);
    setErrorMessage('');
    setSaveSuccess(false);
  };

  const applySlotToEdit = (slot: typeof TIME_SLOT_PRESETS[0]) => {
    if (!editStartDate) return;
    const baseDate = editStartDate.split('T')[0];
    setEditStartDate(`${baseDate}T${slot.start}`);
    setEditEndDate(`${baseDate}T${slot.end}`);
  };

  const handleSaveEdit = async () => {
    if (!editingEvent) return;
    setIsSaving(true);
    setErrorMessage('');

    try {
      const payload: any = {
        venue: editVenue || 'ICT Main Football Arena, Mumbai',
        startDate: new Date(editStartDate).toISOString(),
        endDate: new Date(editEndDate).toISOString(),
        status: editStatus,
      };

      const res = await fetch(`/api/admin/events/${editingEvent.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error('Failed to update schedule');
      }

      setEvents((prev) =>
        prev.map((e) =>
          e.id === editingEvent.id
            ? {
                ...e,
                venue: payload.venue,
                startDate: payload.startDate,
                endDate: payload.endDate,
                status: payload.status,
              }
            : e
        )
      );

      setSaveSuccess(true);
      setTimeout(() => {
        setEditingEvent(null);
        setSaveSuccess(false);
      }, 500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error updating schedule');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-5 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-white">Timeline &amp; Schedule</h1>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60 font-medium">
              {events.length}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Stage slots and timings across ICT Mumbai festival locations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/schedule"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-medium border border-slate-700/60 transition-colors"
          >
            <span>Public Schedule</span>
            <ExternalLink size={12} className="text-slate-500" />
          </Link>
          <Link
            href="/admin/events/new"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-colors shadow-xs"
          >
            <Plus size={13} />
            <span>New Event</span>
          </Link>
        </div>
      </div>

      {/* Filter and Date Tabs */}
      <div className="space-y-3">
        {/* Day Pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs custom-scrollbar">
          <button
            onClick={() => setSelectedDay('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 shrink-0 ${
              selectedDay === 'ALL'
                ? 'bg-slate-800 text-white font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <span>All Dates</span>
            <span className="text-[10px] text-slate-500 font-mono">{events.length}</span>
          </button>
          {days.map((day) => {
            const dateObj = new Date(day + 'T00:00:00');
            const dayFormatted = isNaN(dateObj.getTime())
              ? day
              : format(dateObj, 'dd MMM yyyy');
            const count = events.filter((e) => e.startDate?.startsWith(day)).length;

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 shrink-0 ${
                  selectedDay === day
                    ? 'bg-slate-800 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <span>{dayFormatted}</span>
                <span className="text-[10px] text-slate-500 font-mono">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Search & Venue Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search schedule by title, venue, or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-[#0C0F17] border border-slate-800 rounded-lg text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-600"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedVenue}
              onChange={(e) => setSelectedVenue(e.target.value)}
              aria-label="Filter schedule by venue"
              className="px-2.5 py-1.5 bg-[#0C0F17] border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-slate-600"
            >
              <option value="ALL">All Venues</option>
              {venues.map((v) => (
                <option key={v} value={v}>
                  {v.split(',')[0]}
                </option>
              ))}
            </select>

            {(search || selectedDay !== 'ALL' || selectedVenue !== 'ALL') && (
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedDay('ALL');
                  setSelectedVenue('ALL');
                }}
                className="px-2 py-1.5 text-xs text-slate-400 hover:text-white transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Schedule Items List */}
      <div className="space-y-2">
        {filteredEvents.length === 0 ? (
          <div className="p-10 text-center bg-[#0C0F17] border border-slate-800/80 rounded-xl">
            <Clock className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <p className="text-slate-400 text-xs">No scheduled events match your filter.</p>
          </div>
        ) : (
          filteredEvents.map((event) => {
            const startDate = new Date(event.startDate);
            const endDate = new Date(event.endDate);
            const isValidStart = !isNaN(startDate.getTime());
            const isValidEnd = !isNaN(endDate.getTime());

            const dateStr = isValidStart ? format(startDate, 'dd MMM yyyy') : 'TBA';
            const timeStr = isValidStart
              ? `${format(startDate, 'hh:mm a')} – ${
                  isValidEnd ? format(endDate, 'hh:mm a') : 'TBA'
                }`
              : 'TBA';

            return (
              <div
                key={event.id}
                className="bg-[#0C0F17] border border-slate-800/80 rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-700/80 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-20 shrink-0 font-mono text-[11px] text-slate-400 pt-0.5">
                    <p className="text-white font-medium">{dateStr}</p>
                    <p className="text-slate-500 text-[10px]">{timeStr.split('–')[0].trim()}</p>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-white text-xs sm:text-sm truncate">
                        {event.title}
                      </h3>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700/50">
                        {event.categoryName}
                      </span>
                      <span
                        className={`text-[9px] font-mono uppercase px-1.5 py-0.2 rounded border ${
                          event.status === 'PUBLISHED'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        }`}
                      >
                        {event.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1 flex-wrap">
                      <div className="flex items-center gap-1 text-slate-400">
                        <MapPin size={11} className="text-slate-500" />
                        <span>{event.venue.split(',')[0]}</span>
                      </div>
                      <span className="text-slate-600">•</span>
                      <div className="font-mono text-slate-400">
                        {event.soldCount} / {event.capacity} registered
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/60">
                  <button
                    onClick={() => handleStartEdit(event)}
                    className="px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-md transition-colors"
                  >
                    Reschedule
                  </button>
                  <Link
                    href={`/events/${event.slug}`}
                    target="_blank"
                    className="p-1 text-slate-500 hover:text-slate-300 rounded-md transition-colors"
                    title="View live page"
                  >
                    <ExternalLink size={13} />
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Quick Reschedule Modal */}
      {editingEvent && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
        >
          <div className="bg-[#0C0F17] border border-slate-800 rounded-xl max-w-md w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Reschedule Event
                </h3>
                <p className="text-[11px] text-slate-400 truncate max-w-[280px]">{editingEvent.title}</p>
              </div>
              <button
                onClick={() => setEditingEvent(null)}
                className="text-slate-500 hover:text-slate-300 p-1 rounded-md"
              >
                <X size={16} />
              </button>
            </div>

            {errorMessage && (
              <div className="p-2.5 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-400 text-xs flex items-center gap-1.5">
                <AlertCircle size={13} />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Venue</label>
                <div className="flex flex-wrap gap-1 mb-1.5">
                  {ICT_VENUES.slice(0, 4).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setEditVenue(v)}
                      className={`px-2 py-0.5 rounded text-[10px] border transition-colors ${
                        editVenue === v
                          ? 'bg-slate-800 text-white border-slate-700'
                          : 'bg-slate-950 text-slate-400 hover:text-white border-slate-800'
                      }`}
                    >
                      {v.split(',')[0]}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={editVenue}
                  onChange={(e) => setEditVenue(e.target.value)}
                  placeholder="Venue name"
                  className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-slate-600"
                />
              </div>

              <div>
                <span className="block text-slate-400 mb-1">Time Slot Presets</span>
                <div className="grid grid-cols-2 gap-1">
                  {TIME_SLOT_PRESETS.map((slot) => (
                    <button
                      key={slot.label}
                      type="button"
                      onClick={() => applySlotToEdit(slot)}
                      className="px-2 py-1 rounded bg-slate-950 hover:bg-slate-900 border border-slate-800 text-[10px] text-slate-300 text-left truncate"
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 mb-1">Start Time</label>
                  <input
                    type="datetime-local"
                    value={editStartDate}
                    onChange={(e) => setEditStartDate(e.target.value)}
                    className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-slate-600 [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">End Time</label>
                  <input
                    type="datetime-local"
                    value={editEndDate}
                    onChange={(e) => setEditEndDate(e.target.value)}
                    className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-slate-600 [color-scheme:dark]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Status</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-slate-600"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingEvent(null)}
                className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                disabled={isSaving}
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-colors disabled:opacity-50"
              >
                {saveSuccess ? 'Saved' : isSaving ? 'Saving...' : 'Update Schedule'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
