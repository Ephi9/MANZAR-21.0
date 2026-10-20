import { getAnnouncementsAdmin, getSiteContentByKeyAdmin } from '@/features/admin/service';
import ContentClient from './ContentClient';

export const metadata = {
  title: 'CMS & Content — MANZAR 21.0 Admin',
  description: 'Manage festival announcements, copy, and global site settings.',
};

export default async function AdminContentPage() {
  const [announcements, siteSettings] = await Promise.all([
    getAnnouncementsAdmin(),
    getSiteContentByKeyAdmin('site_settings'),
  ]);

  const formattedAnnouncements = announcements.map((a) => ({
    id: a.id,
    title: a.title,
    content: a.content,
    priority: a.priority,
    active: a.active,
    createdAt: a.createdAt.toISOString(),
  }));

  const initialSettings = (siteSettings?.value as any) || {
    heroTitle: 'MANZAR 21.0',
    heroSubtitle: 'The premier cultural festival of ICT Mumbai. Bigger, bolder, and fully immersive.',
    maintenanceMode: false,
    allowRegistrations: true,
  };

  return (
    <ContentClient
      initialAnnouncements={formattedAnnouncements}
      initialSettings={initialSettings}
    />
  );
}
