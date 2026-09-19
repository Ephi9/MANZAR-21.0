import os

base_dir = r"C:\Users\rohit\.gemini\antigravity\scratch\manzar"

files = {
    "src/app/(public)/layout.tsx": """import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { getCurrentUser } from '@/features/auth/service';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let user = null;
  try {
    user = await getCurrentUser();
  } catch (error) {
    console.error("Failed to fetch user in layout:", error);
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar user={user} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
""",

    "src/app/(public)/page.tsx": """import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { EventsPreview } from '@/components/sections/EventsPreview';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { StatsSection } from '@/components/sections/StatsSection';
import { SponsorsSection } from '@/components/sections/SponsorsSection';
import { CTASection } from '@/components/sections/CTASection';

const HeroSection = dynamic(() => import('@/components/sections/HeroSection').then(mod => mod.HeroSection), {
  ssr: false,
});

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <HeroSection />
      
      <Suspense fallback={<div className="h-96 flex items-center justify-center">Loading Events...</div>}>
        <EventsPreview />
      </Suspense>

      <AboutPreview />
      
      <Suspense fallback={<div className="h-64 flex items-center justify-center">Loading Stats...</div>}>
        <StatsSection />
      </Suspense>

      <SponsorsSection />
      <CTASection />
    </div>
  );
}
""",

    "src/components/sections/HeroSection.tsx": """'use client';
import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { MagneticWrapper } from '@/components/ui/MagneticWrapper';
import { MaskedTextReveal } from '@/components/ui/MaskedTextReveal';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    mouseX.set(x * 50);
    mouseY.set(y * 50);
  }

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-black text-white"
    >
      {/* Background Gradient */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-40 blur-3xl rounded-full"
        style={{
          background: 'radial-gradient(circle at center, var(--manzar-primary) 0%, transparent 60%)',
          x: springX,
          y: springY,
          scale: 1.5
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <h1 className="text-8xl md:text-[12rem] font-bold leading-none tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-2">
          MANZAR
        </h1>
        <h2 className="text-4xl md:text-6xl font-medium tracking-wide text-white/80 mb-6">
          21.0
        </h2>
        
        <div className="text-xl md:text-2xl text-white/90 mb-4 font-light">
          <MaskedTextReveal text="Where moments become memories" />
        </div>
        
        <p className="text-sm md:text-base text-white/50 uppercase tracking-widest mb-12">
          Institute of Chemical Technology, Mumbai
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <MagneticWrapper>
            <Link 
              href="/events"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold tracking-wide hover:bg-primary/90 transition-colors"
            >
              EXPLORE EVENTS
            </Link>
          </MagneticWrapper>
          <MagneticWrapper>
            <Link 
              href="#events-section"
              className="px-8 py-4 border border-white/20 text-white rounded-full font-semibold tracking-wide hover:bg-white/5 transition-colors"
            >
              ENTER MANZAR
            </Link>
          </MagneticWrapper>
        </div>
      </div>

      <div className="absolute bottom-10 animate-bounce text-white/50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
""",

    "src/components/ui/MagneticWrapper.tsx": """'use client';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function MagneticWrapper({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.1, y: middleY * 0.1 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
}
""",

    "src/components/ui/MaskedTextReveal.tsx": """'use client';
import { motion } from 'framer-motion';

export function MaskedTextReveal({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <div className="flex flex-wrap justify-center overflow-hidden">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: i * 0.1,
            duration: 0.8,
            ease: [0.33, 1, 0.68, 1],
          }}
          className="mr-2 inline-block"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}
""",

    "src/components/sections/EventsPreview.tsx": """import { getPublishedEvents } from '@/features/events/repository';
import { EventPreviewCard } from '@/components/events/EventPreviewCard';
import Link from 'next/link';

export async function EventsPreview() {
  const events = await getPublishedEvents({ limit: 6 });

  return (
    <section id="events-section" className="py-24 px-4 md:px-8 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">EVENT UNIVERSE</h2>
          <p className="text-xl text-zinc-400">Discover what awaits you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.length > 0 ? (
            events.map((event: any) => (
              <EventPreviewCard key={event.id} event={event} />
            ))
          ) : (
            <div className="col-span-full text-center text-zinc-500 py-12">
              No events found. Stay tuned!
            </div>
          )}
        </div>

        <div className="mt-16 text-center">
          <Link 
            href="/events"
            className="inline-block px-8 py-4 border border-zinc-700 hover:border-zinc-500 rounded-full transition-colors font-medium tracking-wide"
          >
            View All Events
          </Link>
        </div>
      </div>
    </section>
  );
}
""",

    "src/components/events/EventPreviewCard.tsx": """'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface EventProps {
  event: any;
}

export function EventPreviewCard({ event }: EventProps) {
  const { title, slug, category, date, venue, registrationStatus, imageUrl } = event;

  return (
    <Link href={`/events/${slug}`}>
      <motion.div 
        whileHover={{ scale: 1.02, y: -5 }}
        whileTap={{ scale: 0.98 }}
        className="group relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 h-96 flex flex-col justify-end p-6"
      >
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{
            backgroundImage: imageUrl ? `url(${imageUrl})` : 'linear-gradient(to bottom right, var(--manzar-primary), #000)',
            opacity: imageUrl ? 0.6 : 1
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="relative z-10 flex flex-col gap-2">
          {category && (
            <span className="text-xs font-semibold px-2 py-1 bg-white/10 backdrop-blur-md w-fit rounded text-zinc-300">
              {category.name}
            </span>
          )}
          <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{title}</h3>
          
          <div className="text-sm text-zinc-400 flex flex-col gap-1 mt-2">
            <span>📅 {date ? new Date(date).toLocaleDateString() : 'TBA'}</span>
            <span>📍 {venue || 'TBA'}</span>
          </div>

          <div className="mt-4">
            <span className={`text-xs font-bold uppercase tracking-wider ${
              registrationStatus === 'OPEN' ? 'text-green-400' : 
              registrationStatus === 'CLOSED' ? 'text-red-400' : 'text-yellow-400'
            }`}>
              {registrationStatus}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
""",

    "src/components/sections/AboutPreview.tsx": """import Link from 'next/link';

export function AboutPreview() {
  return (
    <section className="py-24 px-4 md:px-8 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            MANZAR is not just an event—it's an <span className="text-primary italic">experience.</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-xl leading-relaxed">
            Since its inception, MANZAR has grown to become a beacon of cultural, technical, and artistic brilliance at the Institute of Chemical Technology, Mumbai. Join us for 21.0 as we push boundaries and create memories.
          </p>
          <Link href="/about" className="inline-block mt-4 text-primary font-medium hover:underline underline-offset-4">
            Discover our story &rarr;
          </Link>
        </div>
        <div className="flex-1 relative aspect-square md:aspect-[4/3] w-full rounded-2xl overflow-hidden bg-zinc-900">
           <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay" />
           <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-600">
              [Image Placeholder]
           </div>
        </div>
      </div>
    </section>
  );
}
""",

    "src/components/sections/StatsSection.tsx": """import { getEventStats } from '@/features/events/repository';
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
            <div className="text-5xl md:text-7xl font-bold text-white tracking-tighter flex items-center">
              <AnimatedCounter value={stat.value} />
              {stat.suffix && <span>{stat.suffix}</span>}
            </div>
            <div className="text-sm md:text-base text-zinc-400 uppercase tracking-widest font-medium">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
""",

    "src/components/ui/AnimatedCounter.tsx": """'use client';
import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

export function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      if (start === end) return;

      const duration = 2000;
      let startTime: number | null = null;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        
        setCount(Math.floor(easeOutQuart * end));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [value, isInView]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}
""",

    "src/components/sections/SponsorsSection.tsx": """'use client';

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
""",

    "src/components/sections/CTASection.tsx": """import Link from 'next/link';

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
""",

    "src/app/(public)/events/page.tsx": """import { getPublishedEvents, getEventCategories } from '@/features/events/repository';
import { EventsPageClient } from '@/features/events/components/EventsPageClient';

export const metadata = {
  title: 'Events | MANZAR 21.0',
  description: 'Explore the events at MANZAR 21.0',
};

export default async function EventsPage() {
  const [events, categories] = await Promise.all([
    getPublishedEvents(),
    getEventCategories()
  ]);

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-12">
          EVENT <span className="text-zinc-500">UNIVERSE</span>
        </h1>
        
        <EventsPageClient 
          initialEvents={events} 
          categories={categories} 
        />
      </div>
    </div>
  );
}
""",

    "src/features/events/components/EventsPageClient.tsx": """'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EventPreviewCard } from '@/components/events/EventPreviewCard';

interface Props {
  initialEvents: any[];
  categories: any[];
}

export function EventsPageClient({ initialEvents, categories }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = useMemo(() => {
    return initialEvents.filter((event) => {
      const matchesCategory = activeCategory === 'all' || event.categoryId === activeCategory;
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [initialEvents, activeCategory, searchQuery]);

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === 'all' ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat.id ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="w-full md:w-auto relative">
          <input
            type="text"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-64 bg-zinc-900 border border-zinc-800 rounded-full px-5 py-2.5 text-sm text-white focus:outline-none focus:border-zinc-500 transition-colors"
          />
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[50vh]">
        <AnimatePresence mode="popLayout">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <EventPreviewCard event={event} />
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full flex items-center justify-center h-64 text-zinc-500 text-lg"
            >
              No events found.
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
""",

    "src/app/(public)/events/[slug]/page.tsx": """import { notFound } from 'next/navigation';
import { getEventBySlug } from '@/features/events/repository';
import { EventDetailPage } from '@/features/events/components/EventDetailPage';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const event = await getEventBySlug(params.slug);
  if (!event) return { title: 'Event Not Found' };
  
  return {
    title: `${event.title} | MANZAR 21.0`,
    description: event.description,
  };
}

export default async function EventPage({ params }: { params: { slug: string } }) {
  const event = await getEventBySlug(params.slug);
  
  if (!event) {
    notFound();
  }

  return <EventDetailPage event={event} />;
}
""",

    "src/features/events/components/EventDetailPage.tsx": """'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface Props {
  event: any;
}

export function EventDetailPage({ event }: Props) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      <div className="relative h-[60vh] min-h-[400px] w-full bg-zinc-900 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: event.imageUrl ? `url(${event.imageUrl})` : 'linear-gradient(to bottom right, var(--manzar-primary), #000)',
            opacity: 0.5
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        
        <div className="absolute top-24 left-4 md:left-8 z-20">
          <Link href="/events" className="inline-flex items-center text-sm text-zinc-300 hover:text-white transition-colors">
            &larr; Back to Events
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {event.category && (
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-semibold mb-4 text-white">
                {event.category.name}
              </span>
            )}
            <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-4">{event.title}</h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4 border-b border-zinc-800 pb-2">About the Event</h2>
            <div className="prose prose-invert max-w-none text-zinc-300 leading-relaxed">
              {event.description || 'No description provided.'}
            </div>
          </section>

          {event.rules && (
            <section>
              <h2 className="text-2xl font-bold mb-4 border-b border-zinc-800 pb-2">Rules & Guidelines</h2>
              <div className="prose prose-invert max-w-none text-zinc-300 whitespace-pre-wrap">
                {event.rules}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-zinc-500 mb-1">Date</p>
                <p className="font-semibold text-white">{event.date ? new Date(event.date).toLocaleDateString() : 'TBA'}</p>
              </div>
              <div>
                <p className="text-zinc-500 mb-1">Time</p>
                <p className="font-semibold text-white">{event.time || 'TBA'}</p>
              </div>
              <div>
                <p className="text-zinc-500 mb-1">Venue</p>
                <p className="font-semibold text-white">{event.venue || 'TBA'}</p>
              </div>
              <div>
                <p className="text-zinc-500 mb-1">Registration Fee</p>
                <p className="font-semibold text-white">{event.fee ? formatCurrency(event.fee) : 'Free'}</p>
              </div>
              <div>
                <p className="text-zinc-500 mb-1">Capacity</p>
                <p className="font-semibold text-white">{event.capacity || 'Unlimited'}</p>
              </div>
              <div>
                <p className="text-zinc-500 mb-1">Status</p>
                <p className={`font-bold ${event.registrationStatus === 'OPEN' ? 'text-green-400' : 'text-red-400'}`}>
                  {event.registrationStatus || 'TBA'}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-800">
              {event.registrationStatus === 'OPEN' ? (
                <Link
                  href={`/dashboard/register/${event.slug}`}
                  className="block w-full py-4 bg-white text-black text-center font-bold rounded-xl hover:bg-zinc-200 transition-colors"
                >
                  REGISTER NOW
                </Link>
              ) : (
                <button
                  disabled
                  className="block w-full py-4 bg-zinc-800 text-zinc-500 text-center font-bold rounded-xl cursor-not-allowed"
                >
                  REGISTRATION CLOSED
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
""",

    "src/app/(public)/about/page.tsx": """export const metadata = {
  title: 'About | MANZAR 21.0',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="text-center space-y-6">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">ABOUT MANZAR</h1>
          <p className="text-xl md:text-2xl text-zinc-400">The legacy of culture, art, and community at ICT Mumbai.</p>
        </header>

        <section className="space-y-6 text-lg text-zinc-300 leading-relaxed">
          <p>
            MANZAR is the annual cultural festival of the Institute of Chemical Technology, Mumbai. 
            Conceived with the vision of providing a platform for students to showcase their talents, 
            MANZAR has evolved into one of the most anticipated college festivals in the city.
          </p>
          <p>
            With its 21st edition, MANZAR 21.0 promises to be bigger, bolder, and more vibrant. 
            We bring together a confluence of art, music, dance, literature, and technology, 
            creating an immersive experience that leaves a lasting impact.
          </p>
        </section>
      </div>
    </div>
  );
}
""",

    "src/app/(public)/schedule/page.tsx": """export const metadata = {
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
""",

    "src/app/(public)/gallery/page.tsx": """export const metadata = {
  title: 'Gallery | MANZAR 21.0',
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-black text-white pt-32 flex flex-col items-center justify-center px-4">
      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-center">GALLERY</h1>
      <p className="text-xl text-zinc-400">Glimpses of past memories are being developed.</p>
      <div className="mt-12 w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
    </div>
  );
}
""",

    "src/features/events/repository.ts": """import { prisma } from '@/lib/prisma';

export async function getPublishedEvents(options?: { categoryId?: string, search?: string, limit?: number }) {
  try {
    const where: any = { published: true };
    if (options?.categoryId) where.categoryId = options.categoryId;
    if (options?.search) where.title = { contains: options.search, mode: 'insensitive' };

    const events = await prisma.event.findMany({
      where,
      include: { category: true },
      take: options?.limit,
      orderBy: { date: 'asc' }
    });
    return events;
  } catch (error) {
    console.error("Failed to fetch events", error);
    return [];
  }
}

export async function getEventBySlug(slug: string) {
  try {
    const event = await prisma.event.findUnique({
      where: { slug },
      include: { category: true }
    });
    return event;
  } catch (error) {
    console.error("Failed to fetch event", error);
    return null;
  }
}

export async function getEventCategories() {
  try {
    return await prisma.category.findMany({
      orderBy: { name: 'asc' }
    });
  } catch (error) {
    console.error("Failed to fetch categories", error);
    return [];
  }
}

export async function getEventStats() {
  try {
    const [totalEvents, totalRegistrations, totalUsers] = await Promise.all([
      prisma.event.count({ where: { published: true } }),
      prisma.registration.count(),
      prisma.user.count()
    ]);
    
    return {
      totalEvents,
      totalRegistrations,
      totalParticipants: totalUsers
    };
  } catch (error) {
    return { totalEvents: 0, totalRegistrations: 0, totalParticipants: 0 };
  }
}
""",

    "src/features/events/service.ts": """import { prisma } from '@/lib/prisma';

export function isRegistrationOpen(event: any) {
  if (event.registrationStatus !== 'OPEN') return false;
  if (event.deadline && new Date() > new Date(event.deadline)) return false;
  
  return true;
}

export function getRemainingCapacity(event: any) {
  if (!event.capacity) return Infinity;
  const sold = event._count?.registrations || 0;
  return Math.max(0, event.capacity - sold);
}

export async function canUserRegister(userId: string, eventId: string) {
  const existing = await prisma.registration.findFirst({
    where: { userId, eventId }
  });
  
  return !existing;
}
"""
}

for rel_path, content in files.items():
    full_path = os.path.join(base_dir, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)

print("All files created successfully.")
