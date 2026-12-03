import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { verifyAdminSession } from '@/lib/admin-auth';
import { prisma } from '@/lib/db';
import styles from '@/features/admin/components/admin-workspace.module.css';

async function updateAssignment(form: FormData) {
  'use server';
  const admin = await verifyAdminSession();
  if (!admin) return;
  const { userId, eventId, operation } = z.object({
    userId: z.string().uuid(), eventId: z.string().min(1), operation: z.enum(['assign', 'remove']),
  }).parse(Object.fromEntries(form));
  const where = { userId, eventId };
  if (operation === 'assign') {
    const user = await prisma.user.findFirst({ where: { id: userId, role: 'COORDINATOR', deletedAt: null }, select: { id: true } });
    if (!user) return;
    await prisma.coordinatorEventAssignment.upsert({ where: { userId_eventId: where }, create: where, update: {} });
  } else {
    await prisma.coordinatorEventAssignment.deleteMany({ where });
  }
  revalidatePath('/admin/volunteers');
}

export default async function VolunteersPage() {
  if (!(await verifyAdminSession())) return null;
  const data = await Promise.all([
    prisma.user.findMany({ where: { role: 'COORDINATOR', deletedAt: null }, select: {
      id: true, name: true, email: true, coordinatorAssignments: { select: { event: { select: { id: true, title: true } } } },
    }, orderBy: { name: 'asc' } }),
    prisma.event.findMany({ select: { id: true, title: true }, orderBy: { title: 'asc' } }),
  ]).catch(() => null);
  return <div className={styles.overview}>
    <header className={styles.recordHeader}><div><h1>Volunteers</h1><p>Give a Coordinator account access to scan passes for specific events.</p></div><Link href="/volunteer" className={styles.secondary}>Volunteer sign-in</Link></header>
    <p>Set the account role to Coordinator in <Link className="underline" href="/admin/users">Accounts</Link>, then assign its events here.</p>
    {!data && <p role="status" className={styles.notice}>Volunteer assignments are unavailable. Refresh to retry.</p>}
    {data && !data[0].length && <p>No Coordinator accounts yet.</p>}
    {data?.[0].map(user => <section className={styles.activity} key={user.id}>
      <header><div><h2>{user.name}</h2><p>{user.email}</p></div></header>
      <ul className={styles.activityList}>{user.coordinatorAssignments.map(({ event }) => <li key={event.id}>
        <span>{event.title}</span><form action={updateAssignment}>
          <input type="hidden" name="userId" value={user.id} /><input type="hidden" name="eventId" value={event.id} />
          <button className={styles.secondary} name="operation" value="remove">Remove access</button>
        </form>
      </li>)}</ul>
      <form action={updateAssignment} className="flex flex-wrap items-center gap-3 p-4">
        <input type="hidden" name="userId" value={user.id} />
        <select name="eventId" aria-label="Event to assign" required defaultValue="" className="min-w-0 max-w-full rounded-lg border border-white/15 bg-[#15201a] p-2">
          <option value="" disabled>Select an event</option>{data[1].filter(event => !user.coordinatorAssignments.some(item => item.event.id === event.id)).map(event => <option key={event.id} value={event.id}>{event.title}</option>)}
        </select>
        <button className={styles.newEvent} name="operation" value="assign">Assign event</button>
      </form>
    </section>)}
  </div>;
}
