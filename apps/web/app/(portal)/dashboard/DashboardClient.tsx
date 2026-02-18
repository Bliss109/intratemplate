'use client';
// apps/web/app/(portal)/dashboard/DashboardClient.tsx

import Link from 'next/link';
import { FiBell, FiFileText, FiDownload, FiGitMerge,
         FiUsers, FiZap, FiBriefcase, FiGift,
         FiArrowRight, FiTrendingUp, FiClock } from 'react-icons/fi';
import { useTenant } from '@/components/providers/TenantProvider';
import type { TenantConfig } from '@worknest/config';
import styles from './dashboard.module.css';

interface DashboardClientProps {
  tenant: TenantConfig;
}

// Mock data - will come from API later
const QUICK_STATS = [
  { label: 'Unread Announcements', value: 3,  icon: '📢', color: 'var(--wn-module-announcements)', href: '/announcements' },
  { label: 'Pending Workflows',    value: 2,  icon: '⏳', color: 'var(--wn-module-workflows)',     href: '/workflows/submissions' },
  { label: 'New Documents',        value: 8,  icon: '📄', color: 'var(--wn-module-documents)',     href: '/documents' },
  { label: 'Open Ideas',           value: 12, icon: '💡', color: 'var(--wn-module-innovation)',    href: '/innovation' }
];

const RECENT_ACTIVITY = [
  { id: 1, icon: '📄', text: 'New document uploaded: Q4 2025 Report',           time: '2h ago',    type: 'document' },
  { id: 2, icon: '✅', text: 'Your leave request was approved',                  time: 'Yesterday', type: 'workflow' },
  { id: 3, icon: '📢', text: 'Announcement: Remote Work Policy Update',          time: '2 days ago',type: 'announcement' },
  { id: 4, icon: '💡', text: 'Your idea received 5 new upvotes',                 time: '3 days ago',type: 'innovation' },
  { id: 5, icon: '🎂', text: "It's James Odhiambo's birthday!",                  time: 'Today',     type: 'birthday' }
];

const UPCOMING_BIRTHDAYS = [
  { name: 'Sarah Mwangi',    dept: 'Finance',   date: 'Today',      initials: 'SM', color: '#e91e63' },
  { name: 'James Odhiambo', dept: 'IT',        date: 'Tomorrow',   initials: 'JO', color: '#9c27b0' },
  { name: 'Grace Wanjiru',  dept: 'HR',        date: 'In 3 days',  initials: 'GW', color: '#4caf50' }
];

