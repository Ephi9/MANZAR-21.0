'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { AuthUI } from '@/components/ui/auth-ui';

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen bg-black">
      {/* Floating Home Back Button */}
      <Link
        href="/"
        className="absolute top-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 hover:bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-slate-200 hover:text-white transition-all backdrop-blur-md shadow-lg"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </Link>

      <AuthUI embedded={false} />
    </div>
  );
}
