import { getRegistrationsAdmin } from "@/features/admin/service";
import RegistrationsClient from "./RegistrationsClient";

export default async function RegistrationsPage() {
  const rawData = await getRegistrationsAdmin();
  
  // Serialize data for client component (Dates become strings, flatten tickets)
  const registrations = (rawData || []).map((reg: any) => ({
    id: reg.id,
    status: reg.status,
    createdAt: reg.createdAt?.toISOString?.() || reg.createdAt,
    ticket: reg.tickets?.[0] ? {
      code: reg.tickets[0].ticketCode,
      status: reg.tickets[0].status,
    } : null,
    user: {
      name: reg.user?.name || 'Unknown',
      email: reg.user?.email || 'N/A',
      phone: reg.user?.phone || 'N/A',
      college: reg.user?.college || 'N/A',
    },
    event: {
      title: reg.event?.title || 'Unknown Event',
    }
  }));

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Registrations</h1>
        <p className="text-slate-400">Manage and view all event registrations.</p>
      </div>
      
      <RegistrationsClient initialData={registrations} />
    </div>
  );
}
