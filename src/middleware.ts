import { NextRequest, NextResponse } from 'next/server';
import { decrypt, updateSession } from '@/lib/session';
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
