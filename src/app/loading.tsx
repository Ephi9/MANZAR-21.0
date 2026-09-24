export default function Loading() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none" aria-hidden="true">
      {/* Sleek top-edge glowing progress bar (zero full-screen blackout) */}
      <div className="h-[2.5px] w-full bg-gradient-to-r from-amber-400 via-indigo-500 to-purple-500 animate-pulse shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
    </div>
  );
}
