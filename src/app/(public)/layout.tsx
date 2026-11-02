import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { verifySession } from '@/features/auth/dal';
import { prisma } from '@/lib/db';
import { MerchCartProvider } from '@/components/merch/MerchCartContext';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let user = null;
  try {
    const session = await verifySession();
    if (session.isAuth && session.userId) {
      user = await prisma.user.findUnique({
        where: { id: session.userId },
        select: { name: true, role: true },
      });
    }
  } catch {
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
