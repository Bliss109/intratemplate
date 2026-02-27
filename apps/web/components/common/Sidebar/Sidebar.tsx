'use client';
// apps/web/components/common/Sidebar/Sidebar.tsx

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FiHome, FiFolder, FiFileText, FiDownload,
  FiGitMerge, FiUsers, FiBook, FiGift,
  FiBell, FiBriefcase, FiZap, FiInbox,
  FiPlusCircle, FiChevronDown, FiChevronRight,
  FiMenu, FiX, FiChevronsLeft, FiChevronsRight
} from 'react-icons/fi';
import { useTenant } from '@/components/providers/TenantProvider';
import styles from './Sidebar.module.css';

// ─── Types ────────────────────────────────────────────────────────────────────

type IconName = keyof typeof ICON_MAP;

interface NavChild {
  id: string;
  label: string;
  icon: IconName;
  path: string;
}

interface NavItem {
  id: string;
  label: string;
  icon: IconName;
  path?: string;
  children?: NavChild[];
}

// ─── Icon registry ────────────────────────────────────────────────────────────

const ICON_MAP = {
  FiHome, FiFolder, FiFileText, FiDownload,
  FiGitMerge, FiUsers, FiBook, FiGift,
  FiBell, FiBriefcase, FiZap, FiInbox,
  FiPlusCircle,
} as const;

function NavIcon({ name, size = 18 }: { name: IconName; size?: number }) {
  const Icon = ICON_MAP[name];
  if (!Icon) return null;
  return <Icon size={size} aria-hidden="true" />;
}

// ─── Collapsed Tooltip ────────────────────────────────────────────────────────
// Shows a label flyout when sidebar is collapsed

function CollapsedTooltip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={styles.tooltipWrapper}>
      {children}
      <span className={styles.tooltip} role="tooltip">{label}</span>
    </div>
  );
}

// ─── Main Sidebar Component ───────────────────────────────────────────────────

