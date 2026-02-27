'use client';
// apps/web/app/(portal)/announcements/AnnouncementsClient.tsx

import {
  useState, useEffect, useCallback,
  useRef, useTransition, useDeferredValue
} from 'react';
import Link from 'next/link';
import {
  FiSearch, FiSliders, FiMapPin, FiClock,
  FiPaperclip, FiEye, FiCheckCircle,
  FiX, FiChevronDown, FiInbox
} from 'react-icons/fi';
import { useTenant } from '@/components/providers/TenantProvider';
import { announcementsService } from '@/lib/services/announcements.service';
import {
  ANNOUNCEMENT_CATEGORIES,
  ANNOUNCEMENT_PRIORITIES,
  type Announcement,
  type AnnouncementCategory,
  type AnnouncementPriority,
  type AnnouncementFilters,
} from '@/lib/types/announcements';
import { formatTimeAgo } from '@worknest/utils';
import styles from './announcements.module.css';

// ─── Types ────────────────────────────────────────────────────────────────────

type FilterTab = 'all' | 'unread' | 'pinned';

interface Filters {
  category:  AnnouncementCategory | '';
  priority:  AnnouncementPriority | '';
}

const EMPTY_FILTERS: Filters = { category: '', priority: '' };

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

function hasActiveFilters(f: Filters): boolean {
  return f.category !== '' || f.priority !== '';
}

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

// ── Skeleton loader ──────────────────────────────────────────────────────────

function AnnouncementSkeleton() {
  return (
    <div className={styles.skeleton} aria-hidden="true">
      <div className={styles.skeletonBar} />
      <div className={styles.skeletonContent}>
        <div className={styles.skeletonBadges}>
          <div className={`${styles.skeletonPill} ${styles.skeletonShort}`} />
          <div className={`${styles.skeletonPill} ${styles.skeletonMedium}`} />
        </div>
        <div className={`${styles.skeletonLine} ${styles.skeletonTitle}`} />
        <div className={`${styles.skeletonLine} ${styles.skeletonFull}`} />
        <div className={`${styles.skeletonLine} ${styles.skeletonThreeQuarter}`} />
        <div className={styles.skeletonFooter}>
          <div className={styles.skeletonAvatar} />
          <div className={`${styles.skeletonLine} ${styles.skeletonName}`} />
        </div>
      </div>
    </div>
  );
}

// ── Empty state ──────────────────────────────────────────────────────────────

function EmptyState({
  tab,
  hasSearch,
  searchQuery,
  onClear,
}: {
  tab: FilterTab;
  hasSearch: boolean;
  searchQuery: string;
  onClear: () => void;
}) {
  const messages: Record<FilterTab, { title: string; body: string }> = {
    all:    { title: 'No announcements yet',      body: 'Check back later for company updates.' },
    unread: { title: "You're all caught up",       body: 'No unread announcements to show.'      },
    pinned: { title: 'No pinned announcements',    body: 'Pin important announcements to find them quickly.' },
  };

  const { title, body } = hasSearch
    ? { title: 'No results found', body: `No announcements match "${searchQuery}".` }
    : messages[tab];

  return (
    <div className={styles.emptyState} role="status" aria-live="polite">
      <div className={styles.emptyIcon} aria-hidden="true">
        <FiInbox size={36} />
      </div>
      <h3 className={styles.emptyTitle}>{title}</h3>
      <p className={styles.emptyBody}>{body}</p>
      {(hasSearch) && (
        <button className={styles.emptyClear} onClick={onClear}>
          Clear search
        </button>
      )}
    </div>
  );
}

// ── Announcement card ────────────────────────────────────────────────────────

interface CardProps {
  announcement: Announcement;
  onMarkRead:   (id: string, e: React.MouseEvent) => void;
  onTogglePin:  (id: string, e: React.MouseEvent) => void;
}

