export const metadata = {
  title: 'Schedule | MANZAR 21.0',
};

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-black text-white pt-32 flex flex-col items-center justify-center px-4">
      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-center">FESTIVAL SCHEDULE</h1>
      <p className="text-xl text-zinc-400">The detailed timeline is being curated. Check back soon!</p>
      <div className="mt-12 w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
    </div>
  );
}
