// apps/web/app/(portal)/layout.tsx
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getTenantConfig, getTenantSlugFromHeaders } from '@/lib/types/tenant';
import { Sidebar } from '@/components/common/Sidebar/Sidebar';
import { Topbar } from '@/components/common/Topbar/Topbar';
import styles from './portal.module.css';

export default async function PortalLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const headersList = headers();
  const slug = getTenantSlugFromHeaders(headersList);
  const tenant = await getTenantConfig(slug);

  if (!tenant || !tenant.isActive) {
    redirect('/login');
  }

  return (
    <div className={styles.portalLayout}>
      <Sidebar />
      <div className={styles.mainArea}>
        <Topbar />
        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}