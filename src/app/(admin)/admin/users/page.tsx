import { getUsersAdmin } from '@/features/admin/service';
import UsersClient from './UsersClient';

export default async function AdminUsersPage() {
  const users = await getUsersAdmin();

  // Serialize dates for client component
  const serializedUsers = users.map((u) => ({
    ...u,
    createdAt: u.createdAt instanceof Date ? u.createdAt.toISOString() : u.createdAt,
  }));

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">User Management</h1>
        <p className="text-slate-400">View attendees, manage delegates, and adjust staff roles.</p>
      </div>

      <UsersClient initialUsers={serializedUsers} />
    </div>
  );
}
