import { NextResponse } from 'next/server';
import { decrypt } from '@/lib/session';

const protectedRoutes = ['/dashboard'];
const publicRoutes = ['/login', '/signup', '/'];

export async function middleware(request) {
  const path = request.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.some((route) => path.startsWith(route));
  const isPublicRoute = publicRoutes.includes(path);

  // Read session cookie
  const sessionCookie = request.cookies.get('peblo_session')?.value;
  const session = sessionCookie ? await decrypt(sessionCookie) : null;
  const isAuthenticated = !!session && new Date(session.expiresAt) > new Date();

  // Redirect unauthenticated users away from protected routes
  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.nextUrl));
  }

  // Redirect authenticated users away from login/signup
  if (isPublicRoute && isAuthenticated && (path === '/login' || path === '/signup')) {
    return NextResponse.redirect(new URL('/dashboard', request.nextUrl));
  }

  // Redirect root to dashboard if authenticated
  if (path === '/' && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', request.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|share).*)'],
};
