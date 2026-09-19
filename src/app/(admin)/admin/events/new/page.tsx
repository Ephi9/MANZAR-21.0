"use client";

export default function NewEventPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Create New Event</h1>
        <p className="text-slate-400">Configure event details and visual theme.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Event Title</label>
            <input type="text" className="w-full bg-slate-950 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Hackathon 2024" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Fee (₹)</label>
              <input type="number" className="w-full bg-slate-950 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Capacity</label>
              <input type="number" className="w-full bg-slate-950 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="100" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
            <textarea className="w-full bg-slate-950 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500 h-32" placeholder="Event details..."></textarea>
          </div>
          <div className="pt-4 border-t border-slate-800">
            <h3 className="text-lg font-medium text-white mb-4">Visual Theme</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Accent Color</label>
                <input type="color" className="bg-slate-950 border border-slate-700 rounded-md h-10 w-20" defaultValue="#3b82f6" />
              </div>
            </div>
          </div>
          <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors">
            Create Event
          </button>
        </div>
        
        <div className="w-full lg:w-96">
          <div className="sticky top-8 space-y-4">
            <h3 className="text-lg font-medium text-white">Live Preview</h3>
            <div className="aspect-[4/5] bg-slate-900 border border-slate-700 rounded-xl overflow-hidden flex flex-col items-center justify-center text-center p-6 shadow-2xl relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-50"></div>
              <h4 className="text-2xl font-bold text-white relative z-10">Event Title</h4>
              <p className="text-slate-300 mt-2 relative z-10 text-sm">₹0 • 100 Capacity</p>
              <div className="mt-8 px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-medium text-sm relative z-10">
                Register Now
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
