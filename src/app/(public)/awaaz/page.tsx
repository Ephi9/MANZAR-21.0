import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Heart,
  Droplet,
  HeartHandshake,
  Calendar,
  MapPin,
  ShieldCheck,
  ArrowRight,
  Mail,
  Gift,
  Users,
  Leaf,
  Trees,
  Waves,
  Home,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'AWAAZ - CSR Initiative | MANZAR 21.0 (ICT Mumbai)',
  description:
    'AWAAZ is the flagship Corporate Social Responsibility (CSR) wing of MANZAR 21.0 at ICT Mumbai, driving impactful initiatives like Joy of Giving, Mangrove Cleanup, and Community Outreach.',
};

export default function AwaazPage() {
  const initiatives = [
    {
      id: 'joy-of-giving',
      badge: 'ACTIVE DONATION DRIVE',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      title: 'Joy of Giving (MANZAR 21.0 × RCKCM)',
      slug: 'joy-of-giving',
      image: '/images/joy-of-giving.jpg',
      tagline: 'Spread kindness by donating clothes, books, woolens, and stationery to underprivileged families.',
      date: '28th September – 1st October 2026',
      time: '10:30 AM – 5:30 PM IST',
      venue: 'Godrej Canteen, ICT Mumbai Campus',
      icon: Gift,
      accent: 'emerald',
      itemsTitle: 'Accepted Donation Items',
      items: [
        'Clothes (Clean, gently used or brand new)',
        'Shoes & Footwear (Wearable pairs)',
        'Blankets & Woolens (Warm & sanitized)',
        'Books & Novels (Academic & storybooks)',
        'Stationery Kits (Notebooks, pens, geometry boxes)',
      ],
      ctaText: 'View Joy of Giving Details',
    },
    {
      id: 'mangrove-cleanup',
      badge: 'ENVIRONMENTAL RESTORATION',
      badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
      title: 'Mangrove Ecosystem Cleanup Drive',
      slug: 'mangrove-cleanup',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
      tagline: "Preserving Mumbai's vital coastal mangrove wetlands, extracting non-biodegradable debris, and protecting biodiversity.",
      date: 'Dates To Be Announced (TBA)',
      time: 'Schedule Coming Soon',
      venue: 'Sewri & Mahim Mangrove Belts (Assembly at ICT Gate 1)',
      icon: Trees,
      accent: 'teal',
      itemsTitle: 'Volunteer Support & Provisions',
      items: [
        'Expert briefing by wetland conservationists',
        'Protective gumboots, heavy-duty gloves & grabbers provided',
        'Systematic plastic segregation & municipal recycling dispatch',
        'Official Certificate of Environmental Action for students',
        'Nutritious breakfast and hydration drinks',
      ],
      ctaText: 'View Mangrove Drive Details',
    },
    {
      id: 'beach-cleanup',
      badge: 'MARINE CONSERVATION',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      title: 'Coastal Beach Cleanup Drive',
      slug: 'beach-cleanup-21',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      tagline: 'Protecting Mumbai shores, eliminating micro-plastics from tidal lines, and promoting marine ecological balance.',
      date: 'Dates To Be Announced (TBA)',
      time: 'Schedule Coming Soon',
      venue: 'Dadar & Girgaon Coastline (Assembly at ICT Main Gate)',
      icon: Waves,
      accent: 'cyan',
      itemsTitle: 'Volunteer Provisions & Benefits',
      items: [
        'Organized in coordination with municipal civic bodies',
        'Biodegradable waste bags and protective safety kits',
        'Direct coastal micro-plastic collection along high-tide marks',
        'Certificate of Appreciation & Leadership Credits',
        'Post-cleanup campus breakfast and refreshment pack',
      ],
      ctaText: 'View Beach Drive Details',
    },
    {
      id: 'blood-donation-camp',
      badge: 'FUTURE INITIATIVE (DATES TBA)',
      badgeColor: 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60',
      title: 'Blood & Stem Cell Donation Drive',
      slug: 'blood-donation-camp',
      image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=80',
      tagline: 'Every drop counts. Donate blood and register for stem cell matching to support emergency wards and trauma care.',
      date: 'Dates To Be Announced (TBA)',
      time: 'Schedule Coming Soon',
      venue: 'Health Center & Old Quad, ICT Mumbai',
      icon: Droplet,
      accent: 'emerald',
      itemsTitle: 'Donor Benefits & Guarantees',
      items: [
        'Supervised by certified hospital doctors & blood banks',
        'Instant Official Blood Donor Identity Card',
        'Government-recognized Certificate of Appreciation',
        'Free comprehensive health check (Hb, BP, vitals)',
        'Nutritional snacks, fruit juices, and refreshments',
      ],
      ctaText: 'View Blood Drive Details',
    },
  ];

  const pillars = [
    {
      title: 'Ecological Restoration',
      description:
        'Active field missions restoring coastal mangrove wetlands, beaches, and green biodiversity corridors across Mumbai.',
      icon: Trees,
    },
    {
      title: 'Grassroots Compassion',
      description:
        'Mobilizing students, faculty, and citizens to channel essential clothing, books, and winter supplies directly to underserved communities.',
      icon: HeartHandshake,
    },
    {
      title: 'Life-Saving Action',
      description:
        'Partnering with certified health centers to supply critical blood and stem cell matching for emergency medical care.',
      icon: Droplet,
    },
    {
      title: 'Student Leadership',
      description:
        'Empowering ICT Mumbai students to spearhead real-world social change, environmental responsibility, and civic duty.',
      icon: Users,
    },
  ];

  return (
    <div className="relative min-h-screen text-white selection:bg-emerald-500 selection:text-black overflow-hidden">
      {/* ===================== TOP-RIGHT HOME NAVIGATION TO MANZAR ===================== */}
      <div className="fixed top-5 right-5 sm:top-6 sm:right-8 z-50">
        <Link
          href="/"
          aria-label="Return to MANZAR Home"
          className="flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-black/85 hover:bg-black border border-emerald-500/50 hover:border-emerald-400 text-white shadow-xl shadow-black/60 hover:scale-105 active:scale-95 transition-all backdrop-blur-xl group"
        >
          <Home className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
          <span className="text-xs font-mono font-bold tracking-wider text-emerald-300 group-hover:text-white uppercase">
            MANZAR
          </span>
        </Link>
      </div>

      {/* ===================== DESKTOP: BRIGHT DAYTIME NATURE FOREST THEME ===================== */}
      <div className="hidden md:block fixed inset-0 pointer-events-none z-0">
        {/* High-res bright sunny daytime forest with golden sunbeams through green leaves */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2560&q=85')`,
          }}
        />

        {/* Warm daylight sun-dappled tint for high readability without scary dark shadows */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-[#041a10]/55 to-black/75 backdrop-blur-[1px]" />

        {/* Golden sunbeam & vibrant warm emerald daylight glows */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[850px] h-[550px] bg-amber-400/22 blur-[140px] rounded-full" />
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-emerald-400/18 blur-[150px] rounded-full" />
        <div className="absolute top-1/2 -right-20 w-[650px] h-[650px] bg-lime-400/15 blur-[160px] rounded-full" />
      </div>

      {/* ===================== PHONE UI: NON-PHOTO PREVIOUS EMERALD ATMOSPHERE ===================== */}
      <div className="block md:hidden fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#06110d]">
        {/* Organic deep emerald and teal auroras */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[550px] h-[420px] bg-gradient-to-b from-emerald-600/25 via-emerald-800/15 to-transparent blur-[120px] rounded-full" />
        <div className="absolute top-1/3 -left-32 w-[350px] h-[350px] bg-teal-500/15 blur-[110px] rounded-full" />
        <div className="absolute top-2/3 -right-32 w-[400px] h-[400px] bg-emerald-600/15 blur-[130px] rounded-full" />

        {/* Subtle geometric nature grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d241a25_1px,transparent_1px),linear-gradient(to_bottom,#0d241a25_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 pt-16 sm:pt-20 pb-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto space-y-24">
        {/* ===================== HERO SECTION WITH INVERTED LOGO AT TOP ===================== */}
        <section className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Inverted Awaaz Logo at Top */}
          <div className="relative mx-auto w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-emerald-400/80 shadow-[0_0_50px_rgba(16,185,129,0.45)] bg-black/90 p-3 group hover:scale-105 transition-all duration-300 backdrop-blur-xl">
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src="/awaaz-logo.png"
                alt="AWAAZ Inverted Logo"
                fill
                className="object-contain p-2 filter invert"
                priority
              />
            </div>
            <div className="absolute inset-0 rounded-full border border-emerald-400/30 pointer-events-none animate-pulse" />
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold tracking-widest uppercase shadow-[0_0_25px_rgba(16,185,129,0.2)] backdrop-blur-md">
            <Leaf className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>AWAAZ • CSR INITIATIVE OF MANZAR 21.0</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight leading-[1.05]">
              THE VOICE OF <br />
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-green-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(16,185,129,0.4)]">
                NATURE & COMMUNITY
              </span>
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Beyond the stage lights and musical euphoria of MANZAR lies our purpose: <strong className="text-emerald-300 font-semibold">AWAAZ</strong>.
              A student-powered movement driving environmental restoration, donation campaigns, and life-saving welfare across Mumbai.
            </p>
          </div>

          {/* Quick Action Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#active-initiatives"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-black font-extrabold rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_45px_rgba(16,185,129,0.6)] hover:scale-[1.02] transition-all text-xs uppercase tracking-widest"
            >
              <span>Explore Campaigns</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#csr-desk"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-950/70 hover:bg-emerald-900/70 text-emerald-200 font-bold rounded-2xl border border-emerald-500/40 hover:border-emerald-500/70 transition-all text-xs uppercase tracking-widest backdrop-blur-md"
            >
              <span>Contact CSR Desk</span>
              <Mail className="w-4 h-4 text-emerald-400" />
            </a>
          </div>
        </section>

        {/* ===================== CSR & COMMUNITY DRIVES (OFFICIAL BROCHURE) ===================== */}
        <section className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-emerald-950/60 via-zinc-950/90 to-black border border-emerald-500/40 backdrop-blur-xl space-y-8 shadow-[0_0_50px_rgba(16,185,129,0.15)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-500/20 pb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-widest font-bold">
                <HeartHandshake className="w-4 h-4" />
                <span>The Social Conscience of MANZAR Since 2007</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white font-heading">
                AWAAZ: CSR &amp; Community Drives
              </h2>
              <p className="text-sm text-emerald-100/70 font-medium">
                400–500 dedicated student volunteers making real impact every year
              </p>
            </div>

            <a
              href="#active-initiatives"
              className="px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold uppercase tracking-wider transition-all shrink-0 hover:scale-105 inline-flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              <span>Explore Campaigns &rarr;</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="p-6 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-3 hover:border-emerald-400/60 transition-colors">
              <div className="text-emerald-400 font-mono font-bold text-sm flex items-center gap-1.5">
                <span>🌿</span>
                <span>Environmental Conservation</span>
              </div>
              <p className="leading-relaxed text-zinc-300">
                Pioneered the landmark <strong className="text-white">Elephanta Island Cleanup Drive</strong>, where student volunteers collected and safely segregated over <strong className="text-emerald-300 font-semibold">2 tons of marine debris and plastic waste</strong>. Regular drives continue across Sewri, Mahim, and Dadar coastlines.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-3 hover:border-emerald-400/60 transition-colors">
              <div className="text-emerald-400 font-mono font-bold text-sm flex items-center gap-1.5">
                <span>🩸</span>
                <span>Health &amp; Stem Cell Camps</span>
              </div>
              <p className="leading-relaxed text-zinc-300">
                Organizes annual Blood and Stem Cell Donation Drives in collaboration with <strong className="text-white">JJ Hospital Blood Bank</strong>, MDACS, and registered medical trusts, collecting hundreds of units for emergency care across Mumbai.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-3 hover:border-emerald-400/60 transition-colors">
              <div className="text-emerald-400 font-mono font-bold text-sm flex items-center gap-1.5">
                <span>💛</span>
                <span>Joy of Giving &amp; Partner NGOs</span>
              </div>
              <p className="leading-relaxed text-zinc-300">
                Mobilizes thousands of clothes, blankets, stationery, and books through campus drives. Proud collaborations include <strong className="text-white">Me2Green NGO, Manav Sena Sangh, Aashansh, and Smile Foundation</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* ===================== ACTIVE INITIATIVES ===================== */}
        <section id="active-initiatives" className="space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-emerald-400 uppercase flex items-center justify-center gap-1.5">
              <Trees className="w-4 h-4" />
              <span>Current Social Campaigns</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white">
              AWAAZ INITIATIVES
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/70">
              Join hands with our campus drives. Every small act of participation creates lasting ripples across nature and society.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {initiatives.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between rounded-3xl border border-emerald-500/40 bg-gradient-to-br from-zinc-950/80 via-[#042216]/75 to-zinc-950/90 p-6 sm:p-7 shadow-[0_0_45px_rgba(16,185,129,0.15)] hover:border-emerald-400/70 transition-all duration-300 backdrop-blur-xl"
              >
                <div>
                  {/* Media / Flyer preview */}
                  <div className="relative w-full h-60 sm:h-72 rounded-2xl overflow-hidden shadow-xl border border-emerald-500/30 group-hover:scale-[1.01] transition-transform duration-500 bg-emerald-950/40 mb-6">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-black/80 text-emerald-300 border border-emerald-500/40 backdrop-blur-md">
                        Official MANZAR 21.0 Drive
                      </span>
                    </div>
                  </div>

                  {/* Header & Badges */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${item.badgeColor}`}
                      >
                        {item.badge}
                      </span>
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        Open
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-white tracking-tight leading-tight">
                      {item.title}
                    </h3>

                    <p className="text-emerald-100/80 text-xs sm:text-sm leading-relaxed">
                      {item.tagline}
                    </p>
                  </div>

                  {/* Logistics Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 mt-4 border-y border-emerald-500/20 text-xs">
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-emerald-200/60 font-mono block">
                          Date &amp; Schedule
                        </span>
                        <span className="font-bold text-white text-xs">{item.date}</span>
                        <span className="text-[11px] text-emerald-200/70 block mt-0.5">{item.time}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-emerald-200/60 font-mono block">
                          Location
                        </span>
                        <span className="font-bold text-white text-xs">{item.venue}</span>
                        <span className="text-[11px] text-emerald-200/70 block mt-0.5">Matunga, Mumbai</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Only Details CTA - No registrations */}
                <div className="pt-4">
                  <Link
                    href={`/events/${item.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold rounded-xl shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(16,185,129,0.45)] transition-all text-xs uppercase tracking-wider group"
                  >
                    <span>{item.ctaText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== PILLARS OF PHILOSOPHY ===================== */}
        <section className="space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-emerald-400 uppercase">
              Core Principles
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white">
              FOUNDATIONAL PILLARS
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/70">
              The four guiding commitments behind every AWAAZ initiative at ICT Mumbai.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, i) => {
              const PIcon = pillar.icon;
              return (
                <div
                  key={i}
                  className="p-8 rounded-3xl bg-gradient-to-b from-zinc-950/75 via-[#042216]/70 to-zinc-950/85 border border-emerald-500/30 hover:border-emerald-400/60 transition-all space-y-4 group hover:-translate-y-1 backdrop-blur-xl shadow-xl"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all">
                    <PIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white font-heading">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-emerald-100/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===================== CSR COORDINATION DESK ===================== */}
        <section id="csr-desk" className="relative rounded-3xl border border-emerald-500/40 bg-gradient-to-r from-zinc-950/80 via-[#042015]/75 to-zinc-950/85 p-8 sm:p-12 overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.18)] backdrop-blur-xl">
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-emerald-400 uppercase">
                Direct Coordination Desk
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
                CONNECT WITH CSR
              </h2>
              <p className="text-sm sm:text-base text-emerald-100/80 max-w-xl leading-relaxed">
                Have donation inquiries, NGO collaboration proposals, or want to volunteer with the CSR cell?
                Reach out to the team directly or visit our campus desk at the Student Welfare Office.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 text-sm">
                <div className="p-4 rounded-2xl bg-black/60 border border-emerald-500/25 backdrop-blur-md">
                  <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-mono block">
                    Coordination Lead
                  </span>
                  <span className="font-extrabold text-white text-base block mt-0.5">CSR Secretary</span>
                  <span className="text-xs text-emerald-200/70 block">MANZAR 21.0 Committee</span>
                </div>

                <div className="p-4 rounded-2xl bg-black/60 border border-emerald-500/25 backdrop-blur-md">
                  <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-mono block">
                    Campus Location
                  </span>
                  <span className="font-bold text-white block mt-0.5">Institute of Chemical Technology</span>
                  <span className="text-xs text-emerald-200/70 block">Matunga, Mumbai – 400019</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4 bg-emerald-950/70 p-6 sm:p-8 rounded-2xl border border-emerald-500/35 backdrop-blur-xl">
              <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>Contact Channels</span>
              </h3>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-xs text-emerald-200/70 block">Official Email</span>
                  <a
                    href="mailto:manzarsecretary.ta@ictmumbai.edu.in"
                    className="font-mono text-emerald-300 hover:text-white transition-colors font-bold break-all"
                  >
                    manzarsecretary.ta@ictmumbai.edu.in
                  </a>
                </div>

                <div className="pt-2 border-t border-emerald-500/25 space-y-1">
                  <span className="text-xs text-emerald-200/70 block">MANZAR Secretaries / Helpline</span>
                  <div className="flex flex-col gap-1 text-xs sm:text-sm font-mono text-emerald-300">
                    <a href="tel:9699270554" className="hover:text-white transition-colors">
                      Shreeya Giripunje: +91 96992 70554
                    </a>
                    <a href="tel:6006014704" className="hover:text-white transition-colors">
                      Arnav Gupta: +91 60060 14704
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="mailto:manzarsecretary.ta@ictmumbai.edu.in?subject=CSR%20Initiative%20Inquiry%20-%20MANZAR%2021.0"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold rounded-xl transition-all text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(16,185,129,0.35)]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send An Email</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
