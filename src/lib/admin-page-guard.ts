import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { decrypt } from '@/lib/session';
import { SESSION_COOKIE_NAME } from '@/lib/constants';

export async function requireAdminOnly() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const session = sessionCookie ? await decrypt(sessionCookie) : null;

  if (session?.role === 'COORDINATOR') {
    redirect('/admin/registrations');
  }
  return session;
}
