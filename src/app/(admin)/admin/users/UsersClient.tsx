"use client";

import { useState, useMemo } from "react";
import { format } from "date-fns";
import { Search, Shield, ChevronDown, Check } from "lucide-react";
import { updateUserRoleAction } from "@/features/admin/actions";

type UserType = {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  role: string;
  registrationCount: number;
  createdAt: Date | string;
};

export default function UsersClient({ initialUsers }: { initialUsers: UserType[] }) {
  const [users, setUsers] = useState<UserType[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => 
      u.name.toLowerCase().includes(search.toLowerCase()) || 
      u.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      setLoadingId(userId);
      setOpenDropdownId(null);
      const res = await updateUserRoleAction({ userId, role: newRole as any });
      if (res?.data?.success) {
        setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
      } else {
        alert(res?.serverError || "Failed to update role");
      }
    } catch (err) {
      console.error(err);
      alert("Error updating role");
    } finally {
      setLoadingId(null);
    }
  };

  const roles = ["STUDENT", "COORDINATOR", "ADMIN"];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-end bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <div className="w-full md:w-96 relative">
          <label htmlFor="users-search-input" className="text-xs font-medium text-slate-400 mb-1 block">Search Users</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              id="users-search-input"
              type="text" 
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div className="text-sm">
          <p className="text-slate-400">Total Users: <strong className="text-white">{users.length}</strong></p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-visible">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-medium">Name & Email</th>
                <th className="px-6 py-4 font-medium">Contact & College</th>
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium text-center">Registrations</th>
                <th className="px-6 py-4 font-medium text-right">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    No users found matching "{search}".
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{user.name}</div>
                      <div className="text-xs text-slate-500">{user.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-slate-300">{user.phone}</div>
                      <div className="text-xs text-slate-500 truncate max-w-[200px]" title={user.college}>{user.college}</div>
                    </td>
                    <td className="px-6 py-4 relative">
                      <button 
                        onClick={() => setOpenDropdownId(openDropdownId === user.id ? null : user.id)}
                        disabled={loadingId === user.id}
                        className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                          user.role === 'ADMIN' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20 hover:bg-purple-500/20' :
                          user.role === 'COORDINATOR' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20' :
                          'bg-slate-500/10 text-slate-300 border-slate-500/20 hover:bg-slate-500/20'
                        }`}
                      >
                        {loadingId === user.id ? (
                          <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Shield className="w-3 h-3" />
                        )}
                        {user.role}
                        <ChevronDown className="w-3 h-3 opacity-50 ml-1" />
                      </button>

                      {openDropdownId === user.id && (
                        <>
                          <button
                            type="button"
                            aria-label="Close user role dropdown"
                            className="fixed inset-0 z-10 cursor-default bg-transparent border-0 p-0 w-full h-full"
                            onClick={() => setOpenDropdownId(null)}
                          />
                          <div className="absolute left-6 top-full mt-2 w-40 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-20 py-1 overflow-hidden">
                            {roles.map(r => (
                              <button
                                key={r}
                                onClick={() => handleRoleChange(user.id, r)}
                                className="w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700 flex items-center justify-between"
                              >
                                {r}
                                {user.role === r && <Check className="w-4 h-4 text-emerald-400" />}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-950 border border-slate-800 text-white font-medium">
                        {user.registrationCount}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-500 whitespace-nowrap">
                      {user.createdAt ? format(new Date(user.createdAt), 'MMM dd, yyyy') : 'N/A'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
