import { getEventStats } from '@/features/events/repository';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

export async function StatsSection() {
  const stats = await getEventStats();
  
  const statItems = [
    { label: 'Events', value: stats.totalEvents || 50 },
    { label: 'Registrations', value: stats.totalRegistrations || 15000 },
    { label: 'Participants', value: stats.totalParticipants || 8000 },
    { label: 'Memories', value: 1000000, suffix: '+' }
  ];

  return (
    <section className="py-24 px-4 bg-zinc-950 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
        {statItems.map((stat, idx) => (
          <div key={idx} className="flex flex-col items-center space-y-2">
            <div className="text-3xl sm:text-5xl md:text-7xl font-bold text-white tracking-tighter flex items-center">
              <AnimatedCounter value={stat.value} />
              {stat.suffix && <span>{stat.suffix}</span>}
            </div>
            <div className="text-xs sm:text-sm md:text-base text-zinc-400 uppercase tracking-widest font-medium">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