export function Sidebar() {
  const { tenant, nav, companyName } = useTenant();
  const pathname = usePathname();

  const [collapsed, setCollapsed]       = useState(false);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(['resources', 'staff', 'workflows'])
  );

  // Close mobile sidebar on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // ── Helpers ──────────────────────────────────────────────────────────────

  const isActive = (path?: string): boolean => {
    if (!path) return false;
    return pathname === path || pathname.startsWith(path + '/');
  };

  const isGroupActive = (item: NavItem): boolean => {
    if (item.path) return isActive(item.path);
    return item.children?.some(c => isActive(c.path)) ?? false;
  };

  const toggleGroup = (id: string) => {
    if (collapsed) return; // groups don't expand in collapsed mode
    setExpandedItems(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  // ── Sidebar content (shared between desktop + mobile) ────────────────────

  const sidebarContent = (
    <div
      className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}
      aria-label="Main navigation"
    >
      {/* ── Header ──────────────────────────────────────────────── */}
      <div className={styles.header}>
        <div className={styles.brand}>
          {tenant.company.logoUrl ? (
            <Image
              src={tenant.company.logoUrl}
              alt={`${companyName} logo`}
              className={styles.logoImage}
              width={32}
              height={32}
              unoptimized
            />
          ) : (
            <div className={styles.logoInitials} aria-hidden="true">
              {tenant.company.shortName?.substring(0, 2).toUpperCase() ?? 'WN'}
            </div>
          )}

          {!collapsed && (
            <div className={styles.brandText}>
              <span className={styles.companyName}>{companyName}</span>
              <span className={styles.portalLabel}>Employee Portal</span>
            </div>
          )}
        </div>

        <button
          className={styles.collapseBtn}
          onClick={() => setCollapsed(prev => !prev)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
        >
          {collapsed
            ? <FiChevronsRight size={16} aria-hidden="true" />
            : <FiChevronsLeft  size={16} aria-hidden="true" />
          }
        </button>
      </div>

      {/* ── Navigation ──────────────────────────────────────────── */}
      <nav className={styles.nav} role="navigation" aria-label="Portal navigation">
        {(nav as NavItem[]).map(item => {
          const hasChildren  = (item.children?.length ?? 0) > 0;
          const isExpanded   = expandedItems.has(item.id);
          const groupActive  = isGroupActive(item);

          return (
            <div key={item.id} className={styles.navGroup}>

              {/* ── Nav Item (link or expandable group) ─────────── */}
              {item.path && !hasChildren ? (
                // Simple link
                collapsed ? (
                  <CollapsedTooltip label={item.label}>
                    <Link
                      href={item.path}
                      className={`${styles.navItem} ${groupActive ? styles.navItemActive : ''}`}
                      aria-current={groupActive ? 'page' : undefined}
                    >
                      <span className={styles.navIcon}>
                        <NavIcon name={item.icon} />
                      </span>
                    </Link>
                  </CollapsedTooltip>
                ) : (
                  <Link
                    href={item.path}
                    className={`${styles.navItem} ${groupActive ? styles.navItemActive : ''}`}
                    aria-current={groupActive ? 'page' : undefined}
                  >
                    <span className={styles.navIcon}>
                      <NavIcon name={item.icon} />
                    </span>
                    <span className={styles.navLabel}>{item.label}</span>
                    {groupActive && <span className={styles.activePip} aria-hidden="true" />}
                  </Link>
                )
              ) : (
                // Expandable group
                collapsed ? (
                  <CollapsedTooltip label={item.label}>
                    <button
                      className={`${styles.navItem} ${groupActive ? styles.navItemActive : ''}`}
                      aria-expanded={false}
                    >
                      <span className={styles.navIcon}>
                        <NavIcon name={item.icon} />
                      </span>
                    </button>
                  </CollapsedTooltip>
                ) : (
                  <button
                    className={`${styles.navItem} ${styles.navParent} ${groupActive ? styles.navItemActive : ''}`}
                    onClick={() => toggleGroup(item.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`nav-children-${item.id}`}
                  >
                    <span className={styles.navIcon}>
                      <NavIcon name={item.icon} />
                    </span>
                    <span className={styles.navLabel}>{item.label}</span>
                    <span className={`${styles.chevron} ${isExpanded ? styles.chevronOpen : ''}`} aria-hidden="true">
                      <FiChevronDown size={13} />
                    </span>
                  </button>
                )
              )}

              {/* ── Child Items ──────────────────────────────────── */}
              {hasChildren && !collapsed && isExpanded && (
                <div
                  id={`nav-children-${item.id}`}
                  className={styles.childGroup}
                  role="group"
                  aria-label={`${item.label} submenu`}
                >
                  {item.children!.map(child => (
                    <Link
                      key={child.id}
                      href={child.path}
                      className={`${styles.childItem} ${isActive(child.path) ? styles.childItemActive : ''}`}
                      aria-current={isActive(child.path) ? 'page' : undefined}
                    >
                      <span className={styles.childIcon}>
                        <NavIcon name={child.icon} size={15} />
                      </span>
                      <span className={styles.childLabel}>{child.label}</span>
                    </Link>
                  ))}
                </div>
              )}

              {/* ── Collapsed child flyout ───────────────────────── */}
              {hasChildren && collapsed && (
                <div className={styles.childFlyout} role="group">
                  {item.children!.map(child => (
                    <Link
                      key={child.id}
                      href={child.path}
                      className={`${styles.flyoutItem} ${isActive(child.path) ? styles.flyoutItemActive : ''}`}
                      aria-current={isActive(child.path) ? 'page' : undefined}
                    >
                      <span className={styles.childIcon}>
                        <NavIcon name={child.icon} size={14} />
                      </span>
                      <span>{child.label}</span>
                    </Link>
                  ))}
                </div>
              )}

            </div>
          );
        })}
      </nav>

      {/* ── Footer ──────────────────────────────────────────────── */}
      {!collapsed && tenant.theme.branding.showPoweredBy && (
        <div className={styles.footer}>
          Powered by <strong>WorkNest</strong>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className={styles.sidebarWrapper}>
        {sidebarContent}
      </aside>

      {/* Mobile toggle */}
      <button
        className={styles.mobileToggle}
        onClick={() => setMobileOpen(prev => !prev)}
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        aria-controls="mobile-sidebar"
      >
        {mobileOpen
          ? <FiX    size={20} aria-hidden="true" />
          : <FiMenu size={20} aria-hidden="true" />
        }
      </button>

      {/* Mobile overlay + drawer */}
      {mobileOpen && (
        <>
          <div
            className={styles.mobileOverlay}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            id="mobile-sidebar"
            className={styles.mobileSidebar}
            aria-label="Mobile navigation"
          >
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
}