export function DashboardClient({ tenant }: DashboardClientProps) {
  const { companyName, hasFeature } = useTenant();

  const moduleCards = [
    { id: 'announcements', label: 'Announcements', icon: FiBell,      color: 'var(--wn-module-announcements)', href: '/announcements', desc: 'Company updates & news' },
    { id: 'documents',     label: 'Documents',     icon: FiFileText,  color: 'var(--wn-module-documents)',     href: '/documents',     desc: 'Reports, minutes & more' },
    { id: 'downloads',     label: 'Downloads',     icon: FiDownload,  color: 'var(--wn-module-documents)',     href: '/downloads',     desc: 'Forms, templates & software' },
    { id: 'workflows',     label: 'Workflows',     icon: FiGitMerge,  color: 'var(--wn-module-workflows)',     href: '/workflows',     desc: 'Submit & track requests' },
    { id: 'directory',     label: 'Directory',     icon: FiUsers,     color: 'var(--wn-module-directory)',     href: '/directory',     desc: 'Find your colleagues' },
    { id: 'innovation',    label: 'Innovation',    icon: FiZap,       color: 'var(--wn-module-innovation)',    href: '/innovation',    desc: 'Share & vote on ideas' },
    { id: 'jobBoard',      label: 'Job Board',     icon: FiBriefcase, color: 'var(--wn-module-jobs)',          href: '/jobs',          desc: 'Internal opportunities' },
    { id: 'birthdays',     label: 'Birthdays',     icon: FiGift,      color: 'var(--wn-module-birthdays)',     href: '/birthdays',     desc: "Celebrate your team" }
  ].filter(card => hasFeature(card.id as keyof typeof tenant.features));

  return (
    <div className={styles.dashboard}>

      {/* Welcome Banner */}
      <div className={styles.welcomeBanner}>
        <div className={styles.welcomeText}>
          <h1>Good morning, John 👋</h1>
          <p>Welcome to {companyName} Employee Portal. Here's what's happening today.</p>
        </div>
        <div className={styles.welcomeDate}>
          <div className={styles.dateDay}>
            {new Date().getDate()}
          </div>
          <div className={styles.dateMonthYear}>
            <span>{new Date().toLocaleDateString('en-US', { month: 'long' })}</span>
            <span>{new Date().getFullYear()}</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className={styles.statsGrid}>
        {QUICK_STATS.map((stat, i) => (
          <Link key={i} href={stat.href} className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: `color-mix(in srgb, ${stat.color} 15%, transparent)` }}>
              <span>{stat.icon}</span>
            </div>
            <div className={styles.statInfo}>
              <div className={styles.statValue} style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
            <FiArrowRight className={styles.statArrow} size={16} />
          </Link>
        ))}
      </div>

      <div className={styles.contentGrid}>

        {/* Module Cards */}
        <div className={styles.modulesSection}>
          <div className={styles.sectionHeader}>
            <h2>Quick Access</h2>
          </div>
          <div className={styles.modulesGrid}>
            {moduleCards.map(card => {
              const Icon = card.icon;
              return (
                <Link key={card.id} href={card.href} className={styles.moduleCard}>
                  <div
                    className={styles.moduleIcon}
                    style={{ background: `color-mix(in srgb, ${card.color} 15%, transparent)` }}
                  >
                    <Icon size={24} style={{ color: card.color }} />
                  </div>
                  <div className={styles.moduleLabel}>{card.label}</div>
                  <div className={styles.moduleDesc}>{card.desc}</div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.rightColumn}>

          {/* Recent Activity */}
          <div className={styles.widget}>
            <div className={styles.widgetHeader}>
              <h3>
                <FiClock size={18} />
                Recent Activity
              </h3>
              <Link href="/activity" className={styles.viewAll}>
                View all
              </Link>
            </div>
            <div className={styles.activityList}>
              {RECENT_ACTIVITY.map(item => (
                <div key={item.id} className={styles.activityItem}>
                  <div className={styles.activityIcon}>{item.icon}</div>
                  <div className={styles.activityContent}>
                    <p>{item.text}</p>
                    <span>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Birthdays */}
          {hasFeature('birthdays') && (
            <div className={styles.widget}>
              <div className={styles.widgetHeader}>
                <h3>
                  <FiGift size={18} />
                  Birthdays
                </h3>
                <Link href="/birthdays" className={styles.viewAll}>
                  View all
                </Link>
              </div>
              <div className={styles.birthdayList}>
                {UPCOMING_BIRTHDAYS.map((person, i) => (
                  <div key={i} className={styles.birthdayItem}>
                    <div
                      className={styles.birthdayAvatar}
                      style={{ background: person.color }}
                    >
                      {person.initials}
                    </div>
                    <div className={styles.birthdayInfo}>
                      <p>{person.name}</p>
                      <span>{person.dept}</span>
                    </div>
                    <div className={styles.birthdayDate}>
                      {person.date === 'Today' ? '🎂' : person.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Innovation Trending */}
          {hasFeature('innovation') && (
            <div className={styles.widget}>
              <div className={styles.widgetHeader}>
                <h3>
                  <FiTrendingUp size={18} />
                  Trending Ideas
                </h3>
                <Link href="/innovation" className={styles.viewAll}>
                  View all
                </Link>
              </div>
              <div className={styles.ideaList}>
                <div className={styles.ideaItem}>
                  <div className={styles.ideaVotes}>
                    <span>▲</span>
                    <strong>42</strong>
                  </div>
                  <p>Mobile banking app with biometric authentication</p>
                </div>
                <div className={styles.ideaItem}>
                  <div className={styles.ideaVotes}>
                    <span>▲</span>
                    <strong>38</strong>
                  </div>
                  <p>AI-powered customer support chatbot</p>
                </div>
                <div className={styles.ideaItem}>
                  <div className={styles.ideaVotes}>
                    <span>▲</span>
                    <strong>31</strong>
                  </div>
                  <p>Paperless branch operations initiative</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}