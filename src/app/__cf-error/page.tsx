/**
 * Internal route: /__cf-error
 * The middleware rewrites non-admin visitors here when the
 * `maintenance_cloudflare` SiteContent flag is enabled.
 * Returns a full standalone HTML document — no Next.js layout wrapping.
 */
import { CloudflareErrorScreen } from '@/components/ui/cloudflare-error-screen';

export default function CfErrorPage() {
  return <CloudflareErrorScreen />;
}

