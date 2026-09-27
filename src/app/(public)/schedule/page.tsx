import { Metadata } from 'next';
import { RevealingChronologyMap } from '@/features/schedule/components/RevealingChronologyMap';

export const metadata: Metadata = {
  title: 'Festival Chronology | MANZAR 21.0 ICT Mumbai',
  description:
    'Interactive peaks and valleys chronology line path map for MANZAR 21.0. Discover Joy of Giving, Orientation, Mangrove Cleanup, Main Event, CAMP, and Beach Cleanup.',
};

export default function SchedulePage() {
  return (
    <main className="h-screen max-h-screen overflow-hidden bg-black text-white pt-14 sm:pt-16 flex flex-col relative selection:bg-amber-400 selection:text-black">
      <RevealingChronologyMap />
    </main>
  );
}
