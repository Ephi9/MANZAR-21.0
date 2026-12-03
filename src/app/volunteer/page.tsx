import { verifyStaffSession } from '@/lib/admin-auth';
import Scanner from '../(admin)/admin/check-in/page';
import { VolunteerLogin, VolunteerLogout } from './VolunteerLogin';

export const dynamic = 'force-dynamic';

export default async function VolunteerPage() {
  const session = await verifyStaffSession();
  return <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-12">
    {session ? <><VolunteerLogout /><Scanner /></> : <VolunteerLogin />}
  </main>;
}
