"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  Eye,
  CheckCircle2,
  AlertCircle,
  Clock,
  MapPin,
  Users,
  ChevronRight,
  TrendingUp,
  Radio,
  Sparkles,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { format } from 'date-fns';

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
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Compute metrics
  const metrics = useMemo(() => {
    const total = events.length;
    const published = events.filter((e) => e.status === 'PUBLISHED').length;
    const drafts = events.filter((e) => e.status === 'DRAFT').length;
    const totalCapacity = events.reduce((acc, e) => acc + (e.capacity || 0), 0);
    const totalSold = events.reduce((acc, e) => acc + (e.soldCount || 0), 0);
    return { total, published, drafts, totalCapacity, totalSold };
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

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      const matchesSearch =
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.venue.toLowerCase().includes(search.toLowerCase()) ||
        e.categoryName.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = selectedCategory === 'ALL' || e.categoryName === selectedCategory;
      const matchesStatus = selectedStatus === 'ALL' || e.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [events, search, selectedCategory, selectedStatus]);

  // Fast quick toggle for status (DRAFT <-> PUBLISHED)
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
        throw new Error('Failed to toggle event status');
      }

      setEvents((prev) =>
        prev.map((item) => (item.id === event.id ? { ...item, status: nextStatus } : item))
      );
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteEvent = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"? This cannot be undone.`)) {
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
      alert('Error deleting event.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight font-heading">
            Events Management
          </h1>
          <p className="text-slate-400 text-sm">
            Configure competitions, workshops, capacity limits, and instant publishing.
          </p>
        </div>

        <Link
          href="/admin/events/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/25 transition-all"
        >
          <Plus size={16} />
          <span>Create New Event</span>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#0C101A] border border-slate-800/80 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Events</span>
            <Calendar className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-white font-mono">{metrics.total}</div>
        </div>

        <div className="bg-[#0C101A] border border-slate-800/80 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Published</span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-emerald-400 font-mono">{metrics.published}</div>
        </div>

        <div className="bg-[#0C101A] border border-slate-800/80 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Drafts</span>
            <AlertCircle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-amber-400 font-mono">{metrics.drafts}</div>
        </div>

        <div className="bg-[#0C101A] border border-slate-800/80 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Registrations</span>
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-cyan-400 font-mono">
            {metrics.totalSold} <span className="text-xs text-slate-500 font-sans font-normal">/ {metrics.totalCapacity}</span>
          </div>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-[#0C101A] border border-slate-800/80 rounded-2xl p-4 space-y-3 shadow-lg shadow-black/20">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by title, venue..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900/80 border border-slate-800 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Status Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {['ALL', 'PUBLISHED', 'DRAFT', 'COMPLETED', 'CANCELLED'].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 uppercase font-mono ${
                  selectedStatus === st
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        {categories.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-800/60">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider shrink-0 mr-1">
              Category:
            </span>
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors shrink-0 ${
                selectedCategory === 'ALL'
                  ? 'bg-slate-800 text-indigo-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-slate-800 text-indigo-300 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Events Table */}
      <div className="bg-[#0C101A] border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl shadow-black/20">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950/70 border-b border-slate-800/80 text-slate-400 text-xs uppercase font-mono tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Event Details</th>
                <th className="px-6 py-4 font-semibold">Category &amp; Venue</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Capacity</th>
                <th className="px-6 py-4 font-semibold">Fee</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    No events found matching your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((event) => {
                  const percentFilled = event.capacity > 0 ? Math.round((event.soldCount / event.capacity) * 100) : 0;

                  return (
                    <tr key={event.id} className="hover:bg-slate-900/40 transition-colors">
                      {/* Title & Timing */}
                      <td className="px-6 py-4">
                        <div className="font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {event.title}
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
                          <Clock size={12} className="text-slate-500" />
                          <span>{format(new Date(event.startDate), 'MMM dd, yyyy • hh:mm a')}</span>
                        </div>
                      </td>

                      {/* Category & Venue */}
                      <td className="px-6 py-4">
                        <span className="inline-block px-2 py-0.5 rounded text-[11px] font-medium bg-slate-900 border border-slate-800 text-slate-300">
                          {event.categoryName}
                        </span>
                        <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                          <MapPin size={12} className="text-slate-500" />
                          <span>{event.venue}</span>
                        </div>
                      </td>

                      {/* Status & Quick Toggle */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase border ${
                              event.status === 'PUBLISHED'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                : event.status === 'COMPLETED'
                                ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                                : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                            }`}
                          >
                            {event.status}
                          </span>
                          <button
                            onClick={() => handleToggleStatus(event)}
                            disabled={updatingId === event.id}
                            title={event.status === 'PUBLISHED' ? 'Click to unpublish (switch to Draft)' : 'Click to publish live'}
                            className="text-[10px] font-semibold text-slate-400 hover:text-indigo-400 underline decoration-slate-700 hover:decoration-indigo-400 disabled:opacity-50 transition-colors"
                          >
                            {updatingId === event.id ? 'Updating...' : event.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                          </button>
                        </div>
                      </td>

                      {/* Capacity */}
                      <td className="px-6 py-4">
                        <div className="text-xs text-slate-200 font-mono">
                          {event.soldCount} <span className="text-slate-500">/ {event.capacity}</span>
                        </div>
                        <div className="w-24 bg-slate-900 rounded-full h-1.5 mt-1.5 overflow-hidden border border-slate-800">
                          <div
                            className={`h-full rounded-full ${
                              percentFilled >= 90 ? 'bg-rose-500' : percentFilled >= 70 ? 'bg-amber-500' : 'bg-indigo-500'
                            }`}
                            style={{ width: `${Math.min(100, percentFilled)}%` }}
                          />
                        </div>
                      </td>

                      {/* Fee */}
                      <td className="px-6 py-4 text-xs font-mono font-bold text-slate-300">
                        {formatCurrency(Number(event.registrationFee))}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right space-x-2">
                        <Link
                          href={`/admin/events/${event.id}/edit`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-semibold transition-colors"
                        >
                          <Edit2 size={13} />
                          <span>Edit</span>
                        </Link>
                        <Link
                          href={`/events/${event.slug}`}
                          target="_blank"
                          className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors inline-block"
                          title="Preview public page"
                        >
                          <Eye size={15} />
                        </Link>
                        <button
                          onClick={() => handleDeleteEvent(event.id, event.title)}
                          disabled={deletingId === event.id}
                          className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors inline-block disabled:opacity-50"
                          title="Delete Event"
                        >
                          <Trash2 size={15} />
                        </button>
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
