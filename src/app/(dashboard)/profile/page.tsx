import React from 'react';

export default function ProfilePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Profile</h1>
        <p className="text-neutral-400">Manage your account details.</p>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-24 h-24 bg-neutral-800 rounded-full flex items-center justify-center text-3xl font-bold text-neutral-500">
            SN
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Student Name</h2>
            <p className="text-[var(--manzar-primary)]">student@example.com</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-neutral-800">
          <div>
            <label className="block text-sm text-neutral-500 mb-1">College/Institute</label>
            <p className="text-white font-medium">Institute of Chemical Technology</p>
          </div>
          <div>
            <label className="block text-sm text-neutral-500 mb-1">Phone Number</label>
            <p className="text-white font-medium">+91 9876543210</p>
          </div>
          <div>
            <label className="block text-sm text-neutral-500 mb-1">Registration Date</label>
            <p className="text-white font-medium">Oct 12, 2023</p>
          </div>
        </div>
      </div>
    </div>
  );
}
