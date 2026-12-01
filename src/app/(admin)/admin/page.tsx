import Link from 'next/link';
import { ArrowUpRight, ClipboardList, CreditCard, ScanLine, ShoppingBag } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { getAdminStats, getRecentRegistrations, getRecentCheckIns, getSiteContentByKeyAdmin } from '@/features/admin/service';
import { CloudflareToggleWidget } from '@/features/admin/components/CloudflareToggleWidget';
import styles from '@/features/admin/components/admin-workspace.module.css';

export const dynamic = 'force-dynamic';

function Status({ status }: { status: string }) {
  return <span className={styles.status} data-status={status}>{status.toLowerCase().replaceAll('_', ' ')}</span>;
}

const number = new Intl.NumberFormat('en-IN');
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
const relative = (date: Date) => formatDistanceToNow(date, { addSuffix: true });

export default async function AdminDashboardPage() {
  const [stats, registrations, checkIns, maintenance] = await Promise.all([
    getAdminStats(),
    getRecentRegistrations(5),
    getRecentCheckIns(5),
    getSiteContentByKeyAdmin('maintenance_cloudflare').catch(() => null),
  ]);

  const count = (value: number) => stats.available ? number.format(value) : '—';
  const workflows = [
    { title: 'Registrations', href: '/admin/registrations', icon: ClipboardList, value: count(stats.totalRegistrations), detail: stats.available ? `${count(stats.confirmedRegistrations)} confirmed` : 'Counts unavailable', action: 'Manage registrations' },
    { title: 'Payments', href: '/admin/payments', icon: CreditCard, value: count(stats.pendingPayments), detail: stats.available ? 'Ticket payments pending' : 'Counts unavailable', action: 'Review payment proofs' },
    { title: 'Merchandise', href: '/admin/merch', icon: ShoppingBag, value: count(stats.merchOrders), detail: stats.available ? `${count(stats.pendingMerchOrders)} orders pending` : 'Counts unavailable', action: 'Open orders, proofs and artwork' },
  ];
  const totals = [
    ['Ticket revenue', stats.available ? currency.format(stats.revenue) : '—'],
    ['Gate check-ins', count(stats.checkInsCount)],
    ['Passes issued', count(stats.ticketsIssued)],
    ['Festival events', count(stats.totalEvents)],
    ['Delegate accounts', count(stats.totalUsers)],
  ];

  return (
    <div className={styles.overview}>
      <header className={styles.overviewHeader}>
        <div><h1>Festival overview</h1><p>Manage registrations, payments and merchandise for MANZAR 21.0.</p></div>
        <Link href="/admin/check-in" className={styles.secondary}><ScanLine size={17} aria-hidden="true" /> Open gate scanner</Link>
      </header>

      {!stats.available && <p className={styles.notice} role="status">Live counts are unavailable. You can retry by refreshing the page.</p>}

      <section className={styles.workflowGrid} aria-label="Operations">
        {workflows.map(({ title, href, icon: Icon, value, detail, action }) => (
          <Link className={styles.workflow} key={href} href={href}>
            <div className={styles.workflowTitle}><Icon size={19} aria-hidden="true" /><h2>{title}</h2></div>
            <div><p className={styles.metric}>{value}</p><p className={styles.metricNote}>{detail}</p></div>
            <span className={styles.workflowAction}>{action}<ArrowUpRight size={17} aria-hidden="true" /></span>
          </Link>
        ))}
      </section>

      <dl className={styles.totals}>
        {totals.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>

      <div className={styles.activityGrid}>
        <section className={styles.activity} aria-labelledby="recent-registrations">
          <header><h2 id="recent-registrations">Recent registrations</h2><Link href="/admin/registrations">View all <ArrowUpRight size={15} aria-hidden="true" /></Link></header>
          {registrations.length > 0 ? (
            <ul className={styles.activityList}>
              {registrations.map((registration) => (
                <li key={registration.id}>
                  <div><strong>{registration.user?.name || 'Attendee'}</strong><span>{registration.user?.email}</span></div>
                  <div><strong>{registration.event?.title || 'Event'}</strong><time dateTime={registration.createdAt.toISOString()}>{relative(registration.createdAt)}</time></div>
                  <Status status={registration.status} />
                </li>
              ))}
            </ul>
          ) : <p className={styles.empty}>{stats.available ? 'No registrations recorded yet.' : 'Registration activity is unavailable.'}</p>}
        </section>

        <section className={styles.activity} aria-labelledby="recent-check-ins">
          <header><h2 id="recent-check-ins">Gate activity</h2><Link href="/admin/check-in">Scanner <ArrowUpRight size={15} aria-hidden="true" /></Link></header>
          {checkIns.length > 0 ? (
            <ul className={styles.activityList}>
              {checkIns.map((ticket) => (
                <li key={ticket.id}>
                  <div><strong>{ticket.registration?.user?.name || 'Attendee'}</strong><span>{ticket.registration?.event?.title}</span></div>
                  {ticket.checkedInAt && <time dateTime={ticket.checkedInAt.toISOString()}>{relative(ticket.checkedInAt)}</time>}
                </li>
              ))}
            </ul>
          ) : <p className={styles.empty}>{stats.available ? 'No gate check-ins recorded yet.' : 'Gate activity is unavailable.'}</p>}
        </section>
      </div>

      <CloudflareToggleWidget initialEnabled={(maintenance?.value as { enabled?: boolean } | null)?.enabled === true} />
    </div>
  );
}
