// apps/web/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { headers } from 'next/headers';
import type { CSSProperties } from 'react';
import { getTenantConfig, getTenantSlugFromHeaders, generateThemeCssVariables } from '@/lib/types/tenant';
import { TenantProvider } from '../components/providers/TenantProvider';
import '@/styles/globals.css';
import '@/styles/theme.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap'
});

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
  const themeVars = generateThemeCssVariables(resolvedTenant) as CSSProperties;

  return (
    <html lang={resolvedTenant.company.locale} style={themeVars}>
      <body className={inter.className}>
        <TenantProvider tenant={resolvedTenant}>
          {children}
        </TenantProvider>
      </body>
    </html>
  );
}