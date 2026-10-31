import React from 'react';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/session';
import { SESSION_COOKIE_NAME } from '@/lib/constants';
import { RefineAdminProvider } from '@/features/admin/refine/RefineAdminProvider';
import { AdminShell } from '@/features/admin/components/AdminShell';
import { AdminAuthGate } from '@/features/admin/components/AdminAuthGate';

export const metadata = {
  title: 'MANZAR 21.0 — Admin Workspace',
  description: 'Control Center and Management Portal for MANZAR 21.0',
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const session = sessionCookie ? await decrypt(sessionCookie) : null;

  const isAdmin = session?.role === 'ADMIN';

  if (!isAdmin) {
    return <AdminAuthGate />;
  }

  return (
    <RefineAdminProvider>
      <AdminShell>{children}</AdminShell>
    </RefineAdminProvider>
  );
}
