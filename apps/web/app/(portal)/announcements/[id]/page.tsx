// apps/web/app/(portal)/announcements/[id]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { announcementsService } from '@/lib/services/announcements.service';
import { AnnouncementDetailClient } from './AnnouncementDetailClient';

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const announcement = await announcementsService.getAnnouncementById(params.id);
  
  if (!announcement) {
    return { title: 'Announcement Not Found' };
  }

  return {
    title: announcement.title,
    description: announcement.excerpt
  };
}

export default async function AnnouncementDetailPage({ params }: Props) {
  const announcement = await announcementsService.getAnnouncementById(params.id);

  if (!announcement) {
    notFound();
  }

  // Mark as read
  await announcementsService.markAsRead(params.id);

  return <AnnouncementDetailClient announcement={announcement} />;
}