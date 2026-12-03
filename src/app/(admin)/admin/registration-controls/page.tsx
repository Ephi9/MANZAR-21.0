import { getRegistrationPolicy, DEFAULT_REGISTRATION_POLICY } from '@/features/registration/policy';
import { prisma } from '@/lib/db';
import { RegistrationControls } from './RegistrationControls';
import styles from '@/features/admin/components/admin-workspace.module.css';
import { verifyAdminSession } from '@/lib/admin-auth';

export default async function RegistrationControlsPage() {
  if (!(await verifyAdminSession())) return null;
  const data = await Promise.all([
    getRegistrationPolicy(),
    prisma.user.findMany({
      where: { deletedAt: null, OR: [{ collegeIdProofUrl: { not: null } }, { alumniGraduationYear: { not: null } }] },
      select: { id: true, name: true, verificationStatus: true, instituteName: true, collegeIdProofName: true, alumniProofName: true },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.registration.findMany({
      where: { deletedAt: null, collegeIdProofSnapshot: { not: null } },
      select: { id: true, user: { select: { name: true } }, event: { select: { title: true } } },
      orderBy: { createdAt: 'desc' },
    }),
  ]).catch(() => null);

  return <div className={styles.overview}>
    <header className={styles.recordHeader}><div><h1>Registration controls</h1><p>Manage event availability and review college ID and alumni proof.</p></div></header>
    {data ? <RegistrationControls policy={data[0]} competitions={DEFAULT_REGISTRATION_POLICY.competitionSlugs} accounts={data[1]} entries={data[2]} />
      : <p role="status" className={styles.notice}>Registration data is unavailable. Refresh to retry.</p>}
  </div>;
}
