"use client";

import { useState } from "react";
import { Info, Plus, Trash2, Save, Layout, Megaphone, Settings2 } from "lucide-react";

export default function AdminContentPage() {
  const [isMaintenance, setIsMaintenance] = useState(false);
  const [allowRegistrations, setAllowRegistrations] = useState(true);
  
  const [announcements, setAnnouncements] = useState([
    { id: 1, text: "Registrations are now open!", active: true, urgent: true },
  ]);

  const addAnnouncement = () => {
    const newId = announcements.length ? Math.max(...announcements.map(a => a.id)) + 1 : 1;
    setAnnouncements([...announcements, { id: newId, text: "", active: true, urgent: false }]);
  };

  const removeAnnouncement = (id: number) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
  };

  const updateAnnouncement = (id: number, field: string, value: any) => {
    setAnnouncements(announcements.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">CMS & Content</h1>
          <p className="text-slate-400">Manage site copy, announcements, and configurations.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Save className="w-4 h-4" /> Publish Changes
        </button>
      </div>

      {/* Preview Mode Alert */}
      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm font-medium text-blue-400">Preview Mode</h3>
          <p className="text-xs text-blue-400/80 mt-1">
            The Content Management System is currently in preview mode. Changes made here will only be reflected in your local session and will not permanently affect the live database until the feature is fully rolled out.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Hero Section */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-5">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Layout className="w-5 h-5 text-slate-400" /> Hero Section
            </h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="content-hero-title" className="block text-sm font-medium text-slate-300 mb-1.5">Hero Title</label>
                <input 
                  id="content-hero-title"
                  type="text" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors" 
                  defaultValue="MANZAR 21.0" 
                />
              </div>
              <div>
                <label htmlFor="content-hero-subtitle" className="block text-sm font-medium text-slate-300 mb-1.5">Hero Subtitle</label>
                <textarea 
                  id="content-hero-subtitle"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors h-24 resize-none" 
                  defaultValue="The premier cultural festival of ICT Mumbai. Bigger, bolder, and fully immersive."
                />
              </div>
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-5">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-slate-400" /> Announcements
              </h2>
              <button 
                onClick={addAnnouncement}
                className="text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1 transition-colors"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>
            
            <div className="space-y-3">
              {announcements.length === 0 ? (
                <div className="text-sm text-slate-500 text-center py-4 bg-slate-950/50 rounded-lg border border-slate-800 border-dashed">
                  No active announcements
                </div>
              ) : (
                announcements.map((announcement) => (
                  <div key={announcement.id} className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-start gap-4">
                    <div className="flex-1 space-y-3">
                      <input 
                        type="text" 
                        value={announcement.text}
                        onChange={(e) => updateAnnouncement(announcement.id, "text", e.target.value)}
                        placeholder="Enter announcement text..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors" 
                      />
                      <div className="flex gap-6 text-sm">
                        <label className="flex items-center gap-2 text-slate-400 cursor-pointer hover:text-slate-300">
                          <input 
                            type="checkbox" 
                            checked={announcement.active} 
                            onChange={(e) => updateAnnouncement(announcement.id, "active", e.target.checked)}
                            className="rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-600/20" 
                          /> Active
                        </label>
                        <label className="flex items-center gap-2 text-slate-400 cursor-pointer hover:text-slate-300">
                          <input 
                            type="checkbox" 
                            checked={announcement.urgent} 
                            onChange={(e) => updateAnnouncement(announcement.id, "urgent", e.target.checked)}
                            className="rounded border-slate-700 bg-slate-900 text-red-600 focus:ring-red-600/20" 
                          /> Urgent (Red)
                        </label>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeAnnouncement(announcement.id)}
                      className="text-slate-500 hover:text-rose-400 p-2 transition-colors rounded-lg hover:bg-rose-500/10 mt-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Global Settings */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-5">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-slate-400" /> Global Settings
            </h2>
            
            <div className="space-y-3">
              <label htmlFor="settings-maintenance-mode" className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:bg-slate-900 transition-colors">
                <div>
                  <span className="text-sm font-medium text-white block">Maintenance Mode</span>
                  <span className="text-xs text-slate-500 mt-0.5 block">Show coming soon page</span>
                </div>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input 
                    id="settings-maintenance-mode"
                    aria-label="Maintenance Mode toggle"
                    type="checkbox" 
                    className="sr-only peer"
                    checked={isMaintenance}
                    onChange={(e) => setIsMaintenance(e.target.checked)}
                  />
                  <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </div>
              </label>

              <label htmlFor="settings-allow-registrations" className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:bg-slate-900 transition-colors">
                <div>
                  <span className="text-sm font-medium text-white block">Allow Registrations</span>
                  <span className="text-xs text-slate-500 mt-0.5 block">Enable user signups</span>
                </div>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input 
                    id="settings-allow-registrations"
                    aria-label="Allow Registrations toggle"
                    type="checkbox" 
                    className="sr-only peer"
                    checked={allowRegistrations}
                    onChange={(e) => setAllowRegistrations(e.target.checked)}
                  />
                  <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
