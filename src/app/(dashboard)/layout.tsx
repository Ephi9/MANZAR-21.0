import { DashboardNav } from '@/components/navigation/DashboardNav';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#09090d] text-white font-sans selection:bg-violet-300 selection:text-black">
    <DashboardNav />
    <main className="pt-20 sm:pt-24 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">{children}</main>
  </div>;
}
