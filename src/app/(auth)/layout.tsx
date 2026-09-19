import React from 'react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated gradient blob 1 */}
        <div 
          className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-[var(--manzar-primary)]/10 blur-[120px] mix-blend-screen animate-pulse" 
          style={{ animationDuration: '8s' }} 
        />
        {/* Animated gradient blob 2 */}
        <div 
          className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-blue-600/10 blur-[120px] mix-blend-screen animate-pulse" 
          style={{ animationDuration: '12s' }} 
        />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 w-full max-w-md px-4 sm:px-6">
        {children}
      </div>
    </div>
  );
}
