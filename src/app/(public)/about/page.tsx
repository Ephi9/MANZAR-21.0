import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Award,
  Building2,
  HeartHandshake,
  Sparkles,
  Music,
  Trophy,
  Flame,
  Smile,
} from 'lucide-react';

export const metadata = {
  title: 'About | MANZAR 21.0 - ICT Mumbai',
  description:
    'Discover the legacy of MANZAR, the annual cultural festival of the Institute of Chemical Technology (ICT), Mumbai. Learn about our history, distinguished alumni, and AWAAZ CSR initiatives.',
};

export default function AboutPage() {
  const stats = [
    { value: '20,000+', label: 'Annual Footfall', sub: 'Across 3 electrifying festival days' },
    { value: '150+', label: 'Colleges', sub: 'Delegates from Mumbai & all over India' },
    { value: '21.0', label: 'Festival Editions', sub: 'Over two decades of cultural excellence' },
    { value: '400+', label: 'AWAAZ Volunteers', sub: 'Dedicated student leaders in social impact' },
    { value: '2+ Tons', label: 'Marine Waste Cleared', sub: 'Elephanta Island conservation drive' },
    { value: '40+', label: 'Competitions & Arenas', sub: 'Music, Dance, Drama, Fashion & Lit' },
  ];

  const alumni = [
    {
      name: 'Mr. Mukesh Ambani',
      batch: 'B.Chem. Engg. 1979',
      role: 'Chairman & MD, Reliance Industries Ltd.',
      description:
        'Visionary industrialist and global business leader who transformed India’s telecommunications, digital economy, petrochemicals, and retail landscape.',
      badge: 'Reliance Industries',
      color: '#3b82f6',
    },
    {
      name: 'Prof. M.M. Sharma',
      batch: 'B.Chem. Engg. 1958',
      role: 'Former Director UDCT & Professor of Eminence',
      description:
        'Padma Vibhushan and Padma Bhushan awardee, Fellow of the Royal Society (FRS). A monumental icon of chemical engineering research and education globally.',
      badge: 'Padma Vibhushan • FRS',
      color: '#eab308',
    },
    {
      name: 'Prof. G.D. Yadav',
      batch: 'B.Chem. Engg. 1974',
      role: 'Former Vice Chancellor, ICT Mumbai',
      description:
        'Padma Shri awardee, pioneering researcher, and prolific inventor with hundreds of patents in green chemistry, catalysis, and sustainable energy technology.',
      badge: 'Padma Shri • Green Tech',
      color: '#10b981',
    },
    {
      name: 'Mr. Narotam Sekhsaria',
      batch: 'B.Chem. Engg. 1972',
      role: 'Founder, Ambuja Cements',
      description:
        'Trailblazer of the modern Indian cement and manufacturing sector, revered philanthropist, and champion of education, healthcare, and rural empowerment.',
      badge: 'Ambuja Cement Founder',
      color: '#f97316',
    },
    {
      name: 'Mr. M.B. Parekh',
      batch: 'B.Chem. Engg. 1965',
      role: 'Managing Director, Pidilite Industries Ltd.',
      description:
        'The driving force behind legendary household and industrial adhesive brands like Fevicol, Fevi Kwik, and Dr. Fixit, redefining consumer adhesives across Asia.',
      badge: 'Pidilite • Fevicol',
      color: '#ec4899',
    },
  ];

  const comedyLegends = [
    { name: 'All India Bakchod (AIB)', edition: 'Manzar 10' },
    { name: 'Kenny Sebastian & Rahul Subramanian', edition: 'Manzar 11' },
    { name: 'Biswa Kalyan Rath', edition: 'Manzar 12' },
    { name: 'Anubhav Singh Bassi & Akash Mehta', edition: 'Manzar 14' },
    { name: 'Abhishek Upmanyu', edition: 'Manzar 15' },
    { name: 'Karunesh Talwar', edition: 'Manzar 16' },
    { name: 'Jaspreet Singh', edition: 'Manzar 17' },
    { name: 'Rohan Gujral', edition: 'Manzar 18' },
    { name: 'Gurleen Pannu', edition: 'Manzar 19' },
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-amber-400 selection:text-black">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[500px] bg-gradient-to-b from-indigo-900/20 via-purple-900/10 to-transparent blur-[120px]" />
        <div className="absolute bottom-1/3 right-0 w-[40vw] h-[400px] bg-amber-500/10 blur-[140px]" />
      </div>

      <div className="relative z-10 pt-28 md:pt-36 pb-24 px-4 md:px-8 max-w-7xl mx-auto space-y-24">
        {/* ========================================================= */}
        {/* HERO SECTION */}
        {/* ========================================================= */}
        <section className="text-center space-y-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-xs font-mono uppercase tracking-widest backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>21 Editions of Cultural Brilliance • ICT Mumbai</span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter uppercase font-heading bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-transparent">
            ABOUT MANZAR
          </h1>

          <p className="text-lg sm:text-2xl text-slate-300 font-light leading-relaxed max-w-3xl mx-auto">
            Where moments become memories. The flagship annual inter-collegiate cultural festival of the{' '}
            <span className="text-white font-semibold">Institute of Chemical Technology (ICT), Mumbai</span>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Link
              href="/events"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:scale-105"
            >
              Explore 21.0 Events &rarr;
            </Link>
            <Link
              href="/awaaz"
              className="px-6 py-3 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs uppercase tracking-wider transition-all hover:scale-105"
            >
              AWAAZ Social Wing &rarr;
            </Link>
          </div>
        </section>

        {/* ========================================================= */}
        {/* FESTIVAL KEY METRICS */}
        {/* ========================================================= */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80 backdrop-blur-md text-center hover:border-amber-400/40 transition-colors group"
            >
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono tracking-tight group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-white mt-1">
                {stat.label}
              </div>
              <p className="text-[11px] text-zinc-500 mt-1 leading-snug">{stat.sub}</p>
            </div>
          ))}
        </section>

        {/* ========================================================= */}
        {/* ABOUT ICT MUMBAI (UDCT) */}
        {/* ========================================================= */}
        <section className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-zinc-950/90 via-slate-950/80 to-zinc-900/90 border border-zinc-800/80 backdrop-blur-xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono uppercase tracking-widest">
                <Building2 className="w-4 h-4" />
                <span>Premier Global Institution Since 1933</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white font-heading">
                Institute of Chemical Technology, Mumbai
              </h2>
              <p className="text-sm text-zinc-400">Formerly UDCT (University Department of Chemical Technology)</p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-semibold shrink-0">
              <Award className="w-4 h-4 text-indigo-400" />
              <span>NAAC A++ Rating (3.77 CGPA)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-zinc-300 text-sm leading-relaxed">
            <div className="space-y-4">
              <p>
                Established on <span className="text-white font-semibold">1st October 1933</span> by the University of Bombay in collaboration with enlightened industrialists of Maharashtra, ICT is a World-Class Deemed-to-be University devoted to elite education, research, and industrial innovation in Chemical Engineering, Chemical Technology, and Applied Chemistry.
              </p>
              <p>
                Conferred with <span className="text-white font-semibold">Elite Status and Centre of Excellence</span> by the Government of Maharashtra—on par with the IITs and IISc Bangalore—ICT stands as an undisputed beacon of scientific leadership in India.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                Globally celebrated for high-impact research, ICT was ranked{' '}
                <span className="text-amber-400 font-bold">4th best in chemical engineering in the world</span> by Georgia Institute of Technology, USA.
              </p>
              <p>
                It is also ranked <span className="text-white font-semibold">122nd</span> in the prestigious Times Higher Education Asia University Rankings, producing groundbreaking patents, industrial solutions, and world-shaping technological advancements every year.
              </p>
            </div>

            {/* Quick Fact Badges */}
            <div className="p-6 rounded-2xl bg-black/60 border border-zinc-800 space-y-4">
              <h3 className="text-xs uppercase tracking-widest font-mono text-zinc-400 font-bold">
                Institutional Accolades
              </h3>
              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-2.5 text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-white">Ranked 4th Globally:</strong> Chemical Engineering global ranking by Georgia Tech.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-white">NAAC A++ Accreditation:</strong> High score of 3.77 out of 4.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-white">Times Higher Education:</strong> 122nd in Asia University Rankings.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-white">Elite Status:</strong> Accorded Centre of Excellence status alongside IITs and IISc.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* DISTINGUISHED ALUMNI (HALL OF FAME) */}
        {/* ========================================================= */}
        <section className="space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-mono uppercase tracking-widest">
              <Trophy className="w-3.5 h-3.5" />
              <span>Legacy of Leadership</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white font-heading">
              Distinguished Alumni
            </h2>
            <p className="text-sm text-zinc-400">
              Pioneers who walked the corridors of ICT (UDCT) and transformed India’s industry, science, and economy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {alumni.map((alum, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-zinc-700 transition-all flex flex-col justify-between space-y-4 group hover:-translate-y-1 duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
                      style={{
                        backgroundColor: `${alum.color}15`,
                        borderColor: `${alum.color}40`,
                        color: alum.color,
                      }}
                    >
                      {alum.badge}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">{alum.batch}</span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                      {alum.name}
                    </h3>
                    <p className="text-xs font-semibold text-zinc-400 mt-0.5">{alum.role}</p>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed">{alum.description}</p>
                </div>

                <div className="pt-3 border-t border-zinc-800/60 flex items-center gap-1.5 text-[11px] text-zinc-500 font-mono">
                  <GraduationCap className="w-3.5 h-3.5 text-zinc-400" />
                  <span>ICT Mumbai Alumnus</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* ABOUT MANZAR CULTURAL FESTIVAL */}
        {/* ========================================================= */}
        <section className="p-8 md:p-12 rounded-3xl bg-zinc-950/80 border border-zinc-800 space-y-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-rose-400 text-xs font-mono uppercase tracking-widest">
              <Flame className="w-3.5 h-3.5" />
              <span>The Annual Cultural Extravaganza</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-heading">
              The Essence of MANZAR
            </h2>
            <p className="text-base text-zinc-300 leading-relaxed">
              MANZAR is the vibrant cultural pulse of ICT Mumbai. Conceptualized to nurture youth passion, artistic virtuosity, and collegiate unity, it has grown into one of Mumbai’s most revered inter-collegiate festivals.
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Every year, over 20,000 attendees and participants from 150+ colleges across India converge on the heritage campus for 3 days of non-stop adrenaline—spanning Bollywood concerts, rock band battles, street plays, runway pageants, slam poetry, and live mural showcases. MANZAR 21.0 embraces the theme{' '}
              <strong className="text-amber-300 font-bold">‘Kaleidoscopic Pulse’</strong>, highlighting infinite perspectives converging into one unified rhythm.
            </p>
          </div>

          {/* Core Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-zinc-800/80">
            <div className="p-5 rounded-xl bg-black/50 border border-zinc-800/60 space-y-2">
              <div className="w-9 h-9 rounded-lg bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
                <Music className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-white text-sm">Star Concerts</h3>
              <p className="text-xs text-zinc-400">Electrifying Pronites with Bollywood voices and EDM chart-toppers.</p>
            </div>

            <div className="p-5 rounded-xl bg-black/50 border border-zinc-800/60 space-y-2">
              <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Smile className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-white text-sm">Comedy Arenas</h3>
              <p className="text-xs text-zinc-400">Annual stand-up comedy shows drawing 2,000+ laughing attendees.</p>
            </div>

            <div className="p-5 rounded-xl bg-black/50 border border-zinc-800/60 space-y-2">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Trophy className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-white text-sm">National Clashes</h3>
              <p className="text-xs text-zinc-400">Band Wars, Belladonna Pageant, Nritya dance, and literary battles.</p>
            </div>

            <div className="p-5 rounded-xl bg-black/50 border border-zinc-800/60 space-y-2">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-white text-sm">AWAAZ Social Wing</h3>
              <p className="text-xs text-zinc-400">Massive environmental, blood donation, and clothing charity drives.</p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* COMEDY NIGHT ARENA */}
        {/* ========================================================= */}
        <section className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-purple-950/40 via-zinc-950 to-black border border-purple-500/20 backdrop-blur-xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-purple-400 text-xs font-mono uppercase tracking-widest">
                <Smile className="w-4 h-4" />
                <span>Life Is Better When You Are Laughing</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white font-heading">
                Comedy Night: Over 2,000+ Attendees Yearly
              </h2>
              <p className="text-sm text-zinc-400">
                India’s leading comedians have ignited the MANZAR auditorium across editions.
              </p>
            </div>
            <div className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono shrink-0 font-semibold">
              2,000+ Capacity Arena
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {comedyLegends.map((comedian, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-black/60 border border-zinc-800/80 hover:border-purple-500/40 transition-colors text-center space-y-1"
              >
                <div className="text-xs font-mono text-purple-400 font-bold">{comedian.edition}</div>
                <div className="text-xs font-semibold text-white leading-snug">{comedian.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* AWAAZ — SOCIAL INITIATIVES & CSR */}
        {/* ========================================================= */}
        <section className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-emerald-950/40 via-zinc-950 to-black border border-emerald-500/30 backdrop-blur-xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-widest">
                <HeartHandshake className="w-4 h-4" />
                <span>The Social Conscience of MANZAR Since 2007</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white font-heading">
                AWAAZ: CSR &amp; Community Drives
              </h2>
              <p className="text-sm text-zinc-400">400–500 dedicated student volunteers making real impact every year</p>
            </div>

            <Link
              href="/awaaz"
              className="px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold uppercase tracking-wider transition-all shrink-0 hover:scale-105"
            >
              Explore AWAAZ Portal &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-zinc-300">
            <div className="p-6 rounded-2xl bg-black/60 border border-zinc-800 space-y-3">
              <div className="text-emerald-400 font-mono font-bold text-sm">🌿 Environmental Conservation</div>
              <p className="leading-relaxed text-zinc-400">
                Pioneered the landmark <strong className="text-white">Elephanta Island Cleanup Drive</strong>, where student volunteers collected and safely segregated over <strong className="text-emerald-300">2 tons of marine debris and plastic waste</strong>. Regular drives continue across Sewri, Mahim, and Dadar coastlines.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-black/60 border border-zinc-800 space-y-3">
              <div className="text-emerald-400 font-mono font-bold text-sm">🩸 Health &amp; Stem Cell Camps</div>
              <p className="leading-relaxed text-zinc-400">
                Organizes annual Blood and Stem Cell Donation Drives in collaboration with <strong className="text-white">JJ Hospital Blood Bank</strong>, MDACS, and registered medical trusts, collecting hundreds of units for emergency care across Mumbai.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-black/60 border border-zinc-800 space-y-3">
              <div className="text-emerald-400 font-mono font-bold text-sm">💛 Joy of Giving &amp; Partner NGOs</div>
              <p className="leading-relaxed text-zinc-400">
                Mobilizes thousands of clothes, blankets, stationery, and books through campus drives. Proud collaborations include <strong className="text-white">Me2Green NGO, Manav Sena Sangh, Aashansh, and Smile Foundation</strong>.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
