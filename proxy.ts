import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isAdminRoute = createRouteMatcher(['/admin(.*)']);
const isClientRoute = createRouteMatcher(['/app(.*)']);

export default clerkMiddleware(async (auth, req) => {
  if (isAdminRoute(req) || isClientRoute(req)) {
    const { userId } = await auth();
    if (!userId) return NextResponse.redirect(new URL('/sign-in', req.url));
  }

  const reqHeaders = new Headers(req.headers);
  reqHeaders.set('x-pathname', req.nextUrl.pathname);
  return NextResponse.next({ request: { headers: reqHeaders } });
});

export const config = {
  matcher: [
    '/((?!_next|_vercel|solar-demo(?:/|$)|accounting-demo(?:/|$)|dental-demo(?:/|$)|medspa-demo(?:/|$)|salon-demo(?:/|$)|retail-demo(?:/|$)|cafe-demo(?:/|$)|hotel-demo(?:/|$)|restaurant-demo(?:/|$)|real-estate-demo(?:/|$)|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|txt|xml)).*)',
    '/(api|trpc)(.*)',
  ],
};
