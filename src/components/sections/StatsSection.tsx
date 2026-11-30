import { StatsGridAnimated, type StatMetricItem } from './StatsGridAnimated';

export async function StatsSection() {
  const statItems: StatMetricItem[] = [
    { label: 'Events', value: 25, suffix: '+' },
    { label: 'Registrations', value: 50000, suffix: '+' },
    { label: 'Participants', value: 10, suffix: 'k+' },
    { label: 'Memories', value: 1000000, suffix: '+' },
  ];

  return (
    <section className="py-24 px-4 bg-zinc-950 border-y border-zinc-900 relative overflow-hidden">
      <StatsGridAnimated items={statItems} />
    </section>
  );
}
