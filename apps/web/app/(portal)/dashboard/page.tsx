// apps/web/app/(portal)/dashboard/page.tsx
import { headers } from 'next/headers';
import { getTenantConfig, getTenantSlugFromHeaders } from '@/lib/tenant';
import { DashboardClient } from './DashboardClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard'
};

export default async function DashboardPage() {
  const headersList = headers();
  const slug = getTenantSlugFromHeaders(headersList);
  const tenant = await getTenantConfig(slug);

  return <DashboardClient tenant={tenant!} />;
}