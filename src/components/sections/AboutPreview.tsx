import Link from 'next/link';

export function AboutPreview() {
  return (
    <section className="py-24 px-4 md:px-8 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            MANZAR is not just an event—it&apos;s an <span className="text-indigo-400 italic">experience.</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-xl leading-relaxed">
            Since its inception, MANZAR has grown to become a beacon of cultural, technical, and artistic brilliance at the Institute of Chemical Technology, Mumbai. Join us for 21.0 as we push boundaries and create memories.
          </p>
          <Link href="/about" className="inline-block mt-4 text-indigo-400 font-medium hover:underline underline-offset-4">
            Discover our story &rarr;
          </Link>
        </div>
        <div className="flex-1 relative aspect-square md:aspect-[4/3] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-transparent mix-blend-overlay" />
          <div className="w-full h-full bg-zinc-800/60 flex flex-col items-center justify-center text-zinc-400 p-8 text-center">
            <span className="text-3xl font-extrabold tracking-widest text-indigo-400 mb-2">ICT MUMBAI</span>
            <span className="text-xs uppercase tracking-widest text-zinc-400">Where Legacy Meets Innovation</span>
          </div>
        </div>
      </div>
    </section>
  );
}
