// apps/web/app/layout.tsx
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { getTenantConfig, getTenantSlugFromHeaders, generateThemeStyle } from '@/lib/tenant';
import { TenantProvider } from '../components/providers/TenantProvider';
import '@/styles/globals.css';
import '@/styles/theme.css';

export async function generateMetadata(): Promise<Metadata> {
  const headersList = headers();
  const slug = getTenantSlugFromHeaders(headersList);
  const tenant = await getTenantConfig(slug);

  return {
    title: {
      default: `${tenant?.company.name || 'WorkNest'} Portal`,
      template: `%s | ${tenant?.company.name || 'WorkNest'}`
    },
    description: tenant?.company.tagline || 'Employee Portal powered by WorkNest',
    icons: {
      icon: tenant?.company.faviconUrl || '/favicon.ico'
    }
  };
}

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const headersList = headers();
  const slug = getTenantSlugFromHeaders(headersList);
  const tenant = await getTenantConfig(slug);

  // Fallback to demo if tenant not found
  const resolvedTenant = tenant || (await getTenantConfig('demo'))!;

  // Generate CSS variables for this tenant's theme
  const themeVars = generateThemeStyle(resolvedTenant);

  return (
    <html lang={resolvedTenant.company.locale}>
      <head>
        {/* Inject tenant CSS variables at root */}
        <style>{`:root { ${themeVars} }`}</style>

        {/* Google Fonts - Inter */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <TenantProvider tenant={resolvedTenant}>
          {children}
        </TenantProvider>
      </body>
    </html>
  );
}