function AnnouncementCard({ announcement, onMarkRead, onTogglePin }: CardProps) {
  const category = ANNOUNCEMENT_CATEGORIES[announcement.category];
  const priority = ANNOUNCEMENT_PRIORITIES[announcement.priority];
  const isUnread = !announcement.isRead;

  return (
    <Link
      href={`/announcements/${announcement.id}`}
      className={`${styles.card} ${isUnread ? styles.cardUnread : ''} ${announcement.isPinned ? styles.cardPinned : ''}`}
      aria-label={`${isUnread ? 'Unread: ' : ''}${announcement.title}`}
    >
      {/* Priority indicator — left edge bar */}
      <span
        className={styles.priorityBar}
        style={{ background: priority.color }}
        aria-hidden="true"
      />

      <div className={styles.cardInner}>

        {/* ── Card header: badges + actions ─────────────────────── */}
        <div className={styles.cardTop}>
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
                '--badge-color': category.color,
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
                '--badge-color': priority.color,
                background: `color-mix(in srgb, ${priority.color} 12%, transparent)`,
                color: priority.color,
              } as React.CSSProperties}
            >
              <span aria-hidden="true">{priority.icon}</span>
              {priority.label}
            </span>
          </div>

          {/* Card actions — stop propagation so Link doesn't fire */}
          <div className={styles.cardActions}>
            <button
              className={`${styles.cardBtn} ${announcement.isPinned ? styles.cardBtnActive : ''}`}
              onClick={e => onTogglePin(announcement.id, e)}
              aria-label={announcement.isPinned ? 'Unpin announcement' : 'Pin announcement'}
              aria-pressed={announcement.isPinned}
            >
              <FiMapPin size={15} aria-hidden="true" />
            </button>
            {isUnread && (
              <button
                className={styles.cardBtn}
                onClick={e => onMarkRead(announcement.id, e)}
                aria-label="Mark as read"
              >
                <FiCheckCircle size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* ── Title + excerpt ────────────────────────────────────── */}
        <div className={styles.cardBody}>
          <h3 className={styles.cardTitle}>
            {isUnread && (
              <span className={styles.unreadPip} aria-hidden="true" />
            )}
            {announcement.title}
          </h3>
          <p className={styles.cardExcerpt}>{announcement.excerpt}</p>
        </div>

        {/* ── Footer: author + meta ──────────────────────────────── */}
        <footer className={styles.cardFooter}>
          <div className={styles.author}>
            <div
              className={styles.authorAvatar}
              aria-hidden="true"
            >
              {getInitials(announcement.author.name)}
            </div>
            <div className={styles.authorMeta}>
              <span className={styles.authorName}>{announcement.author.name}</span>
              <span className={styles.authorDept}>{announcement.author.department}</span>
            </div>
          </div>

          <div className={styles.metaRow} aria-label="Post details">
            {announcement.attachments.length > 0 && (
              <span className={styles.metaItem} aria-label={`${announcement.attachments.length} attachments`}>
                <FiPaperclip size={13} aria-hidden="true" />
                {announcement.attachments.length}
              </span>
            )}
            <span className={styles.metaItem} aria-label={`${announcement.views} views`}>
              <FiEye size={13} aria-hidden="true" />
              {announcement.views}
            </span>
            <time className={styles.metaItem}>
              <FiClock size={13} aria-hidden="true" />
              {formatTimeAgo(announcement.publishedAt)}
            </time>
          </div>
        </footer>

      </div>
    </Link>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function AnnouncementsClient() {
  const { tenant } = useTenant();

  // ── State ────────────────────────────────────────────────────────────────
  const [announcements,    setAnnouncements]    = useState<Announcement[]>([]);
  const [loading,          setLoading]          = useState(true);
  const [error,            setError]            = useState<string | null>(null);
  const [activeTab,        setActiveTab]        = useState<FilterTab>('all');
  const [searchQuery,      setSearchQuery]      = useState('');
  const [filters,          setFilters]          = useState<Filters>(EMPTY_FILTERS);
  const [filtersOpen,      setFiltersOpen]      = useState(false);
  const [isPending,        startTransition]     = useTransition();

  const searchRef = useRef<HTMLInputElement>(null);

  // Debounce search so we don't fire on every keystroke
  const debouncedSearch = useDebounce(searchQuery, 300);

  // ── Load data ────────────────────────────────────────────────────────────
  const loadAnnouncements = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params: AnnouncementFilters = {
        search:   debouncedSearch   || undefined,
        category: filters.category  || undefined,
        priority: filters.priority  || undefined,
        unread:   activeTab === 'unread' ? true : undefined,
        pinned:   activeTab === 'pinned' ? true : undefined,
      };
      const data = await announcementsService.getAnnouncements(params);
      setAnnouncements(data);
    } catch (err) {
      console.error('Failed to load announcements:', err);
      setError('Failed to load announcements. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [activeTab, debouncedSearch, filters]);

  useEffect(() => {
    loadAnnouncements();
  }, [loadAnnouncements]);

  // ── Keyboard shortcut ────────────────────────────────────────────────────
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === '/') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // ── Optimistic actions ───────────────────────────────────────────────────
  const handleMarkRead = useCallback(async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Optimistic update
    setAnnouncements(prev =>
      prev.map(a => a.id === id ? { ...a, isRead: true } : a)
    );
    try {
      await announcementsService.markAsRead(id);
    } catch {
      // Rollback on failure
      loadAnnouncements();
    }
  }, [loadAnnouncements]);

  const handleTogglePin = useCallback(async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Optimistic update
    setAnnouncements(prev =>
      prev.map(a => a.id === id ? { ...a, isPinned: !a.isPinned } : a)
    );
    try {
      await announcementsService.togglePin(id);
    } catch {
      // Rollback on failure
      loadAnnouncements();
    }
  }, [loadAnnouncements]);

  // ── Filter helpers ───────────────────────────────────────────────────────
  const clearAll = useCallback(() => {
    setSearchQuery('');
    setFilters(EMPTY_FILTERS);
    searchRef.current?.focus();
  }, []);

  const setTab = (tab: FilterTab) => {
    startTransition(() => setActiveTab(tab));
  };

  // ── Derived counts ───────────────────────────────────────────────────────
  const unreadCount  = announcements.filter(a => !a.isRead).length;
  const pinnedCount  = announcements.filter(a => a.isPinned).length;
  const activeFilters = hasActiveFilters(filters);

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <main className={styles.page} aria-label="Announcements">

      {/* ── Page header ─────────────────────────────────────────────── */}
      <header className={styles.pageHeader}>
        <div className={styles.pageHeading}>
          <h1 className={styles.pageTitle}>Announcements</h1>
          <p className={styles.pageSubtitle}>
            Stay updated with the latest news from {tenant.company.name}
          </p>
        </div>
      </header>

      {/* ── Tabs ────────────────────────────────────────────────────── */}
      <div className={styles.tabBar} role="tablist" aria-label="Filter announcements">
        {(
          [
            { id: 'all',    label: 'All',    count: announcements.length, showCount: true  },
            { id: 'unread', label: 'Unread', count: unreadCount,          showCount: true  },
            { id: 'pinned', label: 'Pinned', count: pinnedCount,          showCount: false,
              icon: <FiMapPin size={13} aria-hidden="true" /> },
          ] as const
        ).map(tab => (
          <button
            key={tab.id}
            role="tab"
            className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
            onClick={() => setTab(tab.id)}
            aria-selected={activeTab === tab.id}
            aria-controls="announcements-list"
          >
            {'icon' in tab && tab.icon}
            {tab.label}
            {tab.id === 'unread' && unreadCount > 0 ? (
              <span className={styles.tabUnreadBadge} aria-label={`${unreadCount} unread`}>
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            ) : tab.showCount && !isPending ? (
              <span className={styles.tabCount} aria-label={`${tab.count} total`}>
                {tab.count}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* ── Controls: search + filter toggle ────────────────────────── */}
      <div className={styles.controls}>
        <div className={styles.searchWrapper} role="search">
          <FiSearch className={styles.searchIcon} size={15} aria-hidden="true" />
          <input
            ref={searchRef}
            type="search"
            className={styles.searchInput}
            placeholder="Search announcements…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            aria-label="Search announcements"
            autoComplete="off"
          />
          {searchQuery && (
            <button
              className={styles.searchClear}
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              <FiX size={13} aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          className={`${styles.filterBtn} ${filtersOpen ? styles.filterBtnActive : ''} ${activeFilters ? styles.filterBtnDirty : ''}`}
          onClick={() => setFiltersOpen(o => !o)}
          aria-expanded={filtersOpen}
          aria-controls="filter-panel"
          aria-label={`Filters${activeFilters ? ' (active)' : ''}`}
        >
          <FiSliders size={14} aria-hidden="true" />
          Filters
          {activeFilters && (
            <span className={styles.filterDot} aria-hidden="true" />
          )}
          <FiChevronDown
            size={13}
            className={`${styles.filterChevron} ${filtersOpen ? styles.filterChevronOpen : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* ── Filter panel ────────────────────────────────────────────── */}
      {filtersOpen && (
        <div id="filter-panel" className={styles.filterPanel} role="region" aria-label="Filter options">
          <div className={styles.filterGroup}>
            <label htmlFor="filter-category" className={styles.filterLabel}>
              Category
            </label>
            <select
              id="filter-category"
              className={styles.filterSelect}
              value={filters.category}
              onChange={e => setFilters(f => ({ ...f, category: e.target.value as AnnouncementCategory | '' }))}
            >
              <option value="">All categories</option>
              {Object.entries(ANNOUNCEMENT_CATEGORIES).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.icon} {meta.label}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label htmlFor="filter-priority" className={styles.filterLabel}>
              Priority
            </label>
            <select
              id="filter-priority"
              className={styles.filterSelect}
              value={filters.priority}
              onChange={e => setFilters(f => ({ ...f, priority: e.target.value as AnnouncementPriority | '' }))}
            >
              <option value="">All priorities</option>
              {Object.entries(ANNOUNCEMENT_PRIORITIES).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.icon} {meta.label}
                </option>
              ))}
            </select>
          </div>

          {activeFilters && (
            <button
              className={styles.clearFiltersBtn}
              onClick={() => setFilters(EMPTY_FILTERS)}
              aria-label="Clear all filters"
            >
              <FiX size={13} aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* ── Announcements list ───────────────────────────────────────── */}
      <div
        id="announcements-list"
        className={styles.list}
        role="tabpanel"
        aria-label={`${activeTab} announcements`}
        aria-busy={loading}
      >
        {error ? (
          <div className={styles.errorState} role="alert">
            <p>{error}</p>
            <button className={styles.retryBtn} onClick={loadAnnouncements}>
              Try again
            </button>
          </div>
        ) : loading ? (
          <>
            <AnnouncementSkeleton />
            <AnnouncementSkeleton />
            <AnnouncementSkeleton />
          </>
        ) : announcements.length === 0 ? (
          <EmptyState
            tab={activeTab}
            hasSearch={!!searchQuery}
            searchQuery={searchQuery}
            onClear={clearAll}
          />
        ) : (
          announcements.map((a, i) => (
            <div
              key={a.id}
              className={styles.cardWrapper}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <AnnouncementCard
                announcement={a}
                onMarkRead={handleMarkRead}
                onTogglePin={handleTogglePin}
              />
            </div>
          ))
        )}
      </div>

    </main>
  );
}