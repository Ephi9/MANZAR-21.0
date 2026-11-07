import Link from 'next/link';
import Image from 'next/image';

export function AboutPreview() {
  return (
    <section className="py-24 px-4 md:px-8 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            MANZAR is not just an event—it&apos;s an <span className="text-orange-400 italic">experience.</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-xl leading-relaxed">
            Since its inception, MANZAR has grown to become a beacon of cultural, technical, and artistic brilliance at the Institute of Chemical Technology, Mumbai. Join us for 21.0 as we push boundaries and create memories.
          </p>
          <Link href="/about" className="inline-block mt-4 text-orange-400 font-medium hover:underline underline-offset-4">
            Discover our story
          </Link>
        </div>
        <div className="flex-1 relative aspect-square md:aspect-[4/3] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 group shadow-2xl">
          <Image
            src="/images/ict-mumbai-concert.jpg"
            alt="ICT Mumbai Live Concert at MANZAR"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="backdrop-blur-md bg-black/50 border border-white/15 px-6 py-4 rounded-xl shadow-2xl">
              <span className="block text-2xl sm:text-3xl font-extrabold tracking-widest text-white font-heading">
                ICT MUMBAI
              </span>
              <span className="block text-xs uppercase tracking-widest text-zinc-300 font-mono mt-1">
                Where Legacy Meets Innovation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
