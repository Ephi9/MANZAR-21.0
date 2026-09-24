import { Metadata } from 'next';
import Link from 'next/link';
import {
  Heart,
  Droplet,
  HeartHandshake,
  Calendar,
  MapPin,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Mail,
  CheckCircle2,
  Gift,
  Users,
  Leaf,
  Trees,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'AWAAZ - CSR Initiative | MANZAR 21.0 (ICT Mumbai)',
  description:
    'AWAAZ is the flagship Corporate Social Responsibility (CSR) wing of MANZAR 21.0 at ICT Mumbai, driving impactful initiatives like Joy of Giving and Blood Donation Camp.',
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
      tagline: 'Spread kindness by donating what you have to those in genuine need.',
      date: '28th September – 1st October 2026',
      time: '10:30 AM – 5:30 PM IST',
      venue: 'Godrej Canteen, ICT Mumbai Campus',
      icon: Gift,
      accent: 'emerald',
      itemsTitle: 'Accepted Donation Items',
      items: [
        'Clothes (Clean, gently used or brand new)',
        'Shoes & Footwear (Pairs in wearable shape)',
        'Blankets & Woolens (Warm & sanitised)',
        'Books & Novels (Academic & storybooks)',
        'Stationery Kits (Pens, notebooks, geometry boxes)',
      ],
      ctaText: 'View Joy of Giving Details',
      registerText: 'Donate / Register',
    },
    {
      id: 'blood-donation-camp',
      badge: 'ANNUAL HEALTHCARE & STEM CELL DRIVE',
      badgeColor: 'bg-red-500/20 text-red-300 border-red-500/40',
      title: 'Blood & Stem Cell Donation Drive (AWAAZ Initiative)',
      slug: 'blood-donation-camp',
      image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=80',
      tagline: 'Every drop counts. Donate blood and register for stem cell matching to save lives across emergency wards.',
      date: 'Upcoming Drive / October 2026',
      time: '09:30 AM – 04:30 PM IST',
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
      registerText: 'Pre-Register as Donor',
    },
    {
      id: 'mangrove-cleanup',
      badge: 'ENVIRONMENTAL RESTORATION',
      badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
      title: 'Mangrove Ecosystem Cleanup Drive (AWAAZ × Green Warriors)',
      slug: 'mangrove-cleanup',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
      tagline: "Preserving Mumbai's vital coastal mangrove wetlands, removing non-biodegradables, and restoring biodiversity.",
      date: 'October 2026 (Weekend Drive)',
      time: '07:00 AM – 11:00 AM IST',
      venue: 'Sewri & Mahim Mangrove Wetlands (Assembly at ICT Gate 1)',
      icon: Trees,
      accent: 'teal',
      itemsTitle: 'Volunteer Support & Provisions',
      items: [
        'Expert environmental briefing by wetland ecologists',
        'Protective boots, heavy-duty gloves, and grabbers provided',
        'Systematic plastic segregation & waste recycling dispatch',
        'Official Certificate of Environmental Action for students',
        'Nutritious breakfast and hydration energy drinks',
      ],
      ctaText: 'View Mangrove Drive Details',
      registerText: 'Join Volunteer Crew',
    },
    {
      id: 'beach-cleanup',
      badge: 'MARINE CONSERVATION',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      title: 'Coastal Beach Cleanup Drive (AWAAZ Initiative)',
      slug: 'beach-cleanup-21',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      tagline: 'Protecting Mumbai shores, eliminating micro-plastics, and raising marine ecological awareness.',
      date: 'November 2026 (Sunday Morning)',
      time: '06:30 AM – 10:00 AM IST',
      venue: 'Dadar Chowpatty Coastline (Assembly at ICT Main Gate)',
      icon: Leaf,
      accent: 'cyan',
      itemsTitle: 'Volunteer Provisions & Benefits',
      items: [
        'Organized in coordination with local civic bodies',
        'Biodegradable trash sacks and protective safety kits',
        'Direct micro-plastic removal from tide lines',
        'Certificate of Appreciation & Leadership Credits',
        'Post-cleanup campus breakfast and refreshment pack',
      ],
      ctaText: 'View Beach Drive Details',
      registerText: 'Register as Volunteer',
    },
  ];

  const pillars = [
    {
      title: 'Grassroots Compassion',
      description:
        'Mobilizing college students, faculty, and citizens to channel essential goods directly to underprivileged communities and shelters.',
      icon: HeartHandshake,
    },
    {
      title: 'Life-Saving Health Support',
      description:
        'Partnering with certified blood banks to maintain critical blood reserves for surgeries, thalassemia patients, and trauma care.',
      icon: Droplet,
    },
    {
      title: 'Dignity & Transparency',
      description:
        'Every donated article and blood unit is thoroughly cataloged, tracked, and delivered with unconditional dignity.',
      icon: ShieldCheck,
    },
    {
      title: 'Student Volunteer Leadership',
      description:
        'Empowering the youth of ICT Mumbai to step outside lecture halls and actively champion tangible societal impact.',
      icon: Users,
    },
  ];

  const stats = [
    { value: '2,500+', label: 'Articles Donated', sub: 'Clothes, blankets & books' },
    { value: '650+', label: 'Blood Units Donated', sub: 'Lives touched & saved' },
    { value: '1,200+', label: 'Active Volunteers', sub: 'ICTians & campus partners' },
    { value: '100%', label: 'Grassroots Reach', sub: 'Direct delivery without middlemen' },
  ];

  return (
    <div className="relative min-h-screen text-white selection:bg-emerald-500 selection:text-black overflow-hidden">
      {/* ===================== NATURE BACKGROUND & ATMOSPHERE ===================== */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* High-res misty green forest nature wallpaper */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=2400&q=85')`,
          }}
        />

        {/* Deep emerald nature tint overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020a06]/92 via-[#04140e]/88 to-[#020805]/96" />

        {/* Organic green light beams & ambient glows */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[550px] bg-emerald-500/20 blur-[150px] rounded-full" />
        <div className="absolute top-1/3 -left-40 w-[550px] h-[550px] bg-teal-600/15 blur-[160px] rounded-full" />
        <div className="absolute top-2/3 -right-40 w-[600px] h-[600px] bg-emerald-600/15 blur-[170px] rounded-full" />

        {/* Subtle nature grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98108_1px,transparent_1px),linear-gradient(to_bottom,#10b98108_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 pt-32 pb-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto space-y-28">
        {/* ===================== HERO SECTION ===================== */}
        <section className="text-center space-y-8 max-w-4xl mx-auto pt-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold tracking-widest uppercase shadow-[0_0_25px_rgba(16,185,129,0.25)] backdrop-blur-md">
            <Leaf className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>AWAAZ • CSR INITIATIVE OF MANZAR 21.0</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black font-heading tracking-tight leading-[0.95]">
              THE VOICE OF <br />
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-green-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(16,185,129,0.4)]">
                EMPATHY & ACTION
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-emerald-100/80 max-w-2xl mx-auto font-sans leading-relaxed pt-2">
              Beyond the lights, music, and spectacles of MANZAR lies our heart: <strong className="text-emerald-300 font-semibold">AWAAZ</strong>.
              A student-led movement translating festive spirit into tangible kindness, medical aid, and community welfare for ICT Mumbai and beyond.
            </p>
          </div>

          {/* Quick CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#active-initiatives"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-black font-extrabold rounded-2xl shadow-[0_0_35px_rgba(16,185,129,0.4)] hover:shadow-[0_0_50px_rgba(16,185,129,0.6)] hover:scale-[1.02] transition-all text-xs uppercase tracking-widest"
            >
              <span>Explore Active Initiatives</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact-awaaz"
              className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-950/70 hover:bg-emerald-900/70 text-emerald-200 font-bold rounded-2xl border border-emerald-500/40 hover:border-emerald-500/70 transition-all text-xs uppercase tracking-widest backdrop-blur-md"
            >
              <span>Contact Awaaz Desk</span>
              <Mail className="w-4 h-4 text-emerald-400" />
            </a>
          </div>
        </section>

        {/* ===================== STATS BAR ===================== */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-gradient-to-b from-emerald-950/60 to-black/80 border border-emerald-500/30 backdrop-blur-md text-center hover:border-emerald-400/50 transition-colors shadow-[0_4px_30px_rgba(0,0,0,0.7)]"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-black font-mono text-emerald-300 mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-white tracking-wide">{stat.label}</div>
              <div className="text-xs text-emerald-200/60 mt-1">{stat.sub}</div>
            </div>
          ))}
        </section>

        {/* ===================== ACTIVE INITIATIVES ===================== */}
        <section id="active-initiatives" className="space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-emerald-400 uppercase flex items-center justify-center gap-1.5">
              <Trees className="w-4 h-4" />
              <span>Current Social Campaigns</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white">
              AWAAZ INITIATIVES
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/70">
              Join hands with our active campus drives. Every small act of participation creates ripple effects across society.
            </p>
          </div>

          <div className="space-y-12">
            {initiatives.map((item) => {
              return (
                <div
                  key={item.id}
                  className="group relative rounded-3xl border border-emerald-500/35 bg-gradient-to-br from-[#061a12]/85 via-[#03130c]/90 to-black/90 p-6 sm:p-10 shadow-[0_0_60px_rgba(16,185,129,0.15)] hover:border-emerald-400/60 transition-all duration-300 backdrop-blur-xl"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Media / Flyer preview */}
                    <div className="lg:col-span-5 flex justify-center">
                      <div className="relative w-full max-w-[340px] rounded-2xl overflow-hidden shadow-2xl border border-emerald-500/30 group-hover:scale-[1.02] transition-transform duration-500 bg-emerald-950/40">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-auto object-cover max-h-[460px]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/80 text-emerald-300 border border-emerald-500/40 backdrop-blur-md">
                            Official MANZAR 21.0 Drive
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider border ${item.badgeColor}`}
                          >
                            {item.badge}
                          </span>
                          <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                            100% Free / Open
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
                          {item.title}
                        </h3>

                        <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
                          {item.tagline}
                        </p>
                      </div>

                      {/* Logistics Info */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-emerald-500/25 text-sm">
                        <div className="flex items-start gap-3">
                          <Calendar className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="text-[11px] uppercase tracking-wider text-emerald-200/60 font-mono block">
                              Date &amp; Schedule
                            </span>
                            <span className="font-bold text-white">{item.date}</span>
                            <span className="text-xs text-emerald-200/70 block mt-0.5">{item.time}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="text-[11px] uppercase tracking-wider text-emerald-200/60 font-mono block">
                              Location
                            </span>
                            <span className="font-bold text-white">{item.venue}</span>
                            <span className="text-xs text-emerald-200/70 block mt-0.5">Matunga, Mumbai</span>
                          </div>
                        </div>
                      </div>

                      {/* Items / Guidelines checklist */}
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-emerald-400 uppercase">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{item.itemsTitle}</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-emerald-100/90">
                          {item.items.map((line, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              <span>{line}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CTAs */}
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Link
                          href={`/events/${item.slug}`}
                          className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold rounded-xl shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] transition-all text-xs uppercase tracking-wider"
                        >
                          <span>{item.ctaText}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>

                        <Link
                          href={`/register/${item.slug}`}
                          className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-950/80 hover:bg-emerald-900/80 text-emerald-200 font-bold rounded-xl border border-emerald-500/40 hover:border-emerald-500/70 transition-all text-xs uppercase tracking-wider backdrop-blur-md"
                        >
                          <span>{item.registerText}</span>
                          <Heart className="w-3.5 h-3.5 text-emerald-400" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===================== AWAAZ PILLARS ===================== */}
        <section className="space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-emerald-400 uppercase">
              Our Compass
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white">
              CORE PHILOSOPHY
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/70">
              The four founding pillars that drive all AWAAZ community operations at ICT Mumbai.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, i) => {
              const PIcon = pillar.icon;
              return (
                <div
                  key={i}
                  className="p-8 rounded-3xl bg-gradient-to-b from-[#061a12]/80 to-black/85 border border-emerald-500/25 hover:border-emerald-400/50 transition-all space-y-4 group hover:-translate-y-1 backdrop-blur-xl shadow-xl"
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

        {/* ===================== COORDINATOR & CONTACT CELL ===================== */}
        <section id="contact-awaaz" className="relative rounded-3xl border border-emerald-500/35 bg-gradient-to-r from-[#061c13]/90 via-[#04150e]/95 to-black/90 p-8 sm:p-12 overflow-hidden shadow-[0_0_60px_rgba(16,185,129,0.2)] backdrop-blur-xl">
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-emerald-400 uppercase">
                CSR Coordination Cell
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
                CONNECT WITH AWAAZ
              </h2>
              <p className="text-sm sm:text-base text-emerald-100/80 max-w-xl leading-relaxed">
                Have bulk donation inquiries, NGO collaboration proposals, or want to volunteer with the AWAAZ CSR cell?
                Reach out to the team directly or visit our desk at the Student Welfare Office.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-sm">
                <div className="p-4 rounded-2xl bg-black/60 border border-emerald-500/25 backdrop-blur-md">
                  <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-mono block">
                    Coordination Lead
                  </span>
                  <span className="font-extrabold text-white text-base block mt-0.5">Awaaz Head</span>
                  <span className="text-xs text-emerald-200/70 block">MANZAR 21.0 CSR Committee</span>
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
                <span>Direct Contact Channels</span>
              </h3>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-xs text-emerald-200/70 block">Official CSR Email</span>
                  <a
                    href="mailto:manzarsecretary.ta@ictmumbai.edu.in"
                    className="font-mono text-emerald-300 hover:text-white transition-colors font-bold break-all"
                  >
                    manzarsecretary.ta@ictmumbai.edu.in
                  </a>
                </div>

                <div className="pt-2 border-t border-emerald-500/25">
                  <span className="text-xs text-emerald-200/70 block">Coordinator Helpline</span>
                  <a
                    href="tel:8788375120"
                    className="font-mono text-emerald-300 hover:text-white transition-colors font-bold block"
                  >
                    +91 87883 75120 / +91 76663 19300
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="mailto:manzarsecretary.ta@ictmumbai.edu.in?subject=AWAAZ%20CSR%20Initiative%20Inquiry%20-%20MANZAR%2021.0"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold rounded-xl transition-all text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(16,185,129,0.35)]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send An Email To Awaaz Desk</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
