import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { getCurrentUser } from '@/features/auth/dal';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let user = null;
  try {
    user = await getCurrentUser();
  } catch {
    // Unauthenticated visitors are allowed on public pages
    user = null;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar user={user ? { name: user.name, role: user.role } : null} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
