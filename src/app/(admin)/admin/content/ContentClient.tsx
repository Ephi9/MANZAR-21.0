"use client";

import React, { useState } from 'react';
import {
  Layout,
  Megaphone,
  Settings2,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  RefreshCw,
} from 'lucide-react';

interface AnnouncementItem {
  id: string;
  title: string;
  content: string;
  priority: number;
  active: boolean;
  createdAt?: string;
}

interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  maintenanceMode: boolean;
  allowRegistrations: boolean;
}

export default function ContentClient({
  initialAnnouncements,
  initialSettings,
}: {
  initialAnnouncements: AnnouncementItem[];
  initialSettings: SiteSettings;
}) {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(initialAnnouncements);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [isAddingAnnouncement, setIsAddingAnnouncement] = useState(false);
  const [newAnnouncementText, setNewAnnouncementText] = useState('');
  const [newAnnouncementUrgent, setNewAnnouncementUrgent] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setFeedback({ message, type });
    setTimeout(() => setFeedback(null), 3000);
  };

  // Save Hero & Global Settings to database
  const handleSaveSettings = async () => {
    setIsSavingSettings(true);
    try {
      const res = await fetch('/api/admin/content/site_settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value: settings }),
      });

      if (!res.ok) {
        throw new Error('Failed to save settings');
      }

      showToast('Site settings & copy saved successfully to database!');
    } catch (err: any) {
      showToast(err.message || 'Error saving settings', 'error');
    } finally {
      setIsSavingSettings(false);
    }
  };

  // Create new Announcement in database
  const handleAddAnnouncement = async () => {
    if (!newAnnouncementText.trim()) return;
    setIsAddingAnnouncement(true);

    try {
      const res = await fetch('/api/admin/announcements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: 'Festival Update',
          content: newAnnouncementText.trim(),
          priority: newAnnouncementUrgent ? 1 : 0,
          active: true,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to create announcement');
      }

      const data = await res.json();
      setAnnouncements([data.data, ...announcements]);
      setNewAnnouncementText('');
      setNewAnnouncementUrgent(false);
      showToast('Announcement published live to festival website!');
    } catch (err: any) {
      showToast(err.message || 'Error creating announcement', 'error');
    } finally {
      setIsAddingAnnouncement(false);
    }
  };

  // Toggle announcement active in database
  const handleToggleActive = async (id: string, currentActive: boolean) => {
    try {
      const res = await fetch(`/api/admin/announcements/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: !currentActive }),
      });

      if (!res.ok) throw new Error('Failed to update announcement');

      setAnnouncements((prev) =>
        prev.map((a) => (a.id === id ? { ...a, active: !currentActive } : a))
      );
      showToast('Announcement status updated!');
    } catch (err: any) {
      showToast(err.message || 'Error updating announcement', 'error');
    }
  };

  // Toggle announcement urgent/priority
  const handleToggleUrgent = async (id: string, currentPriority: number) => {
    const nextPriority = currentPriority > 0 ? 0 : 1;
    try {
      const res = await fetch(`/api/admin/announcements/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priority: nextPriority }),
      });

      if (!res.ok) throw new Error('Failed to update announcement priority');

      setAnnouncements((prev) =>
        prev.map((a) => (a.id === id ? { ...a, priority: nextPriority } : a))
      );
      showToast('Announcement priority updated!');
    } catch (err: any) {
      showToast(err.message || 'Error updating announcement', 'error');
    }
  };

  // Delete announcement from database
  const handleDeleteAnnouncement = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/announcements/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete announcement');

      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
      showToast('Announcement removed from database.');
    } catch (err: any) {
      showToast(err.message || 'Error deleting announcement', 'error');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Feedback */}
      {feedback && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl border flex items-center gap-2.5 text-xs font-semibold shadow-2xl animate-in slide-in-from-bottom-2 ${
            feedback.type === 'success'
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 backdrop-blur-md'
              : 'bg-rose-500/20 text-rose-300 border-rose-500/40 backdrop-blur-md'
          }`}
        >
          {feedback.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight font-heading">
            CMS &amp; Live Content
          </h1>
          <p className="text-slate-400 text-sm">
            Control festival announcements, hero copy, and operational toggles with direct database sync.
          </p>
        </div>

        <button
          onClick={handleSaveSettings}
          disabled={isSavingSettings}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/25 transition-all disabled:opacity-50"
        >
          {isSavingSettings ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />}
          <span>{isSavingSettings ? 'Saving...' : 'Save All Changes'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Hero Copy & Announcements */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero Section */}
          <div className="bg-[#0C101A] border border-slate-800/80 p-6 rounded-2xl space-y-4 shadow-xl shadow-black/20">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Layout className="w-4 h-4 text-indigo-400" />
              <span>Hero Copy &amp; Branding</span>
            </h2>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Festival Hero Title</label>
                <input
                  type="text"
                  value={settings.heroTitle}
                  onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                  placeholder="e.g. MANZAR 21.0"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Hero Subtitle &amp; Tagline</label>
                <textarea
                  value={settings.heroSubtitle}
                  onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                  rows={3}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* Announcements CMS */}
          <div className="bg-[#0C101A] border border-slate-800/80 p-6 rounded-2xl space-y-5 shadow-xl shadow-black/20">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-cyan-400" />
                  <span>Live Announcements ({announcements.length})</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Announcements display at the top of the festival portal in real time.
                </p>
              </div>
            </div>

            {/* New Announcement Form */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-3">
              <span className="text-[11px] font-mono font-bold uppercase text-slate-400 block">
                Post New Announcement
              </span>
              <input
                type="text"
                value={newAnnouncementText}
                onChange={(e) => setNewAnnouncementText(e.target.value)}
                placeholder="Type live announcement notice..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newAnnouncementUrgent}
                    onChange={(e) => setNewAnnouncementUrgent(e.target.checked)}
                    className="rounded border-slate-700 bg-slate-950 text-rose-600 focus:ring-0"
                  />
                  <span>Mark as Urgent (Red banner)</span>
                </label>
                <button
                  type="button"
                  onClick={handleAddAnnouncement}
                  disabled={isAddingAnnouncement || !newAnnouncementText.trim()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all disabled:opacity-40"
                >
                  <Plus size={14} />
                  <span>{isAddingAnnouncement ? 'Publishing...' : 'Add Announcement'}</span>
                </button>
              </div>
            </div>

            {/* Announcements List */}
            <div className="space-y-2.5">
              {announcements.length === 0 ? (
                <div className="text-xs text-slate-500 text-center py-6 bg-slate-950/40 rounded-xl border border-dashed border-slate-800">
                  No active announcements in database.
                </div>
              ) : (
                announcements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-xl flex items-start gap-4 transition-all hover:border-slate-700"
                  >
                    <div className="flex-1 space-y-2">
                      <p className="text-xs font-medium text-slate-200">{announcement.content}</p>
                      <div className="flex items-center gap-4 text-xs">
                        <label className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={announcement.active}
                            onChange={() => handleToggleActive(announcement.id, announcement.active)}
                            className="rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-0"
                          />
                          <span className={announcement.active ? 'text-emerald-400 font-semibold' : 'text-slate-500'}>
                            {announcement.active ? 'Active' : 'Disabled'}
                          </span>
                        </label>

                        <label className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={announcement.priority > 0}
                            onChange={() => handleToggleUrgent(announcement.id, announcement.priority)}
                            className="rounded border-slate-700 bg-slate-950 text-rose-600 focus:ring-0"
                          />
                          <span className={announcement.priority > 0 ? 'text-rose-400 font-semibold' : 'text-slate-500'}>
                            {announcement.priority > 0 ? 'Urgent Alert' : 'Standard'}
                          </span>
                        </label>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteAnnouncement(announcement.id)}
                      className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors shrink-0"
                      title="Delete announcement"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Global Settings & Toggles */}
        <div className="space-y-6">
          <div className="bg-[#0C101A] border border-slate-800/80 p-6 rounded-2xl space-y-5 shadow-xl shadow-black/20">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-indigo-400" />
              <span>Operational Controls</span>
            </h2>

            <div className="space-y-3 text-xs">
              {/* Maintenance Mode */}
              <div className="flex items-center justify-between p-4 bg-slate-900/70 border border-slate-800 rounded-xl">
                <div>
                  <span className="font-semibold text-white block">Maintenance Mode</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Redirect non-admin traffic to portal maintenance notice
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    settings.maintenanceMode ? 'bg-rose-600' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                      settings.maintenanceMode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Allow Registrations */}
              <div className="flex items-center justify-between p-4 bg-slate-900/70 border border-slate-800 rounded-xl">
                <div>
                  <span className="font-semibold text-white block">Attendee Registration Gate</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Allow participants to sign up and purchase tickets
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({ ...settings, allowRegistrations: !settings.allowRegistrations })
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    settings.allowRegistrations ? 'bg-emerald-600' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                      settings.allowRegistrations ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveSettings}
              disabled={isSavingSettings}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/25 disabled:opacity-50"
            >
              {isSavingSettings ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
