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
  ChevronRight,
  Sparkles,
  AlertCircle,
  Save,
  Users,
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
  { label: 'Morning Slot (10 AM - 1 PM)', start: '10:00', end: '13:00' },
  { label: 'Afternoon Slot (2 PM - 5 PM)', start: '14:00', end: '17:00' },
  { label: 'Evening Stage (5:30 PM - 8:30 PM)', start: '17:30', end: '20:30' },
  { label: 'Pronite Arena (7:30 PM - 10:30 PM)', start: '19:30', end: '22:30' },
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

  // Form state for editing
  const [editVenue, setEditVenue] = useState('');
  const [editStartDate, setEditStartDate] = useState('');
  const [editEndDate, setEditEndDate] = useState('');
  const [editStatus, setEditStatus] = useState('PUBLISHED');

  // Extract unique dates
  const days = useMemo(() => {
    const set = new Set<string>();
    for (const event of events) {
      if (event.startDate) {
        set.add(event.startDate.split('T')[0]);
      }
    }
    return Array.from(set).sort((a: string, b: string) => a.localeCompare(b));
  }, [events]);

  // Extract unique venues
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
        throw new Error('Failed to update event schedule');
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
      }, 600);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error updating schedule');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800/80 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Timeline & Schedule</h1>
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              MANZAR 21.0
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Synchronized stage timelines, ICT Mumbai venue slots, and live session coordinates.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/schedule"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
          >
            <span>Public Schedule</span>
            <ExternalLink size={13} className="text-slate-400" />
          </Link>
          <Link
            href="/admin/events/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/30"
          >
            <Calendar size={14} />
            <span>Schedule New</span>
          </Link>
        </div>
      </div>

      {/* Filters Bar: Search, Day Filter Tabs, Venue Filter */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search schedule by event title, venue, or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Venue Selector */}
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-slate-500 shrink-0" />
            <select
              value={selectedVenue}
              onChange={(e) => setSelectedVenue(e.target.value)}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500"
            >
              <option value="ALL">All ICT Venues</option>
              {venues.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Day Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 custom-scrollbar text-xs">
          <button
            onClick={() => setSelectedDay('ALL')}
            className={`px-3.5 py-1.5 rounded-xl font-medium shrink-0 transition-all ${
              selectedDay === 'ALL'
                ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
            }`}
          >
            All Milestones ({events.length})
          </button>
          {days.map((day) => {
            const dateObj = new Date(day + 'T00:00:00');
            const dayFormatted = isNaN(dateObj.getTime())
              ? day
              : format(dateObj, 'EEE, dd MMM yyyy');
            const count = events.filter((e) => e.startDate?.startsWith(day)).length;

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-3 py-1.5 rounded-xl font-medium shrink-0 transition-all flex items-center gap-1.5 ${
                  selectedDay === day
                    ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                <span>{dayFormatted}</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/40 text-slate-300">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Events Timeline Listing */}
      <div className="space-y-3">
        {filteredEvents.length === 0 ? (
          <div className="p-12 text-center bg-slate-900/30 border border-slate-800 rounded-2xl">
            <Clock className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 font-medium text-sm">No scheduled events match your filter.</p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedDay('ALL');
                setSelectedVenue('ALL');
              }}
              className="mt-3 text-xs text-indigo-400 hover:underline"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          filteredEvents.map((event) => {
            const startDate = new Date(event.startDate);
            const endDate = new Date(event.endDate);
            const isValidStart = !isNaN(startDate.getTime());
            const isValidEnd = !isNaN(endDate.getTime());

            const dateStr = isValidStart ? format(startDate, 'EEE, dd MMM yyyy') : 'Date TBA';
            const timeStr = isValidStart
              ? `${format(startDate, 'hh:mm a')} – ${
                  isValidEnd ? format(endDate, 'hh:mm a') : 'TBA'
                }`
              : 'Time TBA';

            const catColor = event.categoryColor || '#6366f1';

            return (
              <div
                key={event.id}
                className="bg-slate-900/70 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all duration-200 group shadow-sm hover:shadow-md"
              >
                {/* Left: Event Identity & Meta */}
                <div className="flex items-start gap-4 min-w-0">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white shadow-md shrink-0 border"
                    style={{
                      backgroundColor: `${catColor}20`,
                      borderColor: `${catColor}40`,
                      color: catColor,
                    }}
                  >
                    <Calendar size={20} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-extrabold text-white text-base tracking-tight truncate group-hover:text-indigo-300 transition-colors">
                        {event.title}
                      </h3>
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-md uppercase"
                        style={{
                          backgroundColor: `${catColor}20`,
                          color: catColor,
                        }}
                      >
                        {event.categoryName}
                      </span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase border ${
                          event.status === 'PUBLISHED'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : event.status === 'COMPLETED'
                            ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        }`}
                      >
                        {event.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-400 mt-2 flex-wrap">
                      <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                        <Calendar size={13} className="text-indigo-400" />
                        <span>{dateStr}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={13} className="text-indigo-400" />
                        <span>{timeStr}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-rose-400" />
                        <span className="text-slate-300 font-medium">{event.venue}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users size={13} className="text-cyan-400" />
                        <span>
                          {event.soldCount} / {event.capacity} registered
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 shrink-0 w-full md:w-auto justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-800/80">
                  <button
                    onClick={() => handleStartEdit(event)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700/60 transition-colors shadow-xs"
                  >
                    <Edit2 size={13} />
                    <span>Quick Reschedule</span>
                  </button>
                  <Link
                    href={`/events/${event.slug}`}
                    target="_blank"
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors border border-transparent hover:border-slate-700"
                    title="View Public Page"
                  >
                    <ExternalLink size={15} />
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Quick Edit Schedule Modal */}
      {editingEvent && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div className="bg-[#0C101A] border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white font-heading">
                  Quick Reschedule Event
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{editingEvent.title}</p>
              </div>
              <button
                onClick={() => setEditingEvent(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs flex items-center gap-2">
                <AlertCircle size={15} />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="space-y-4 text-xs">
              {/* Venue Selector */}
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Venue (ICT Mumbai)
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {ICT_VENUES.slice(0, 4).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setEditVenue(v)}
                      className={`px-2 py-1 rounded-md text-[10px] border transition-colors ${
                        editVenue === v
                          ? 'bg-indigo-600/30 border-indigo-500 text-white font-semibold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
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
                  placeholder="e.g. ICT Main Football Arena, Mumbai"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              {/* Time Slot Presets */}
              <div>
                <span className="block text-slate-300 font-semibold mb-1">
                  Time Slot Quick Presets
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {TIME_SLOT_PRESETS.map((slot) => (
                    <button
                      key={slot.label}
                      type="button"
                      onClick={() => applySlotToEdit(slot)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-500/10 border border-slate-800 hover:border-indigo-500/40 text-[11px] text-slate-300 text-left truncate"
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Start Date &amp; Time</label>
                  <input
                    type="datetime-local"
                    value={editStartDate}
                    onChange={(e) => setEditStartDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">End Date &amp; Time</label>
                  <input
                    type="datetime-local"
                    value={editEndDate}
                    onChange={(e) => setEditEndDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors [color-scheme:dark]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Status</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors [color-scheme:dark]"
                >
                  <option value="DRAFT">DRAFT (Hidden from Public)</option>
                  <option value="PUBLISHED">PUBLISHED (Live on Schedule)</option>
                  <option value="COMPLETED">COMPLETED (Concluded)</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingEvent(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50"
              >
                {saveSuccess ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span>Updated!</span>
                  </>
                ) : (
                  <>
                    <Save size={14} />
                    <span>{isSaving ? 'Updating...' : 'Save Schedule'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

