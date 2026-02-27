'use client';
// apps/web/components/common/Topbar/Topbar.tsx

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FiSearch, FiBell, FiUser,
  FiSettings, FiLogOut, FiChevronDown
} from 'react-icons/fi';
import { useTenant } from '@/components/providers/TenantProvider';
import styles from './Topbar.module.css';

// Mock current user - replace with real auth context later
const MOCK_USER = {
  name: 'John Kamau',
  jobTitle: 'Senior Financial Analyst',
  department: 'Finance',
  avatar: null as string | null,
  unreadNotifications: 3
};

export function Topbar() {
  const { companyName } = useTenant();
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <header className={styles.topBar}>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <FiSearch className={styles.searchIcon} size={18} />
        <input
          type="text"
          className={styles.searchInput}
          placeholder={`Search ${companyName} Portal...`}
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <kbd className={styles.searchKbd}>Enter</kbd>
        )}
      </div>

      <div className={styles.actions}>

        {/* Notifications */}
        <div className={styles.notificationWrapper}>
          <button
            className={styles.iconBtn}
            onClick={() => {
              setNotificationsOpen(!notificationsOpen);
              setUserMenuOpen(false);
            }}
            title="Notifications"
          >
            <FiBell size={20} />
            {MOCK_USER.unreadNotifications > 0 && (
              <span className={styles.badge}>
                {MOCK_USER.unreadNotifications}
              </span>
            )}
          </button>

          {notificationsOpen && (
            <div className={styles.notificationsDropdown}>
              <div className={styles.dropdownHeader}>
                <h4>Notifications</h4>
                <button className={styles.markAllRead}>
                  Mark all read
                </button>
              </div>
              <div className={styles.notificationList}>
                <div className={styles.notificationItem}>
                  <div className={styles.notifIcon} data-type="announcement">
                    📢
                  </div>
                  <div className={styles.notifContent}>
                    <p>New announcement: Remote Work Policy Update</p>
                    <span>2 hours ago</span>
                  </div>
                </div>
                <div className={styles.notificationItem}>
                  <div className={styles.notifIcon} data-type="workflow">
                    ✅
                  </div>
                  <div className={styles.notifContent}>
                    <p>Your leave request was approved</p>
                    <span>Yesterday</span>
                  </div>
                </div>
                <div className={styles.notificationItem}>
                  <div className={styles.notifIcon} data-type="birthday">
                    🎂
                  </div>
                  <div className={styles.notifContent}>
                    <p>It&apos;s Sarah Mwangi&apos;s birthday today!</p>
                    <span>Today</span>
                  </div>
                </div>
              </div>
              <Link
                href="/notifications"
                className={styles.viewAllNotifs}
              >
                View all notifications
              </Link>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className={styles.userWrapper}>
          <button
            className={styles.userBtn}
            onClick={() => {
              setUserMenuOpen(!userMenuOpen);
              setNotificationsOpen(false);
            }}
          >
            {MOCK_USER.avatar ? (
              <Image
                src={MOCK_USER.avatar}
                alt={MOCK_USER.name}
                className={styles.userAvatar}
                width={36}
                height={36}
                unoptimized
              />
            ) : (
              <div className={styles.userInitials}>
                {getInitials(MOCK_USER.name)}
              </div>
            )}
            <div className={styles.userInfo}>
              <span className={styles.userName}>{MOCK_USER.name}</span>
              <span className={styles.userRole}>{MOCK_USER.jobTitle}</span>
            </div>
            <FiChevronDown
              size={16}
              className={`${styles.chevron} ${userMenuOpen ? styles.chevronOpen : ''}`}
            />
          </button>

          {userMenuOpen && (
            <div className={styles.userDropdown}>
              <div className={styles.userDropdownHeader}>
                <div className={styles.userDropdownAvatar}>
                  {getInitials(MOCK_USER.name)}
                </div>
                <div>
                  <p className={styles.userDropdownName}>{MOCK_USER.name}</p>
                  <p className={styles.userDropdownDept}>
                    {MOCK_USER.department}
                  </p>
                </div>
              </div>
              <div className={styles.dropdownDivider} />
              <Link
                href="/profile"
                className={styles.dropdownItem}
                onClick={() => setUserMenuOpen(false)}
              >
                <FiUser size={16} />
                My Profile
              </Link>
              <Link
                href="/settings"
                className={styles.dropdownItem}
                onClick={() => setUserMenuOpen(false)}
              >
                <FiSettings size={16} />
                Settings
              </Link>
              <div className={styles.dropdownDivider} />
              <button className={`${styles.dropdownItem} ${styles.signOut}`}>
                <FiLogOut size={16} />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Close dropdowns when clicking outside */}
      {(userMenuOpen || notificationsOpen) && (
        <div
          className={styles.backdrop}
          onClick={() => {
            setUserMenuOpen(false);
            setNotificationsOpen(false);
          }}
        />
      )}
    </header>
  );
}