"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Clock,
  MapPin,
  Users,
  ChevronRight,
  Filter,
  Check,
  X,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { format } from 'date-fns';
import { EVENT_CATEGORIES_FALLBACK } from '@/features/events/constants';

export interface AdminEventItem {
  id: string;
  slug: string;
  title: string;
  description?: string;
  venue: string;
  startDate: string;
  endDate: string;
  status: string;
  capacity: number;
  soldCount: number;
  registrationFee: number;
  categoryName: string;
  coordinatorName?: string;
}

export default function EventsClient({ initialEvents }: { initialEvents: AdminEventItem[] }) {
  const [events, setEvents] = useState<AdminEventItem[]>(initialEvents);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [selectedVenue, setSelectedVenue] = useState('ALL');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Status counts for quick filters
  const counts = useMemo(() => {
    return {
      all: events.length,
      published: events.filter((e) => e.status === 'PUBLISHED').length,
      draft: events.filter((e) => e.status === 'DRAFT').length,
      completed: events.filter((e) => e.status === 'COMPLETED').length,
    };
  }, [events]);

  // Extract categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const event of events) {
      if (event.categoryName) {
        set.add(event.categoryName);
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
    return events.filter((e) => {
      const matchesSearch =
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.venue.toLowerCase().includes(search.toLowerCase()) ||
        e.categoryName.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = selectedCategory === 'ALL' || e.categoryName === selectedCategory;
      const matchesStatus = selectedStatus === 'ALL' || e.status === selectedStatus;
      const matchesVenue = selectedVenue === 'ALL' || e.venue === selectedVenue;

      return matchesSearch && matchesCategory && matchesStatus && matchesVenue;
    });
  }, [events, search, selectedCategory, selectedStatus, selectedVenue]);

  // Quick toggle between DRAFT and PUBLISHED
  const handleToggleStatus = async (event: AdminEventItem) => {
    const nextStatus = event.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    setUpdatingId(event.id);

    try {
      const res = await fetch(`/api/admin/events/${event.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (!res.ok) {
        throw new Error('Failed to toggle status');
      }

      setEvents((prev) =>
        prev.map((item) =>
          item.id === event.id ? { ...item, status: nextStatus } : item
        )
      );
    } catch (err) {
      console.error(err);
      alert('Could not update status. Please try again.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteEvent = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) {
      return;
    }
    setDeletingId(id);

    try {
      const res = await fetch(`/api/admin/events/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        throw new Error('Failed to delete event');
      }

      setEvents((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
      alert('Could not delete event.');
    } finally {
      setDeletingId(null);
    }
  };

  const getCategoryColor = (name: string) => {
    const found = EVENT_CATEGORIES_FALLBACK.find(
      (c) => c.name.toLowerCase() === name.toLowerCase()
    );
    return found?.color || '#64748B';
  };

  return (
    <div className="space-y-5 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-white">Events</h1>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60 font-medium">
              {events.length}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Official competitions, concerts, stages, and workshop schedule.
          </p>
        </div>

        <Link
          href="/admin/events/new"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-colors shadow-xs w-fit"
        >
          <Plus size={13} />
          <span>New Event</span>
        </Link>
      </div>

      {/* Filter and Tab Strip */}
      <div className="space-y-3">
        {/* Status Pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs custom-scrollbar">
          {[
            { label: 'All', key: 'ALL', count: counts.all },
            { label: 'Published', key: 'PUBLISHED', count: counts.published },
            { label: 'Drafts', key: 'DRAFT', count: counts.draft },
            { label: 'Completed', key: 'COMPLETED', count: counts.completed },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setSelectedStatus(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 shrink-0 ${
                selectedStatus === tab.key
                  ? 'bg-slate-800 text-white font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] text-slate-500 font-mono">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search title, venue, category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-[#0C0F17] border border-slate-800 rounded-lg text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-600 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2">
            {/* Category Select */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter events by category"
              className="px-2.5 py-1.5 bg-[#0C0F17] border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-slate-600"
            >
              <option value="ALL">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {/* Venue Select */}
            <select
              value={selectedVenue}
              onChange={(e) => setSelectedVenue(e.target.value)}
              aria-label="Filter events by venue"
              className="px-2.5 py-1.5 bg-[#0C0F17] border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-slate-600"
            >
              <option value="ALL">All Venues</option>
              {venues.map((v) => (
                <option key={v} value={v}>
                  {v.split(',')[0]}
                </option>
              ))}
            </select>

            {(search || selectedCategory !== 'ALL' || selectedVenue !== 'ALL' || selectedStatus !== 'ALL') && (
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('ALL');
                  setSelectedVenue('ALL');
                  setSelectedStatus('ALL');
                }}
                className="px-2 py-1.5 text-xs text-slate-400 hover:text-white transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Events Table */}
      <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/60 border-b border-slate-800/80 text-slate-500 uppercase font-mono text-[10px]">
              <tr>
                <th className="px-4 py-2.5 font-medium">Event</th>
                <th className="px-4 py-2.5 font-medium">Category &amp; Venue</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Capacity</th>
                <th className="px-4 py-2.5 font-medium">Fee</th>
                <th className="px-4 py-2.5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                    No events found.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((event) => {
                  const percentFilled =
                    event.capacity > 0 ? Math.round((event.soldCount / event.capacity) * 100) : 0;
                  const color = getCategoryColor(event.categoryName);

                  return (
                    <tr key={event.id} className="hover:bg-slate-800/20 transition-colors">
                      {/* Title & Timing */}
                      <td className="px-4 py-3">
                        <div className="font-semibold text-white">
                          {event.title}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1 font-mono">
                          <Clock size={11} className="text-slate-600" />
                          <span>{format(new Date(event.startDate), 'dd MMM yyyy, HH:mm')}</span>
                        </div>
                      </td>

                      {/* Category & Venue */}
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] bg-slate-800/80 text-slate-300 border border-slate-700/50">
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: color }}
                          />
                          {event.categoryName}
                        </span>
                        <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1 truncate max-w-[180px]">
                          <MapPin size={11} className="text-slate-500 shrink-0" />
                          <span className="truncate">{event.venue.split(',')[0]}</span>
                        </div>
                      </td>

                      {/* Status & Quick Toggle */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-medium uppercase border ${
                              event.status === 'PUBLISHED'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                : event.status === 'COMPLETED'
                                ? 'bg-slate-800 text-slate-400 border-slate-700'
                                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            }`}
                          >
                            {event.status}
                          </span>
                          <button
                            onClick={() => handleToggleStatus(event)}
                            disabled={updatingId === event.id}
                            title="Toggle Status"
                            className="text-[11px] text-slate-500 hover:text-slate-300 disabled:opacity-50 transition-colors"
                          >
                            {updatingId === event.id ? '...' : event.status === 'PUBLISHED' ? 'Draft' : 'Publish'}
                          </button>
                        </div>
                      </td>

                      {/* Capacity */}
                      <td className="px-4 py-3">
                        <div className="text-[11px] font-mono text-slate-300">
                          {event.soldCount} <span className="text-slate-500">/ {event.capacity}</span>
                        </div>
                        <div className="w-20 bg-slate-800 rounded-full h-1 mt-1 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              percentFilled >= 90 ? 'bg-rose-500' : 'bg-indigo-500'
                            }`}
                            style={{ width: `${Math.min(100, percentFilled)}%` }}
                          />
                        </div>
                      </td>

                      {/* Fee */}
                      <td className="px-4 py-3 font-mono font-medium text-slate-300">
                        {Number(event.registrationFee) === 0 ? (
                          <span className="text-emerald-400">FREE</span>
                        ) : (
                          `₹${Number(event.registrationFee).toLocaleString()}`
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <Link
                            href={`/admin/events/${event.id}/edit`}
                            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
                            title="Edit"
                          >
                            <Edit2 size={13} />
                          </Link>
                          <Link
                            href={`/events/${event.slug}`}
                            target="_blank"
                            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
                            title="Preview on live site"
                          >
                            <Eye size={13} />
                          </Link>
                          <button
                            onClick={() => handleDeleteEvent(event.id, event.title)}
                            disabled={deletingId === event.id}
                            className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-slate-800 rounded-md transition-colors disabled:opacity-50"
                            title="Delete"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
