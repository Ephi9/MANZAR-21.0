import { NextRequest, NextResponse } from 'next/server';
import { decrypt } from '@/lib/session';
import { SESSION_COOKIE_NAME } from '@/lib/constants';

const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/register',
  '/events',
  '/schedule',
  '/archive',
  '/cart',
  '/gallery',
  '/about',
  '/awaaz',
  '/awwaz',
  '/verify',
  '/merch',
  '/demo',
  '/volunteer',
];

const PUBLIC_PREFIXES = ['/events/', '/register/', '/verify/', '/merch/', '/api/webhooks/'];

// In-memory cache for global Cloudflare error mode
let cfEnabledCache = false;
let cfLastFetchTime = 0;
const CF_CACHE_TTL = 60000; // 60 seconds TTL to avoid DB/HTTP roundtrips on every request

const ALLOWED_INTERNAL_HOSTS = new Set([
  'localhost',
  '127.0.0.1',
  'manzar21.me',
  'www.manzar21.me',
]);

function isAllowedHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    ALLOWED_INTERNAL_HOSTS.has(host) ||
    host.endsWith('.manzar21.me') ||
    host.endsWith('.vercel.app')
  );
}

async function checkGlobalCfMode(request: NextRequest): Promise<boolean> {
  const cookieVal = request.cookies.get('cf_error_mode')?.value;
  if (cookieVal === '1') return true;

  if (process.env.MAINTENANCE_CLOUDFLARE_ENABLED === 'true') {
    return true;
  }

  // In local development, avoid self-HTTP roundtrips that block Turbopack/Next.js dev server
  if (process.env.NODE_ENV !== 'production') {
    return false;
  }

  const now = Date.now();
  if (now - cfLastFetchTime < CF_CACHE_TTL) {
    return cfEnabledCache;
  }

  try {
    // Validate origin and host allowlist to prevent Server-Side Request Forgery (SSRF)
    const appUrl = process.env.NEXT_PUBLIC_APP_URL;
    let baseOrigin: string;

    if (appUrl) {
      const parsedAppUrl = new URL(appUrl);
      if (
        (parsedAppUrl.protocol === 'http:' || parsedAppUrl.protocol === 'https:') &&
        isAllowedHost(parsedAppUrl.hostname)
      ) {
        baseOrigin = parsedAppUrl.origin;
      } else {
        baseOrigin = 'http://127.0.0.1:3000';
      }
    } else {
      const reqUrl = request.nextUrl;
      if (
        (reqUrl.protocol === 'http:' || reqUrl.protocol === 'https:') &&
        isAllowedHost(reqUrl.hostname)
      ) {
        baseOrigin = reqUrl.origin;
      } else {
        return cfEnabledCache;
      }
    }

    const statusUrl = new URL('/api/maintenance/status', baseOrigin);
    if (!isAllowedHost(statusUrl.hostname) || (statusUrl.protocol !== 'http:' && statusUrl.protocol !== 'https:')) {
      return cfEnabledCache;
    }

    const res = await fetch(statusUrl, {
      headers: { 'x-internal': '1' },
      signal: AbortSignal.timeout(500),
    });
    if (res.ok) {
      const data = await res.json();
      cfEnabledCache = data?.enabled === true;
      cfLastFetchTime = now;
      return cfEnabledCache;
    }
  } catch {
    // If request fails or times out, safely return the current cached value
  }

  return cfEnabledCache;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Fetch Metadata resource isolation for state-changing API routes (fast early exit)
  if (pathname.startsWith('/api/')) {
    const resHeaders = new Headers();
    resHeaders.set('Vary', 'Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site');

    if (!pathname.startsWith('/api/webhooks/')) {
      const fetchSite = request.headers.get('sec-fetch-site');
      const isMutation = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method);
      if (isMutation && fetchSite === 'cross-site') {
        return new NextResponse('Forbidden', { status: 403, headers: resHeaders });
      }
    }

    return NextResponse.next({ headers: resHeaders });
  }

  // Exclude static routes and files with extensions
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/static') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  let session = null;
  
  if (sessionCookie) {
    session = await decrypt(sessionCookie);
  }

  // ── Cloudflare Error Mode ────────────────────────────────────────────────────
  // Admin panel, the CF error route itself, internal API routes, and logged-in admins
  // always bypass so administrators can inspect and toggle without being locked out.
  const bypassCf =
    session?.role === 'ADMIN' ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/__cf-error') ||
    pathname.startsWith('/api/');

  if (!bypassCf) {
    const isCfEnabled = await checkGlobalCfMode(request);
    if (isCfEnabled) {
      // Rewrite to the internal error page — keeps URL intact so visitors see original URL
      return NextResponse.rewrite(new URL('/__cf-error', request.url));
    }
  }
  // ────────────────────────────────────────────────────────────────────────────

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname) || 
    PUBLIC_PREFIXES.some(prefix => pathname.startsWith(prefix));
  if (session?.role === 'COORDINATOR' && !isPublicRoute) {
    return NextResponse.redirect(new URL('/volunteer', request.url));
  }

  // Redirect to dashboard if logged in and trying to access login/register
  if (session && (pathname === '/login' || pathname === '/register')) {
    if (pathname === '/register') return NextResponse.redirect(new URL('/cart', request.url));
    let redirectPath = '/dashboard';
    if (session.role === 'ADMIN') redirectPath = '/admin';
    return NextResponse.redirect(new URL(redirectPath, request.url));
  }

  // ── Admin Route Isolation ───────────────────────────────────────────────────
  // Admin access can only be strictly done through the URL (/admin)
  // Direct access to /admin opens the dedicated UID & PWD login gate.
  // Any sub-routes (/admin/events, etc.) require an active ADMIN session or redirect to /admin.
  if (pathname.startsWith('/admin')) {
    if (!session || session.role !== 'ADMIN') {
      if (pathname === '/admin') {
        return NextResponse.next();
      }
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    return NextResponse.next();
  }
  // ────────────────────────────────────────────────────────────────────────────

  // Require auth for other protected routes (e.g. /dashboard)
  if (!isPublicRoute && !session) {
    const url = new URL('/login', request.url);
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|css|js)$).*)',
  ],
};
