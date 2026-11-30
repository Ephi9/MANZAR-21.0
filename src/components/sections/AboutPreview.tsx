import Link from 'next/link';
import Image from 'next/image';
import {
  HudCornerBrackets,
  SectionEntrance,
} from '@/components/animations/AaaMotionPrimitives';

export function AboutPreview() {
  return (
    <section className="py-24 px-4 md:px-8 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left: Smooth Narrative Reveal */}
        <SectionEntrance variant="glitch-lock" className="flex-1 space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            MANZAR is not just an event—it&apos;s an{' '}
            <span className="text-orange-400 italic">experience.</span>
          </h2>

          <p className="text-lg text-zinc-400 max-w-xl leading-relaxed">
            Since its inception, MANZAR has grown to become a beacon of cultural, technical, and artistic brilliance at the Institute of Chemical Technology, Mumbai. Join us for 21.0 as we push boundaries and create memories.
          </p>

          <Link
            href="/about"
            className="group inline-flex items-center gap-2 mt-4 text-orange-400 font-medium hover:text-orange-300 transition-colors"
          >
            <span className="underline underline-offset-4">Discover our story</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </Link>
        </SectionEntrance>

        {/* Right: Dual-Blade Shutter Aperture Viewport */}
        <SectionEntrance variant="shutter" delay={0.12} className="flex-1 w-full">
          <div className="relative aspect-square md:aspect-4/3 w-full rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 group shadow-2xl">
            <HudCornerBrackets colorClass="border-orange-400/50" size={16} />

            {/* Subtle HUD vertical scan beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-orange-400/10 to-transparent animate-hud-scan z-20"
            />

            <Image
              src="/images/ict-mumbai-concert.jpg"
              alt="ICT Mumbai Live Concert at MANZAR"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-black/40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <div className="backdrop-blur-md bg-black/50 border border-white/15 group-hover:border-orange-400/40 px-6 py-4 rounded-xl shadow-2xl transition-all duration-500 group-hover:scale-105">
                <span className="block text-2xl sm:text-3xl font-extrabold tracking-widest text-white font-heading">
                  ICT MUMBAI
                </span>
                <span className="block text-xs uppercase tracking-widest text-zinc-300 font-mono mt-1">
                  Where Legacy Meets Innovation
                </span>
              </div>
            </div>
          </div>
        </SectionEntrance>
      </div>
    </section>
  );
}
