"use client";

export default function AdminContentPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">CMS & Content</h1>
          <p className="text-slate-400">Manage site copy, announcements, and sponsor lists.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors">
          Publish Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
            <h2 className="text-xl font-bold text-white mb-4">Hero Section</h2>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Hero Title</label>
              <input type="text" className="w-full bg-slate-950 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500" defaultValue="MANZAR 21.0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Hero Subtitle</label>
              <textarea className="w-full bg-slate-950 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500 h-24" defaultValue="The premier cultural festival of ICT Mumbai. Bigger, bolder, and fully immersive."></textarea>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">Announcements</h2>
              <button className="text-sm text-blue-400 hover:text-blue-300">+ Add Announcement</button>
            </div>
            
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg flex items-start gap-4">
              <div className="flex-1 space-y-2">
                <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-1 text-white text-sm focus:outline-none focus:border-blue-500" defaultValue="Registrations are now open!" />
                <div className="flex gap-4 text-xs">
                  <label className="flex items-center gap-2 text-slate-400">
                    <input type="checkbox" defaultChecked className="rounded border-slate-700 bg-slate-900" /> Active
                  </label>
                  <label className="flex items-center gap-2 text-slate-400">
                    <input type="checkbox" defaultChecked className="rounded border-slate-700 bg-slate-900" /> Urgent (Red)
                  </label>
                </div>
              </div>
              <button className="text-red-400 hover:text-red-300 p-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
            <h2 className="text-xl font-bold text-white mb-4">Site Status</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-lg cursor-pointer">
                <div>
                  <div className="text-sm font-medium text-white">Maintenance Mode</div>
                  <div className="text-xs text-slate-500">Show coming soon page</div>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" name="toggle" id="toggle1" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-slate-400 border-4 appearance-none cursor-pointer" />
                  <label htmlFor="toggle1" className="toggle-label block overflow-hidden h-5 rounded-full bg-slate-800 cursor-pointer"></label>
                </div>
              </label>

              <label className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-lg cursor-pointer">
                <div>
                  <div className="text-sm font-medium text-white">Allow Registrations</div>
                  <div className="text-xs text-slate-500">Enable user signups</div>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" name="toggle" id="toggle2" defaultChecked className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-blue-500 border-4 appearance-none cursor-pointer right-0" />
                  <label htmlFor="toggle2" className="toggle-label block overflow-hidden h-5 rounded-full bg-blue-900 cursor-pointer"></label>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
