/**
 * Bare layout for the internal CF error page.
 * Passes children through without any wrapper so CloudflareErrorScreen
 * can output its own complete <html> document.
 */
export default function CfErrorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

