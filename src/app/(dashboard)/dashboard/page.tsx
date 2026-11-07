import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { verifySession } from '@/features/auth/dal';
import { getUserRegistrations, ensureFestivalRegistration } from '@/features/registration/service';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { Ticket, Calendar, MapPin, CheckCircle, Clock, AlertTriangle, ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';

export default async function DashboardPage() {
  const session = await verifySession();

  if (!session.isAuth || !session.userId) {
    redirect('/login');
  }

  // Ensure user has at least one active festival registration pass
  await ensureFestivalRegistration(session.userId).catch(() => null);

  let registrations: any[] = [];
  try {
    registrations = await getUserRegistrations(session.userId);
  } catch (err) {
    console.warn('Could not fetch registrations:', err);
  }

  let merchOrders: any[] = [];
  try {
    merchOrders = await prisma.merchOrder.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: 'desc' },
    });
  } catch (err) {
    console.warn('Could not fetch merch orders:', err);
  }

  return (
    <div className="space-y-8 px-4 sm:px-6 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">My Festival Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Manage your competition pre-registration, notification status, and festival merchandise.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold font-mono uppercase tracking-wider transition-all"
          >
            <span>Browse Competitions</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Competition Pre-Registration Explanatory Notice */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent p-5 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                  Competition Pre-Registration Active
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                  EARLY NOTIFICATION ACCESS
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold font-heading text-white mt-0.5">
                MANZAR 21.0 Competitions (8–12 Jan 2027)
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                Your pre-registration secures early notifications and priority slot booking for competitive events across Dance, Music, Drama, Fine Arts, Literary, Fashion, and Tech. You will receive priority email alerts the moment event-wise registrations open.
              </p>
              <p className="text-[11px] font-mono text-amber-400/90 mt-2 flex items-center gap-1.5">
                <span>ℹ️ Notice: Pre-registration is exclusively for festival competitions. Celebrity concert passes &amp; pronite entry tickets are separate and will be announced subsequently.</span>
              </p>
            </div>
          </div>
          <Link
            href="/events"
            className="shrink-0 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono font-bold text-xs uppercase tracking-wider transition-all"
          >
            Explore Competitions
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {registrations.map((reg) => {
          const isConfirmed = reg.status === 'CONFIRMED';
          const isPending = reg.status === 'PENDING';

          // Explicit requested values with database fallback
          const rawTitle = reg.event?.title || '';
          const isCompetitionPreReg =
            rawTitle.toLowerCase().includes('camp') ||
            rawTitle.toLowerCase().includes('pre-registration') ||
            rawTitle.toLowerCase().includes('competitions') ||
            rawTitle.toLowerCase().includes('manzar night') ||
            !rawTitle;

          const eventTitle = isCompetitionPreReg
            ? 'MANZAR 21.0 Competitions'
            : rawTitle;

          const rawVenue = reg.event?.venue || '';
          const venue = isCompetitionPreReg
            ? 'ICT Mumbai Campus (Main Arena & Auditoriums)'
            : rawVenue;

          const eventImage = reg.event?.coverImage || '/images/gallery/events/live-performer-energy.jpg';
          const dateDisplay = '8-12 JAN 2027';

          return (
            <div
              key={reg.id}
              className="relative rounded-2xl overflow-hidden border border-amber-500/35 hover:border-amber-400/70 p-6 flex flex-col justify-between transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.85)] group hover:shadow-[0_16px_50px_rgba(245,158,11,0.25)] hover:scale-[1.01]"
            >
              {/* Vibrant competition background image */}
              <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
                <Image
                  src={eventImage}
                  alt={eventTitle}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-700 brightness-[0.40] saturate-[1.3]"
                />
                {/* Gradient vignette overlays for pristine typography contrast and stage glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 via-50% to-black/65" />
                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/15 blur-3xl pointer-events-none" />
              </div>

              {/* Card Content (Relative z-10) */}
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-3 gap-2">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                    <h3 className="text-xl font-black text-white font-heading tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] line-clamp-1">
                      {eventTitle}
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-full backdrop-blur-md ${
                      isConfirmed
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : isPending
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}
                  >
                    {isConfirmed ? (
                      <CheckCircle size={10} className="shrink-0 text-emerald-400" />
                    ) : isPending ? (
                      <Clock size={10} className="shrink-0 text-amber-400" />
                    ) : (
                      <AlertTriangle size={10} className="shrink-0 text-rose-400" />
                    )}
                    <span>{reg.status}</span>
                  </span>
                </div>

                <div className="space-y-2 text-xs text-slate-300 mb-6 font-mono">
                  <div className="flex items-center gap-2">
                    <Calendar size={13} className="text-amber-400 shrink-0" />
                    <span className="font-bold text-white tracking-wide">{dateDisplay}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={13} className="text-orange-400 shrink-0" />
                    <span className="truncate text-slate-200 font-medium">{venue}</span>
                  </div>
                  <div className="pt-2 text-[11px] text-amber-300/80 leading-relaxed font-sans">
                    ✨ Early notification active for inter-college competitions. (Concert passes announced separately).
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/10 mt-auto">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
                    <span>🔔</span>
                    <span>Early Notification Active</span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
                    No passes issued as of now • Priority alerts will be sent when competitive entries launch
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {registrations.length === 0 && (
          <div className="col-span-full py-16 text-center rounded-2xl bg-slate-900/40 border border-slate-800 text-slate-400">
            <Ticket size={36} className="mx-auto text-slate-600 mb-3" />
            <p className="text-sm font-medium text-white mb-1">No event registrations found</p>
            <p className="text-xs text-slate-500 mb-4">You have not registered for any festival activities yet.</p>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-black text-xs font-bold"
            >
              Explore Events
            </Link>
          </div>
        )}
      </div>

      {/* Merch Pre-Orders Section */}
      {merchOrders.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-orange-400" />
              <h2 className="text-xl font-bold text-white font-heading">Festival Merchandise Pre-Orders</h2>
            </div>
            <Link
              href="/merch"
              className="text-xs font-mono text-orange-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Visit Merch Desk</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {merchOrders.map((order: any) => {
              const itemsList = Array.isArray(order.items) ? order.items : [];
              const isVerified = order.status === 'VERIFIED';
              const isCollected = order.status === 'COLLECTED';

              return (
                <div
                  key={order.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 font-mono text-xs space-y-3 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <div>
                      <span className="text-[10px] text-zinc-500 block">COLLECTION PASS</span>
                      <span className="font-bold text-base text-orange-400 tracking-wider">
                        {order.orderNumber}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${
                        isVerified
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                          : isCollected
                          ? 'bg-blue-500/20 text-blue-400 border-blue-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      }`}
                    >
                      {isVerified
                        ? '✓ Verified'
                        : isCollected
                        ? 'Collected'
                        : 'Verification Pending'}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-500 block">RESERVED PIECES:</span>
                    {itemsList.map((it: any, idx: number) => (
                      <div key={idx} className="flex justify-between text-zinc-300 text-[11px]">
                        <span className="truncate max-w-[180px]">
                          {it.product?.name || 'T-Shirt'} (Size {it.size}) × {it.quantity}
                        </span>
                        <span className="font-bold">
                          ₹{(it.product?.price || 0) * (it.quantity || 1)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-baseline pt-2 border-t border-white/10 text-zinc-400">
                    <span>Total Paid via UPI:</span>
                    <span className="text-base font-bold text-white">₹{order.totalAmount}</span>
                  </div>

                  <div className="rounded-lg bg-black/40 border border-white/5 p-2 text-[10px] text-zinc-400">
                    📍 Fulfillment: {order.pickupDay}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
