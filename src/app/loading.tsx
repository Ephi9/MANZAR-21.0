export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white">
      <div className="flex flex-col items-center gap-6">
        <h1 className="text-4xl font-bold tracking-widest font-heading animate-pulse text-[var(--manzar-primary)]">
          MANZAR
        </h1>
        <div className="w-12 h-12 relative">
          {/* Subtle spinning loader */}
          <div className="absolute inset-0 rounded-full border-t-2 border-[var(--manzar-primary)] animate-spin opacity-80" />
          <div 
            className="absolute inset-2 rounded-full border-b-2 border-white/50 animate-spin opacity-60" 
            style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} 
          />
        </div>
      </div>
    </div>
  );
}
