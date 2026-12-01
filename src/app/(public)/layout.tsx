import React from 'react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MerchCartProvider } from '@/components/merch/MerchCartContext';
import { RegistrationCartProvider } from '@/components/registration/RegistrationCartContext';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MerchCartProvider>
      <RegistrationCartProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      </RegistrationCartProvider>
    </MerchCartProvider>
  );
}
