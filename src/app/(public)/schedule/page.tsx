import { Metadata } from 'next';
import { ScheduleChronologyMap } from '@/features/schedule/components/ScheduleChronologyMap';

export const metadata: Metadata = {
  title: 'Festival Schedule & Lineup | MANZAR 21.0 ICT Mumbai',
  description:
    'Chronological event lineup path map for MANZAR 21.0. Discover Joy of Giving, Orientation, Mangrove Cleanup, Blood Donation, Main Event, CAMP, and Beach Cleanup. Dates TBA.',
  openGraph: {
    title: 'Festival Schedule & Lineup | MANZAR 21.0',
    description:
      'Official chronological path map for MANZAR 21.0 at ICT Mumbai. Explore the full journey from pre-fest drives to the star main events.',
  },
};

export default function SchedulePage() {
  return (
    <main className="min-h-screen bg-black text-white pt-24 md:pt-32 relative selection:bg-amber-400 selection:text-black">
      <ScheduleChronologyMap />
    </main>
  );
}
