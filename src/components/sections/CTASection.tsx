import Link from 'next/link';

export function CTASection() {
  return (
    <section className="py-32 px-4 text-center relative overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-50" />
      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
          Ready to be part of <br/>MANZAR 21.0?
        </h2>
        <p className="text-xl text-zinc-400">Join thousands of others in the biggest cultural fest.</p>
        <div className="pt-8">
          <Link 
            href="/register"
            className="px-12 py-5 bg-white text-black text-lg font-bold rounded-full hover:bg-zinc-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.3)]"
          >
            REGISTER NOW
          </Link>
        </div>
      </div>
    </section>
  );
}
