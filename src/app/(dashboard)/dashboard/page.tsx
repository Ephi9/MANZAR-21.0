import Link from 'next/link';
import { redirect } from 'next/navigation';
import { CalendarDays, ArrowUpRight, Ticket, ShoppingBag, UserRound } from 'lucide-react';
import { verifySession } from '@/features/auth/dal';
import { getUserRegistrations } from '@/features/registration/service';
import { prisma } from '@/lib/db';
import { OFFICIAL_MANZAR_EVENTS } from '@/features/events/constants';
import { ManualPaymentOrders } from '@/features/payments/components/ManualPaymentOrders';
import { MerchOrderItemRow } from '@/components/merch/MerchOrderStatusBadge';
import { registrationEntryState } from '@/features/registration/dashboard-state';
import styles from './dashboard.module.css';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const session = await verifySession();
  if (!session.isAuth || !session.userId) redirect('/login');
  const [registrationResult, merchResult] = await Promise.allSettled([
    getUserRegistrations(session.userId),
    prisma.merchOrder.findMany({ where: { userId: session.userId }, orderBy: { createdAt: 'desc' } }),
  ]);
  const registrations = registrationResult.status === 'fulfilled' ? registrationResult.value.filter(reg => !reg.deletedAt) : [];
  const merchOrders = merchResult.status === 'fulfilled' ? merchResult.value : [];
  const activePasses = registrations.flatMap(reg => reg.status === 'CONFIRMED' ? reg.tickets.filter(ticket => ticket.status === 'VALID') : []);
  const pending = registrations.filter(reg => reg.status === 'PENDING').length;

  return <div className={styles.dashboard}>
    <header className={styles.heading}>
      <div><h1>Your MANZAR</h1><p>Competitions 9–12 January · Pronite 16 January 2027</p></div>
      <Link className={styles.primary} href="/events">Explore events <ArrowUpRight size={18} /></Link>
    </header>
    <div className={styles.layout}>
      <div className={styles.main}>
        <section aria-labelledby="registrations-title" className={styles.registrations}>
          <div className={styles.sectionHeading}><h2 id="registrations-title">Your registrations</h2><span>{registrationResult.status === 'fulfilled' ? `${registrations.length} events` : 'Unavailable'}</span></div>
          {registrationResult.status === 'rejected' ? <p role="alert" className={styles.empty}>We couldn’t load your registrations. <Link href="/dashboard">Reload dashboard</Link></p> : registrations.length === 0 ? <div className={styles.empty}><Ticket size={30} /><h3>Choose your first event</h3><p>Register from an event page. Your entry status and issued pass will appear here.</p><Link href="/events">Find an event <ArrowUpRight size={16} /></Link></div> : registrations.map(reg => {
            const official = OFFICIAL_MANZAR_EVENTS.find(event => event.slug === reg.event.slug);
            const date = official?.dateLabel || new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(reg.event.startDate);
            const { pass, label: status } = registrationEntryState(reg);
            return <article className={styles.event} key={reg.id}>
              <div className={styles.eventDate}><CalendarDays size={18} /><span>{date}</span></div>
              <div className={styles.eventInfo}><h3>{official?.title || reg.event.title}</h3><p>{official?.venue || reg.event.venue || 'Venue TBA'}</p><span className={styles.status} data-confirmed={reg.status === 'CONFIRMED'}>{status}</span></div>
              <div className={styles.eventActions}>{pass ? <Link className={styles.passButton} href={`/tickets/${pass.ticketCode}`}>Open pass <Ticket size={16} /></Link> : reg.status === 'PENDING' ? <a href="#registration-payments">Payment details</a> : <Link href={`/events/${reg.event.slug}`}>Event details</Link>}
                <details><summary>Registration details</summary><p>Reference: {reg.id}</p>{reg.team && <p>Team: {reg.team.name}</p>}<p>Registration amount: ₹{Number(reg.feeAmount)}</p><Link href={`/events/${reg.event.slug}`}>Rules & event contacts</Link></details>
              </div>
            </article>;
          })}
        </section>
        <ManualPaymentOrders refreshKey={0} />
        <section aria-labelledby="merch-title" className={styles.merch}>
          <div className={styles.sectionHeading}><h2 id="merch-title">Your merchandise</h2><Link href="/merch">Visit the shop <ArrowUpRight size={16} /></Link></div>
          {merchResult.status === 'rejected' ? <p role="alert">We couldn’t load your orders. <Link href="/dashboard">Reload dashboard</Link></p> : merchOrders.length === 0 ? <p className={styles.muted}>No orders yet. Your tee orders and collection details will appear here.</p> : merchOrders.map(order => <details className={styles.order} key={order.id}>
            <summary><ShoppingBag size={18} /><strong>{order.orderNumber}</strong><span>{order.status === 'VERIFIED' ? 'Verified' : order.status === 'COLLECTED' ? 'Collected' : order.status === 'CANCELLED' ? 'Cancelled' : 'Awaiting verification'}</span><b>₹{Number(order.totalAmount)}</b></summary>
            <div className={styles.orderDetails}>{Array.isArray(order.items) && order.items.map((item, index) => <MerchOrderItemRow key={index} item={item} />)}<p>Collection: {order.pickupDay || 'Details to be announced'}</p><p>Order total: ₹{Number(order.totalAmount)} · Payment confirmation is shown in the order status.</p></div>
          </details>)}
        </section>
      </div>
      <aside className={styles.sidebar} aria-label="Festival essentials">
        <section className={styles.passWallet}><Ticket size={28} /><h2>Your pass wallet</h2><p className={styles.passCount}>{registrationResult.status === 'fulfilled' ? activePasses.length : '—'} <span>ready for entry</span></p><p>{pending ? `${pending} registration${pending === 1 ? '' : 's'} awaiting confirmation. Paid passes are issued after payment verification.` : 'Open your issued pass and show its QR code at the event entrance.'}</p><a href="#registrations-title">View your registrations</a></section>
        <nav aria-label="Dashboard shortcuts" className={styles.shortcuts}><Link href="/schedule"><CalendarDays size={20} /><span>Festival schedule<small>Find your event day</small></span><ArrowUpRight size={18} /></Link><Link href="/profile"><UserRound size={20} /><span>Account details<small>Your contact and college details</small></span><ArrowUpRight size={18} /></Link><Link href="/cart?event=manzar-night"><Ticket size={20} /><span>Manzar Night<small>View entry pricing and discounts</small></span><ArrowUpRight size={18} /></Link></nav>
        <p className={styles.help}>Need help with a registration?<br /><a href="mailto:manzarsecretary.ta@ictmumbai.edu.in">Contact the MANZAR team</a></p>
      </aside>
    </div>
  </div>;
}
