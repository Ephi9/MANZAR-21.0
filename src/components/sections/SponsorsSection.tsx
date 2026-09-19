'use client';

export function SponsorsSection() {
  return (
    <section className="py-24 overflow-hidden bg-black text-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">OUR SPONSORS</h2>
      </div>
      
      <div className="relative flex w-full overflow-hidden bg-zinc-900/50 py-12">
        <div className="animate-marquee whitespace-nowrap flex items-center space-x-12 px-12 group hover:[animation-play-state:paused]">
          {[...Array(10)].map((_, i) => (
            <div key={`s1-${i}`} className="h-16 w-48 bg-zinc-800 rounded-md flex items-center justify-center text-zinc-500 text-xl font-bold">
              SPONSOR {i + 1}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
