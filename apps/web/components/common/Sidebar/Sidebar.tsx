'use client';
// apps/web/components/common/Sidebar/Sidebar.tsx

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FiHome, FiFolder, FiFileText, FiDownload,
  FiGitMerge, FiUsers, FiBook, FiGift,
  FiBell, FiBriefcase, FiZap, FiInbox,
  FiPlusCircle, FiChevronDown, FiChevronRight,
  FiMenu, FiX
} from 'react-icons/fi';
import { useTenant } from '@/components/providers/TenantProvider';
import styles from './Sidebar.module.css';

const ICON_MAP: Record<string, React.ElementType> = {
  FiHome, FiFolder, FiFileText, FiDownload,
  FiGitMerge, FiUsers, FiBook, FiGift,
  FiBell, FiBriefcase, FiZap, FiInbox,
  FiPlusCircle
};

export function Sidebar() {
  const { tenant, nav, companyName } = useTenant();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(['resources', 'staff', 'workflows'])
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleExpanded = (id: string) => {
    setExpandedItems(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const isActive = (path?: string) => {
    if (!path) return false;
    return pathname === path || pathname.startsWith(path + '/');
  };

  const getIcon = (iconName: string) => {
    const Icon = ICON_MAP[iconName];
    return Icon ? <Icon size={18} /> : null;
  };

  const sidebarContent = (
    <div className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>

      {/* Logo / Company Header */}
      <div className={styles.header}>
        <div className={styles.logo}>
          {tenant.company.logoUrl ? (
            <img
              src={tenant.company.logoUrl}
              alt={companyName}
              className={styles.logoImage}
            />
          ) : (
            <div className={styles.logoInitials}>
              {tenant.company.shortName?.substring(0, 2).toUpperCase()}
            </div>
          )}
          {!collapsed && (
            <div className={styles.logoText}>
              <span className={styles.companyName}>{companyName}</span>
              <span className={styles.portalLabel}>Employee Portal</span>
            </div>
          )}
        </div>
        <button
          className={styles.collapseBtn}
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <FiMenu size={18} />
        </button>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        {nav.map(item => {
          const hasChildren = item.children && item.children.length > 0;
          const isExpanded = expandedItems.has(item.id);
          const itemActive = item.path
            ? isActive(item.path)
            : item.children?.some(c => isActive(c.path));

          return (
            <div key={item.id} className={styles.navGroup}>
              {/* Nav Item */}
              {item.path && !hasChildren ? (
                <Link
                  href={item.path}
                  className={`${styles.navItem} ${itemActive ? styles.active : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <span className={styles.navIcon}>
                    {getIcon(item.icon)}
                  </span>
                  {!collapsed && (
                    <span className={styles.navLabel}>{item.label}</span>
                  )}
                  {!collapsed && itemActive && (
                    <span className={styles.activeDot} />
                  )}
                </Link>
              ) : (
                <button
                  className={`${styles.navItem} ${styles.navParent} ${itemActive ? styles.active : ''}`}
                  onClick={() => !collapsed && toggleExpanded(item.id)}
                  title={collapsed ? item.label : undefined}
                >
                  <span className={styles.navIcon}>
                    {getIcon(item.icon)}
                  </span>
                  {!collapsed && (
                    <>
                      <span className={styles.navLabel}>{item.label}</span>
                      <span className={styles.chevron}>
                        {isExpanded
                          ? <FiChevronDown size={14} />
                          : <FiChevronRight size={14} />
                        }
                      </span>
                    </>
                  )}
                </button>
              )}

              {/* Children */}
              {hasChildren && (isExpanded || collapsed) && (
                <div className={`${styles.children} ${collapsed ? styles.childrenCollapsed : ''}`}>
                  {item.children!.map(child => (
                    <Link
                      key={child.id}
                      href={child.path}
                      className={`${styles.childItem} ${isActive(child.path) ? styles.childActive : ''}`}
                      title={collapsed ? child.label : undefined}
                    >
                      <span className={styles.childIcon}>
                        {getIcon(child.icon)}
                      </span>
                      {!collapsed && (
                        <span className={styles.childLabel}>{child.label}</span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && tenant.theme.branding.showPoweredBy && (
        <div className={styles.footer}>
          <span>Powered by </span>
          <strong>WorkNest</strong>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={styles.sidebarWrapper}>
        {sidebarContent}
      </aside>

      {/* Mobile Toggle Button */}
      <button
        className={styles.mobileToggle}
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <>
          <div
            className={styles.mobileOverlay}
            onClick={() => setMobileOpen(false)}
          />
          <aside className={styles.mobileSidebar}>
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
}