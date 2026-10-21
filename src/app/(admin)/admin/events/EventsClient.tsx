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
  IndianRupee,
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

  // Compute metrics
  const metrics = useMemo(() => {
    const total = events.length;
    const published = events.filter((e) => e.status === 'PUBLISHED').length;
    const drafts = events.filter((e) => e.status === 'DRAFT').length;
    const completed = events.filter((e) => e.status === 'COMPLETED').length;
    const totalCapacity = events.reduce((acc, e) => acc + (e.capacity || 0), 0);
    const totalSold = events.reduce((acc, e) => acc + (e.soldCount || 0), 0);
    return { total, published, drafts, completed, totalCapacity, totalSold };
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
    if (!confirm(`Are you sure you want to permanently delete "${title}"?`)) {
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
      alert('Could not delete event. Please check if registrations exist.');
    } finally {
      setDeletingId(null);
    }
  };

  // Color lookup helper
  const getCategoryColor = (name: string) => {
    const found = EVENT_CATEGORIES_FALLBACK.find(
      (c) => c.name.toLowerCase() === name.toLowerCase()
    );
    return found?.color || '#6366f1';
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800/80 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Events Directory</h1>
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              MANZAR 21.0
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage festival competitions, pronites, registrations, capacities, and venues.
          </p>
        </div>

        <Link
          href="/admin/events/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-600 hover:from-indigo-500 hover:to-indigo-400 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/30 hover:shadow-indigo-600/50"
        >
          <Plus size={15} />
          <span>Create Event</span>
        </Link>
      </div>

      {/* KPI Metric Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-slate-900/70 border border-slate-800/80 p-4 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Total Events</p>
            <p className="text-xl font-bold text-white mt-1">{metrics.total}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Calendar size={18} />
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-800/80 p-4 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Live on Site</p>
            <p className="text-xl font-bold text-emerald-400 mt-1">{metrics.published}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Radio size={18} />
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-800/80 p-4 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Drafts / Planning</p>
            <p className="text-xl font-bold text-amber-400 mt-1">{metrics.drafts}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Sparkles size={18} />
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-800/80 p-4 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Registrations / Cap</p>
            <p className="text-xl font-bold text-white mt-1 font-mono">
              {metrics.totalSold} <span className="text-xs text-slate-500">/ {metrics.totalCapacity}</span>
            </p>
          </div>
          <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Users size={18} />
          </div>
        </div>
      </div>

      {/* Control Bar: Search, Category Filter, Status Filter, Venue Filter */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by event title, venue, category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Right Filters: Venue + Status */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Venue Filter */}
            <div className="flex items-center gap-1.5">
              <MapPin size={13} className="text-slate-500 shrink-0" />
              <select
                value={selectedVenue}
                onChange={(e) => setSelectedVenue(e.target.value)}
                className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500"
              >
                <option value="ALL">All Venues</option>
                {venues.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1.5">
              <Filter size={13} className="text-slate-500 shrink-0" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500"
              >
                <option value="ALL">All Statuses</option>
                <option value="PUBLISHED">Published</option>
                <option value="DRAFT">Draft</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Pills with Color Dots */}
        {categories.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar text-xs border-t border-slate-800/60 pt-3">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3 py-1.5 rounded-xl font-medium transition-all shrink-0 ${
                selectedCategory === 'ALL'
                  ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              All Categories ({events.length})
            </button>
            {categories.map((cat) => {
              const color = getCategoryColor(cat);
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-slate-800 text-white border-2 shadow-xs'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                  style={{
                    borderColor: isSelected ? color : undefined,
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  <span>{cat}</span>
                </button>
              );
            })}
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
                  const percentFilled =
                    event.capacity > 0 ? Math.round((event.soldCount / event.capacity) * 100) : 0;
                  const catColor = getCategoryColor(event.categoryName);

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
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-medium"
                          style={{
                            backgroundColor: `${catColor}18`,
                            color: catColor,
                          }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: catColor }}
                          />
                          {event.categoryName}
                        </span>
                        <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                          <MapPin size={12} className="text-slate-500 shrink-0" />
                          <span className="truncate max-w-[200px]">{event.venue}</span>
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
                            title={
                              event.status === 'PUBLISHED'
                                ? 'Click to switch to Draft'
                                : 'Click to publish live'
                            }
                            className="text-[10px] font-semibold text-slate-400 hover:text-indigo-400 underline decoration-slate-700 hover:decoration-indigo-400 disabled:opacity-50 transition-colors"
                          >
                            {updatingId === event.id
                              ? 'Updating...'
                              : event.status === 'PUBLISHED'
                              ? 'Unpublish'
                              : 'Publish'}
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
                              percentFilled >= 90
                                ? 'bg-rose-500'
                                : percentFilled >= 70
                                ? 'bg-amber-500'
                                : 'bg-indigo-500'
                            }`}
                            style={{ width: `${Math.min(100, percentFilled)}%` }}
                          />
                        </div>
                      </td>

                      {/* Fee */}
                      <td className="px-6 py-4 text-xs font-mono font-bold text-slate-300">
                        {Number(event.registrationFee) === 0 ? (
                          <span className="text-emerald-400 font-bold">FREE</span>
                        ) : (
                          `₹${Number(event.registrationFee).toLocaleString()}`
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right space-x-2">
                        <Link
                          href={`/admin/events/${event.id}/edit`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-semibold transition-colors shadow-xs"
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

