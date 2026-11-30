import { Metadata } from 'next';
import { RevealingChronologyMap } from '@/features/schedule/components/RevealingChronologyMap';

export const metadata: Metadata = {
  title: 'Festival Schedule | MANZAR 21.0 ICT Mumbai',
  description:
    'Interactive festival schedule map for MANZAR 21.0. Discover Joy of Giving, Orientation, Mangrove Cleanup, Main Event, Camp, and Beach Cleanup.',
};

export default function SchedulePage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-[#F3EDE2] pt-20 sm:pt-24 pb-20 relative selection:bg-[#A06932] selection:text-[#F3EDE2]">
      <RevealingChronologyMap />
    </main>
  );
}
