'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { GeneralRegistrationForm } from '@/components/registration/GeneralRegistrationForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-black text-white relative flex flex-col justify-between py-12 px-4 selection:bg-amber-400 selection:text-black">
      {/* Dynamic Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-indigo-600/15 blur-[150px] rounded-full" />
        <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[350px] bg-amber-500/10 blur-[140px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Top Header / Back Nav */}
      <div className="relative z-10 max-w-xl mx-auto w-full pt-8 pb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white transition-all backdrop-blur-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>
      </div>

      {/* Form Container */}
      <div className="relative z-10 w-full my-auto py-6">
        <GeneralRegistrationForm isModal={false} />
      </div>

      {/* Bottom Footer Note */}
      <div className="relative z-10 text-center py-6 text-xs text-zinc-500 font-mono">
        <p>Institute of Chemical Technology, Mumbai • MANZAR 21.0</p>
      </div>
    </div>
  );
}
