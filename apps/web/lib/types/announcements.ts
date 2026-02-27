// apps/web/lib/types/announcements.ts

export type AnnouncementPriority = 'critical' | 'high' | 'normal' | 'low';
export type AnnouncementCategory = 
  | 'hr' 
  | 'it' 
  | 'finance' 
  | 'operations' 
  | 'general' 
  | 'legal' 
  | 'marketing'
  | 'compliance'
  | 'safety';

export type AnnouncementStatus = 'published' | 'draft' | 'archived';

export interface AnnouncementAuthor {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  department: string;
  jobTitle: string;
}

export interface AnnouncementAttachment {
  id: string;
  name: string;
  url: string;
  size: number; // bytes
  type: string; // mime type
  uploadedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string; // HTML content
  excerpt: string; // Plain text summary
  author: AnnouncementAuthor;
  category: AnnouncementCategory;
  priority: AnnouncementPriority;
  status: AnnouncementStatus;
  publishedAt: string;
  updatedAt?: string;
  expiresAt?: string;
  isPinned: boolean;
  isRead: boolean;
  attachments: AnnouncementAttachment[];
  views: number;
  tags: string[];
  targetDepartments?: string[]; // null = all departments
}

export interface AnnouncementFilters {
  category?: AnnouncementCategory;
  priority?: AnnouncementPriority;
  search?: string;
  pinned?: boolean;
  unread?: boolean;
  archived?: boolean;
}

// Category metadata
export const ANNOUNCEMENT_CATEGORIES: Record<AnnouncementCategory, {
  label: string;
  color: string;
  icon: string;
}> = {
  hr: { label: 'Human Resources', color: '#9c27b0', icon: '👥' },
  it: { label: 'IT', color: '#2196f3', icon: '💻' },
  finance: { label: 'Finance', color: '#4caf50', icon: '💰' },
  operations: { label: 'Operations', color: '#ff9800', icon: '⚙️' },
  general: { label: 'General', color: '#607d8b', icon: '📢' },
  legal: { label: 'Legal', color: '#f44336', icon: '⚖️' },
  marketing: { label: 'Marketing', color: '#e91e63', icon: '📣' },
  compliance: { label: 'Compliance', color: '#673ab7', icon: '✓' },
  safety: { label: 'Safety', color: '#ff5722', icon: '⚠️' }
};

// Priority metadata
export const ANNOUNCEMENT_PRIORITIES: Record<AnnouncementPriority, {
  label: string;
  color: string;
  icon: string;
}> = {
  critical: { label: 'Critical', color: '#d32f2f', icon: '🔴' },
  high: { label: 'High', color: '#f57c00', icon: '🟡' },
  normal: { label: 'Normal', color: '#1976d2', icon: '🔵' },
  low: { label: 'Low', color: '#616161', icon: '⚪' }
};