import React from 'react';
import { RefineAdminProvider } from '@/features/admin/refine/RefineAdminProvider';
import { AdminShell } from '@/features/admin/components/AdminShell';

export const metadata = {
  title: 'MANZAR 21.0 — Admin Workspace',
  description: 'Control Center and Management Portal for MANZAR 21.0',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RefineAdminProvider>
      <AdminShell>{children}</AdminShell>
    </RefineAdminProvider>
  );
}
