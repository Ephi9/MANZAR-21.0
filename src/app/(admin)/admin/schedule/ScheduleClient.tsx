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

export default function ScheduleClient({ initialEvents }: { initialEvents: ScheduleEvent[] }) {
  const [events, setEvents] = useState<ScheduleEvent[]>(initialEvents);
  const [search, setSearch] = useState('');
  const [selectedDay, setSelectedDay] = useState<string>('ALL');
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

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.venue.toLowerCase().includes(search.toLowerCase()) ||
        event.categoryName.toLowerCase().includes(search.toLowerCase());

      const eventDate = event.startDate.split('T')[0];
      const matchesDay = selectedDay === 'ALL' || eventDate === selectedDay;

      return matchesSearch && matchesDay;
    });
  }, [events, search, selectedDay]);

  const handleStartEdit = (event: ScheduleEvent) => {
    setEditingEvent(event);
    setEditVenue(event.venue === 'TBA' ? '' : event.venue);
    // Format for datetime-local input: YYYY-MM-DDTHH:mm
    const startStr = new Date(event.startDate).toISOString().slice(0, 16);
    const endStr = new Date(event.endDate).toISOString().slice(0, 16);
    setEditStartDate(startStr);
    setEditEndDate(endStr);
    setEditStatus(event.status);
    setErrorMessage('');
    setSaveSuccess(false);
  };

  const handleSaveEdit = async () => {
    if (!editingEvent) return;
    setIsSaving(true);
    setErrorMessage('');

    try {
      const payload: any = {
        venue: editVenue || 'TBA',
        startDate: new Date(editStartDate).toISOString(),
        endDate: new Date(editEndDate).toISOString(),
        status: editStatus,
      };

      const res = await fetch(`/api/admin/schedule/${editingEvent.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to update schedule');
      }

      const updated = await res.json();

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
      }, 700);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error updating schedule');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight font-heading">
            Festival Timeline &amp; Schedule
          </h1>
          <p className="text-slate-400 text-sm">
            Control live venue assignments, date slots, and chronological event sequence.
          </p>
        </div>

        <Link
          href="/admin/events/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-xs rounded-xl shadow-md shadow-indigo-600/25 transition-all"
        >
          <span>Schedule New Event</span>
          <ChevronRight size={14} />
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="bg-[#0C101A] border border-slate-800/80 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-lg shadow-black/20">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by event, venue, or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-900/80 border border-slate-800 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Day Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => setSelectedDay('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
              selectedDay === 'ALL'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            All Days ({events.length})
          </button>
          {days.map((day, idx) => {
            const count = events.filter((e) => e.startDate.startsWith(day)).length;
            const formattedDay = format(new Date(day), 'MMM dd');
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                  selectedDay === day
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                Day {idx + 1} ({formattedDay})
              </button>
            );
          })}
        </div>
      </div>

      {/* Timeline Event Cards */}
      <div className="space-y-3">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/40 border border-slate-800/60 rounded-2xl">
            <Calendar className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h3 className="text-slate-300 font-semibold text-base">No scheduled events match your criteria</h3>
            <p className="text-slate-500 text-xs mt-1">Try clearing your search query or day filter.</p>
          </div>
        ) : (
          filteredEvents.map((event) => {
            const startDate = new Date(event.startDate);
            const endDate = new Date(event.endDate);
            const dateStr = format(startDate, 'EEEE, MMM dd, yyyy');
            const timeStr = `${format(startDate, 'hh:mm a')} – ${format(endDate, 'hh:mm a')}`;

            return (
              <div
                key={event.id}
                className="bg-[#0C101A] border border-slate-800/80 hover:border-slate-700/80 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all duration-200 group"
              >
                {/* Left: Timing & Title */}
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  {/* Time Badge */}
                  <div className="w-28 shrink-0 bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 text-center">
                    <span className="text-[10px] font-mono text-indigo-400 font-semibold block uppercase">
                      {format(startDate, 'MMM dd')}
                    </span>
                    <span className="text-xs font-bold text-slate-200 block mt-0.5">
                      {format(startDate, 'hh:mm a')}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {event.title}
                      </h3>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60">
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
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-semibold border border-slate-700/60 transition-colors"
                  >
                    <Edit2 size={13} />
                    <span>Quick Edit</span>
                  </button>
                  <Link
                    href={`/events/${event.slug}`}
                    target="_blank"
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    title="View Public Page"
                  >
                    <ExternalLink size={16} />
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
                  Edit Event Schedule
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
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Venue / Auditorium</label>
                <input
                  type="text"
                  value={editVenue}
                  onChange={(e) => setEditVenue(e.target.value)}
                  placeholder="e.g. Main Auditorium, Chemical Quadrangle"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                />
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
                  <option value="COMPLETED">COMPLETED</option>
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
                    <span>Saved!</span>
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
