// apps/web/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Domains that are WorkNest platform (not tenants)
const PLATFORM_DOMAINS = [
  'worknest.com',
  'www.worknest.com',
  'admin.worknest.com'
];

// Routes that are public (no auth required)
const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/register',
  '/pricing',
  '/features',
  '/about',
  '/contact',
  '/api/auth'
];

export function middleware(request: NextRequest) {
  const { pathname, hostname } = request.nextUrl;

  // ─── 1. Resolve tenant from hostname ───────────────────
  const tenantSlug = resolveTenantSlug(hostname);

  // ─── 2. Platform routes (marketing, admin) ─────────────
  if (!tenantSlug) {
    // Let platform routes pass through normally
    return NextResponse.next();
  }

  // ─── 3. Inject tenant slug into headers ────────────────
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-tenant-slug', tenantSlug);
  requestHeaders.set('x-tenant-hostname', hostname);

  // ─── 4. Auth check for protected portal routes ─────────
  const isPublicRoute = PUBLIC_ROUTES.some(route =>
    pathname === route || pathname.startsWith('/api/auth')
  );

  if (!isPublicRoute) {
    const token = request.cookies.get('worknest_token');

    if (!token) {
      // Redirect to login with return URL
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('returnUrl', pathname);
      loginUrl.searchParams.set('tenant', tenantSlug);
      return NextResponse.redirect(loginUrl);
    }
  }

  // ─── 5. Rewrite URL for path-based tenants ─────────────
  // worknest.com/acme/dashboard → /dashboard (with tenant header)
  const pathBasedMatch = pathname.match(/^\/([a-z0-9-]+)(\/.*)?$/);
  if (hostname === 'worknest.com' && pathBasedMatch) {
    const [, slug, rest = '/dashboard'] = pathBasedMatch;
    if (!PLATFORM_DOMAINS.includes(hostname)) {
      requestHeaders.set('x-tenant-slug', slug);
      return NextResponse.rewrite(
        new URL(rest, request.url),
        { request: { headers: requestHeaders } }
      );
    }
  }

  return NextResponse.next({
    request: { headers: requestHeaders }
  });
}

/**
 * Resolve tenant slug from hostname
 *
 * Supports:
 * - acme.worknest.com → "acme"
 * - portal.acme.com   → "acme" (via custom domain lookup)
 * - worknest.com/acme → handled via URL rewrite above
 */
function resolveTenantSlug(hostname: string): string | null {
  // Remove port if present (localhost:3000)
  const host = hostname.split(':')[0];

  // Subdomain pattern: acme.worknest.com
  const subdomainMatch = host.match(/^([a-z0-9-]+)\.worknest\.com$/);
  if (subdomainMatch) {
    const subdomain = subdomainMatch[1];
    // Exclude platform subdomains
    if (!['www', 'admin', 'api', 'app'].includes(subdomain)) {
      return subdomain;
    }
    return null;
  }

  // Custom domain: portal.acme.com
  // These are resolved via API/database lookup
  // For now, return hostname as tenant identifier
  const isWorknestDomain = host.endsWith('.worknest.com') ||
    host === 'worknest.com' ||
    host === 'localhost';

  if (!isWorknestDomain) {
    // Custom domain - slug will be resolved from DB
    return `custom:${host}`;
  }

  // Localhost development
  if (host === 'localhost') {
    // Use query param for dev: localhost:3000?tenant=acme
    return null; // Handled in TenantProvider
  }

  return null;
}

export const config = {
  matcher: [
    // Match all routes except static files
    '/((?!_next/static|_next/image|favicon.ico|public).*)'
  ]
};