import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Festival Schedule | MANZAR 21.0 ICT Mumbai',
  description: 'The detailed festival timeline is being curated. Check back soon for official announcements.',
};

export default function SchedulePage() {
  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-20 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-xl mx-auto">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter mb-4 font-heading text-white">
          FESTIVAL SCHEDULE
        </h1>
        <p className="text-lg sm:text-xl text-zinc-400 mb-8 leading-relaxed">
          The detailed timeline is being curated. Check back soon!
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-indigo-500 rounded-full mb-8" />
        <Link
          href="/events"
          className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-sm uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20 hover:scale-105"
        >
          Explore Events
        </Link>
      </div>
    </main>
  );
}
