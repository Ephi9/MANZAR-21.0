import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { getCurrentUser } from '@/features/auth/dal';
import { MerchCartProvider } from '@/components/merch/MerchCartContext';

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
    <MerchCartProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar user={user ? { name: user.name, role: user.role } : null} />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </MerchCartProvider>
  );
}
