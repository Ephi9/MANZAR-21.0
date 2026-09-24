/**
 * Route-level loading indicator.
 *
 * Shows a slim animated progress bar at the very top of the viewport
 * plus a centered branded spinner for slow route transitions.
 * The page behind stays visible — no full-screen black overlay.
 */
export default function Loading() {
  return (
    <>
      {/* Top progress bar — always visible, non-blocking */}
      <div
        className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none"
        aria-hidden="true"
      >
        <div className="h-[2px] w-full overflow-hidden bg-zinc-900/50">
          <div
            className="h-full w-1/3 bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 rounded-full"
            style={{
              animation: 'loadSlide 1.2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      {/* Centered spinner for longer loads — translucent, no blackout */}
      <div className="fixed inset-0 z-[9998] flex items-center justify-center pointer-events-none">
        <div className="flex flex-col items-center gap-4 opacity-60">
          <div className="w-8 h-8 relative">
            <div
              className="absolute inset-0 rounded-full border-2 border-transparent"
              style={{
                borderTopColor: 'var(--manzar-primary, #6366f1)',
                animation: 'spin 0.8s linear infinite',
              }}
            />
            <div
              className="absolute inset-1.5 rounded-full border-2 border-transparent"
              style={{
                borderBottomColor: 'rgba(255,255,255,0.35)',
                animation: 'spin 1.2s linear infinite reverse',
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes loadSlide {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </>
  );
}
