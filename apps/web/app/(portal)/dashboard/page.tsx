// apps/web/app/(portal)/dashboard/page.tsx
import { DashboardClient } from './DashboardClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard'
};

export default async function DashboardPage() {
  return <DashboardClient />;
}