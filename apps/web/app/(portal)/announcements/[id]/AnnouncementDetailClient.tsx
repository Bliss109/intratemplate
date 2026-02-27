'use client';
// apps/web/app/(portal)/announcements/[id]/AnnouncementDetailClient.tsx

import { useState, useCallback, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  FiArrowLeft, FiMapPin, FiCheckCircle, FiCircle,
  FiDownload, FiShare2, FiClock, FiEye,
  FiMail, FiCalendar, FiPaperclip, FiTag,
  FiCheck, FiUsers
} from 'react-icons/fi';
import { announcementsService } from '@/lib/services/announcements.service';
import {
  ANNOUNCEMENT_CATEGORIES,
  ANNOUNCEMENT_PRIORITIES,
  type Announcement,
  type AnnouncementAttachment,
} from '@/lib/types/announcements';
import { formatDate, formatTimeAgo, formatFileSize } from '@worknest/utils';
import { useTenant } from '@/components/providers/TenantProvider';
import styles from './detail.module.css';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Props {
  announcement: Announcement;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

function getAttachmentIcon(mimeType: string): string {
  if (mimeType.includes('pdf'))   return '📄';
  if (mimeType.includes('word'))  return '📝';
  if (mimeType.includes('excel') || mimeType.includes('spreadsheet')) return '📊';
  if (mimeType.includes('image')) return '🖼️';
  if (mimeType.includes('zip') || mimeType.includes('archive')) return '🗜️';
  return '📎';
}

// ─── Sub-components ───────────────────────────────────────────────────────────

// ── Attachment row ───────────────────────────────────────────────────────────

function AttachmentItem({ attachment }: { attachment: AnnouncementAttachment }) {
  return (
    <a
      href={attachment.url}
      className={styles.attachmentItem}
      download={attachment.name}
      aria-label={`Download ${attachment.name} (${formatFileSize(attachment.size)})`}
      onClick={e => e.stopPropagation()}
    >
      <span className={styles.attachmentIcon} aria-hidden="true">
        {getAttachmentIcon(attachment.type)}
      </span>
      <div className={styles.attachmentInfo}>
        <span className={styles.attachmentName}>{attachment.name}</span>
        <span className={styles.attachmentMeta}>
          {formatFileSize(attachment.size)}
          {attachment.uploadedAt && (
            <> · <time dateTime={attachment.uploadedAt}>{formatDate(attachment.uploadedAt)}</time></>
          )}
        </span>
      </div>
      <FiDownload
        className={styles.attachmentDownload}
        size={16}
        aria-hidden="true"
      />
    </a>
  );
}

// ── Sidebar info row ─────────────────────────────────────────────────────────

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={styles.detailRow}>
      <span className={styles.detailLabel}>{label}</span>
      <span className={styles.detailValue}>{children}</span>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function AnnouncementDetailClient({ announcement: initial }: Props) {
  const { tenant } = useTenant();

  // ── State ────────────────────────────────────────────────────────────────
  const [announcement, setAnnouncement] = useState<Announcement>(initial);
  const [actionLoading, setActionLoading] = useState<string | null>(null); // which action is in-flight
  const [shareFeedback, setShareFeedback] = useState(false);
  const shareFeedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const category = ANNOUNCEMENT_CATEGORIES[announcement.category];
  const priority = ANNOUNCEMENT_PRIORITIES[announcement.priority];

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (shareFeedbackTimer.current) clearTimeout(shareFeedbackTimer.current);
    };
  }, []);

  // ── Actions ──────────────────────────────────────────────────────────────

  const handleTogglePin = useCallback(async () => {
    const next = !announcement.isPinned;
    setAnnouncement(prev => ({ ...prev, isPinned: next })); // optimistic
    setActionLoading('pin');
    try {
      await announcementsService.togglePin(announcement.id);
    } catch {
      setAnnouncement(prev => ({ ...prev, isPinned: !next })); // rollback
    } finally {
      setActionLoading(null);
    }
  }, [announcement.id, announcement.isPinned]);

  const handleToggleRead = useCallback(async () => {
    const next = !announcement.isRead;
    setAnnouncement(prev => ({ ...prev, isRead: next })); // optimistic
    setActionLoading('read');
    try {
      if (next) {
        await announcementsService.markAsRead(announcement.id);
      } else {
        await announcementsService.markAsUnread(announcement.id);
      }
    } catch {
      setAnnouncement(prev => ({ ...prev, isRead: !next })); // rollback
    } finally {
      setActionLoading(null);
    }
  }, [announcement.id, announcement.isRead]);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    const shareData = {
      title: announcement.title,
      text:  announcement.excerpt,
      url,
    };
    try {
      if (navigator.share && navigator.canShare?.(shareData)) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(url);
        // Show "Copied!" feedback briefly
        setShareFeedback(true);
        shareFeedbackTimer.current = setTimeout(() => setShareFeedback(false), 2000);
      }
    } catch {
      // User cancelled share — no action needed
    }
  }, [announcement.title, announcement.excerpt]);

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div className={styles.page}>

      {/* ── Back navigation ───────────────────────────────────────── */}
      <Link href="/announcements" className={styles.backLink} aria-label="Back to announcements list">
        <FiArrowLeft size={16} aria-hidden="true" />
        Announcements
      </Link>

      <div className={styles.layout}>

        {/* ── Main article ──────────────────────────────────────────── */}
        <article className={styles.article} aria-label={announcement.title}>

          {/* Article header */}
          <header className={styles.articleHeader}>

            {/* Badges */}
            <div className={styles.badgeRow}>
              {announcement.isPinned && (
                <span className={styles.badge} data-variant="pinned" aria-label="Pinned">
                  <FiMapPin size={11} aria-hidden="true" />
                  Pinned
                </span>
              )}
              <span
                className={styles.badge}
                data-variant="category"
                style={{
                  background: `color-mix(in srgb, ${category.color} 12%, transparent)`,
                  color: category.color,
                } as React.CSSProperties}
              >
                <span aria-hidden="true">{category.icon}</span>
                {category.label}
              </span>
              <span
                className={styles.badge}
                data-variant="priority"
                style={{
                  background: `color-mix(in srgb, ${priority.color} 12%, transparent)`,
                  color: priority.color,
                } as React.CSSProperties}
              >
                <span aria-hidden="true">{priority.icon}</span>
                {priority.label}
              </span>
            </div>

            {/* Title */}
            <h1 className={styles.title}>{announcement.title}</h1>

            {/* Meta row */}
            <div className={styles.metaRow} aria-label="Post details">
              <span className={styles.metaItem}>
                <FiCalendar size={14} aria-hidden="true" />
                <time dateTime={announcement.publishedAt}>
                  {formatDate(announcement.publishedAt)}
                </time>
              </span>
              {announcement.updatedAt && announcement.updatedAt !== announcement.publishedAt && (
                <span className={styles.metaItem}>
                  <FiClock size={14} aria-hidden="true" />
                  Updated <time dateTime={announcement.updatedAt}>{formatTimeAgo(announcement.updatedAt)}</time>
                </span>
              )}
              <span className={styles.metaItem} aria-label={`${announcement.views} views`}>
                <FiEye size={14} aria-hidden="true" />
                {announcement.views.toLocaleString()} views
              </span>
            </div>

            {/* Action bar */}
            <div className={styles.actionBar} role="toolbar" aria-label="Announcement actions">
              <button
                className={`${styles.actionBtn} ${announcement.isPinned ? styles.actionBtnActive : ''}`}
                onClick={handleTogglePin}
                disabled={actionLoading === 'pin'}
                aria-label={announcement.isPinned ? 'Unpin this announcement' : 'Pin this announcement'}
                aria-pressed={announcement.isPinned}
              >
                <FiMapPin size={15} aria-hidden="true" />
                {announcement.isPinned ? 'Pinned' : 'Pin'}
              </button>

              <button
                className={`${styles.actionBtn} ${announcement.isRead ? styles.actionBtnActive : ''}`}
                onClick={handleToggleRead}
                disabled={actionLoading === 'read'}
                aria-label={announcement.isRead ? 'Mark as unread' : 'Mark as read'}
                aria-pressed={announcement.isRead}
              >
                {announcement.isRead
                  ? <FiCheckCircle size={15} aria-hidden="true" />
                  : <FiCircle      size={15} aria-hidden="true" />
                }
                {announcement.isRead ? 'Read' : 'Mark read'}
              </button>

              <button
                className={`${styles.actionBtn} ${shareFeedback ? styles.actionBtnSuccess : ''}`}
                onClick={handleShare}
                aria-label={shareFeedback ? 'Link copied to clipboard' : 'Share or copy link'}
                aria-live="polite"
              >
                {shareFeedback
                  ? <FiCheck   size={15} aria-hidden="true" />
                  : <FiShare2  size={15} aria-hidden="true" />
                }
                {shareFeedback ? 'Copied!' : 'Share'}
              </button>
            </div>

          </header>

          {/* Rich text content */}
          <div
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: announcement.content }}
          />

          {/* Attachments section */}
          {announcement.attachments.length > 0 && (
            <section className={styles.attachmentsSection} aria-label="Attachments">
              <h2 className={styles.sectionTitle}>
                <FiPaperclip size={16} aria-hidden="true" />
                Attachments
                <span className={styles.sectionCount} aria-label={`${announcement.attachments.length} files`}>
                  {announcement.attachments.length}
                </span>
              </h2>
              <div className={styles.attachmentsList}>
                {announcement.attachments.map(att => (
                  <AttachmentItem key={att.id} attachment={att} />
                ))}
              </div>
            </section>
          )}

          {/* Tags */}
          {announcement.tags.length > 0 && (
            <footer className={styles.tagsFooter} aria-label="Tags">
              <FiTag size={13} className={styles.tagsIcon} aria-hidden="true" />
              <div className={styles.tagList} role="list">
                {announcement.tags.map(tag => (
                  <span key={tag} className={styles.tag} role="listitem">
                    #{tag}
                  </span>
                ))}
              </div>
            </footer>
          )}

        </article>

        {/* ── Sidebar ───────────────────────────────────────────────── */}
        <aside className={styles.sidebar} aria-label="Announcement details">

          {/* Author card */}
          <div className={styles.sideCard}>
            <h2 className={styles.sideCardTitle}>Posted by</h2>

            <div className={styles.authorBlock}>
              <div className={styles.authorAvatar} aria-hidden="true">
                {getInitials(announcement.author.name)}
              </div>
              <div className={styles.authorMeta}>
                <span className={styles.authorName}>{announcement.author.name}</span>
                <span className={styles.authorJobTitle}>{announcement.author.jobTitle}</span>
                <span className={styles.authorDept}>{announcement.author.department}</span>
              </div>
            </div>

            <a
              href={`mailto:${announcement.author.email}`}
              className={styles.emailBtn}
              aria-label={`Email ${announcement.author.name}`}
            >
              <FiMail size={14} aria-hidden="true" />
              Send email
            </a>
          </div>

          {/* Details card */}
          <div className={styles.sideCard}>
            <h2 className={styles.sideCardTitle}>Details</h2>
            <div className={styles.detailsList}>
              <DetailRow label="Category">
                <span style={{ color: category.color }}>
                  {category.icon} {category.label}
                </span>
              </DetailRow>
              <DetailRow label="Priority">
                <span style={{ color: priority.color }}>
                  {priority.icon} {priority.label}
                </span>
              </DetailRow>
              <DetailRow label="Published">
                <time dateTime={announcement.publishedAt}>
                  {formatDate(announcement.publishedAt)}
                </time>
              </DetailRow>
              {announcement.expiresAt && (
                <DetailRow label="Expires">
                  <time dateTime={announcement.expiresAt}>
                    {formatDate(announcement.expiresAt)}
                  </time>
                </DetailRow>
              )}
              <DetailRow label="Views">
                {announcement.views.toLocaleString()}
              </DetailRow>
              <DetailRow label="Status">
                {announcement.isRead ? (
                  <span className={styles.statusBadge} data-status="read">
                    <FiCheckCircle size={11} aria-hidden="true" />
                    Read
                  </span>
                ) : (
                  <span className={styles.statusBadge} data-status="unread">
                    Unread
                  </span>
                )}
              </DetailRow>
            </div>
          </div>

          {/* Target audience */}
          {announcement.targetDepartments && announcement.targetDepartments.length > 0 && (
            <div className={styles.sideCard}>
              <h2 className={styles.sideCardTitle}>
                <FiUsers size={13} aria-hidden="true" />
                Target audience
              </h2>
              <ul className={styles.audienceList} aria-label="Target departments">
                {announcement.targetDepartments.map(dept => (
                  <li key={dept} className={styles.audienceItem}>
                    {dept}
                  </li>
                ))}
              </ul>
            </div>
          )}

        </aside>
      </div>
    </div>
  );
}