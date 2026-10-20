"use client";

export default function AdminThemePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Theme Customizer</h1>
        <p className="text-slate-400">Manage the global visual identity and 3D effects of the platform.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:w-96 space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-xl shrink-0">
          <div>
            <label htmlFor="theme-preset-select" className="block text-sm font-medium text-slate-300 mb-2">Preset</label>
            <select id="theme-preset-select" className="w-full bg-slate-950 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500">
              <option>MANZAR Dark</option>
              <option>Neon Nights</option>
              <option>Minimal Art</option>
            </select>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <h3 className="text-sm font-medium text-slate-300 mb-4">Colors</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="theme-primary-color" className="block text-xs text-slate-500 mb-1">Primary</label>
                <input id="theme-primary-color" type="color" className="bg-slate-950 border border-slate-700 rounded-md h-10 w-full" defaultValue="#0f172a" />
              </div>
              <div>
                <label htmlFor="theme-accent-color" className="block text-xs text-slate-500 mb-1">Accent</label>
                <input id="theme-accent-color" type="color" className="bg-slate-950 border border-slate-700 rounded-md h-10 w-full" defaultValue="#3b82f6" />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <h3 className="text-sm font-medium text-slate-300 mb-4">3D Effects</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Particle Density</span>
                  <span>50%</span>
                </div>
                <input type="range" className="w-full" />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Glow Intensity</span>
                  <span>75%</span>
                </div>
                <input type="range" className="w-full" />
              </div>
            </div>
          </div>

          <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors mt-8">
            Save & Publish Theme
          </button>
        </div>

        <div className="flex-1 min-h-[600px] bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-black"></div>
          
          {/* Mock UI Preview */}
          <div className="relative z-10 w-full max-w-md bg-slate-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">MANZAR <span className="text-blue-500">21.0</span></h2>
            <p className="text-slate-400 mb-8">The premier cultural festival is back. Bigger, bolder, and fully immersive.</p>
            <button className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              Explore Events
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
