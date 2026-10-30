import React from 'react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full bg-background overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-[var(--manzar-primary)]/8 blur-[140px] mix-blend-screen animate-pulse"
          style={{ animationDuration: '8s' }}
        />
        <div
          className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-violet-600/8 blur-[160px] mix-blend-screen animate-pulse"
          style={{ animationDuration: '12s' }}
        />
      </div>

      {/* Full-width content — SignInPage manages its own internal layout */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
