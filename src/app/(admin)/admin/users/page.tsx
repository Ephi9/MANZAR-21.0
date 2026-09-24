import { getUsersAdmin } from "@/features/admin/service";
import UsersClient from "./UsersClient";

export default async function UsersPage() {
  const rawUsers = await getUsersAdmin().catch(() => []);
  
  // Serialize
  const users = rawUsers.map((u: any) => ({
    id: u.id,
    name: u.name || 'Unknown',
    email: u.email || 'N/A',
    phone: u.phone || 'N/A',
    college: u.college || 'N/A',
    role: u.role || 'STUDENT',
    registrationCount: u._count?.registrations || 0,
    createdAt: u.createdAt,
  }));

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Users</h1>
        <p className="text-slate-400">Manage user accounts and roles.</p>
      </div>

      <UsersClient initialUsers={users} />
    </div>
  );
}
