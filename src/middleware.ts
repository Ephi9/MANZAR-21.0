import { NextRequest, NextResponse } from 'next/server';
import { decrypt } from '@/lib/session';
import { SESSION_COOKIE_NAME } from '@/lib/constants';

const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/register',
  '/events',
  '/schedule',
  '/gallery',
  '/about',
  '/awaaz',
  '/awwaz',
  '/verify',
  '/merch',
  '/demo',
];

const PUBLIC_PREFIXES = ['/events/', '/register/', '/verify/', '/merch/', '/api/webhooks/', '/api/sheets/'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Exclude static routes and files with extensions
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/static') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // ── Cloudflare Error Mode ────────────────────────────────────────────────────
  // Admin panel, the CF error route itself, and internal API routes always bypass
  // so the admin can still toggle it off and the app keeps functioning.
  const bypassCf =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/__cf-error') ||
    pathname.startsWith('/api/');

  if (!bypassCf) {
    // Read the CF mode flag from a cookie set by the toggle action.
    // The server action sets `cf_error_mode=1` cookie on enable and clears it on disable.
    // This avoids a DB round-trip on every request.
    const cfMode = request.cookies.get('cf_error_mode')?.value;
    if (cfMode === '1') {
      // Rewrite to the internal error page — keeps URL intact so users see the original URL
      return NextResponse.rewrite(new URL('/__cf-error', request.url));
    }
  }
  // ────────────────────────────────────────────────────────────────────────────

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname) || 
    PUBLIC_PREFIXES.some(prefix => pathname.startsWith(prefix));

  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  let session = null;
  
  if (sessionCookie) {
    session = await decrypt(sessionCookie);
  }

  // Redirect to dashboard if logged in and trying to access login/register
  if (session && (pathname === '/login' || pathname === '/register')) {
    let redirectPath = '/dashboard';
    if (session.role === 'ADMIN') redirectPath = '/admin';
    return NextResponse.redirect(new URL(redirectPath, request.url));
  }

  // Require auth for protected routes
  if (!isPublicRoute && !session) {
    const url = new URL('/login', request.url);
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }
  
  // Check admin role
  if (pathname.startsWith('/admin') && session?.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|css|js)$).*)',
  ],
};
