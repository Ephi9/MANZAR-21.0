"use client";

import { useParams } from "next/navigation";

export default function EditEventPage() {
  const params = useParams();
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Edit Event</h1>
        <p className="text-slate-400">Update event details and visual theme for ID: {params.id}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-xl">
          {/* Form identical to new/page.tsx, but populated with data */}
          <div className="text-slate-400">Loading event data...</div>
          <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
